'use client'

import { Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function ScoreChart({ scoreRanges, userScore }) {
  const labels = scoreRanges.map(r => `${r.minScore}-${r.maxScore}`)

  const userIndex = scoreRanges.findIndex(
    r => userScore >= r.minScore && userScore <= r.maxScore
  )

  const data = {
    labels,
    datasets: [
      {
        label: 'رنج امتیاز',
        data: scoreRanges.map(r => r.maxScore - r.minScore + 1),
        backgroundColor: scoreRanges.map((_, i) =>
          i === userIndex
            ? 'rgba(255, 99, 132, 0.7)' // رنگ متمایز برای کاربر
            : `rgba(${100 + i * 20}, ${150 + i * 10}, 220, 0.5)`
        ),
        borderColor: scoreRanges.map((_, i) =>
          i === userIndex
            ? 'rgb(255, 99, 132)'
            : 'rgba(200, 200, 200, 0.6)'
        ),
        borderWidth: 1,
      },
    ],
  }

  const options = {
    plugins: {
      legend: {
        position: 'right',
        labels: {
          font: {
            size: 14,
            family: 'iranyekan, sans-serif',
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || ''
            const value = context.raw || ''
            const desc = scoreRanges[context.dataIndex]?.description || ''
            return `${label}: ${value} - ${desc}`
          },
        },
      },
    },
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <Pie data={data} options={options} />
      <p className="text-center mt-4 text-sm text-gray-700">
        بازه‌ای که کاربر در آن قرار دارد با رنگ قرمز نمایش داده شده است.
      </p>
    </div>
  )
}
