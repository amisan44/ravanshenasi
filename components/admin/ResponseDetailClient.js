'use client'

import ScoreChart from './ScoreChart'

export default function ResponseDetailClient({ totalScore, answers, scoreRanges }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">نمودار بازه‌های امتیاز</h2>
        <ScoreChart scoreRanges={scoreRanges} userScore={totalScore} />
      </div>

      <hr className="my-6" />
      {answers.map((ans, i) => (
        <div key={ans.id} className="mb-4">
          <p className="font-medium">{i + 1}. {ans.question.text}</p>
          {ans.option ? (
            <p>گزینه: {ans.option.text} (امتیاز {ans.option.score})</p>
          ) : (
            <p>پاسخ متنی: {ans.text}</p>
          )}
        </div>
      ))}
    </div>
  )
}
