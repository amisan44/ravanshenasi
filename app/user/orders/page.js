// app/user/orders/page.js
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { format } from 'date-fns'

export default async function OrdersPage() {
  // 1. اعتبارسنجی سشن
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    redirect('/auth/login')
  }

  // 2. واکشی سفارش‌های کاربر با select به‌جای include
  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      createdAt: true,
      price: true,
      serviceTypeId: true,
      serviceDetails: true,   // اسکالر JSON
      serviceType: {
        select: {
          name: true,
          inputType: true,      // فیلد جدید enum
        }
      }
    }
  })

  // 3. رندر جدول
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-[15px]">سفارش‌های شما</h1>

      {orders.length === 0 ? (
        <p>شما هنوز سفارشی ثبت نکرده‌اید.</p>
      ) : (
        <table className="w-full table-auto border-collapse data-table">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-[12px] border-gray-400">شماره سفارش</th>
              <th className="border px-4 py-2 text-[12px] border-gray-400">تاریخ ثبت</th>
              <th className="border px-4 py-2 text-[12px] border-gray-400">سرویس</th>
              <th className="border px-4 py-2 text-[12px] border-gray-400">دامنه مرتبط</th>
              <th className="border px-4 py-2 text-[12px] border-gray-400">مبلغ (تومان)</th>
              <th className="border px-4 py-2 text-[12px] border-gray-400">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => {
              const {
                id,
                createdAt,
                price,
                serviceTypeId,
                serviceDetails,
                serviceType
              } = order

              // استخراج نام سرویس
              const serviceName = serviceType.name

              // نمایش دامنه فقط اگر inputType === 'DOMAIN'
              const isDomainType = serviceType.inputType === 'DOMAIN'
              const domainValue =
                isDomainType &&
                Array.isArray(serviceDetails) &&
                serviceDetails[0]?.domain
                  ? serviceDetails[0].domain
                  : ''

              return (
                <tr key={id}>
                  <td className="border px-4 py-2 text-center text-[12px] border-gray-400">{id}</td>
                  <td className="border px-4 py-2 text-center text-[12px] border-gray-400">
                    {format(new Date(createdAt), 'yyyy/MM/dd')}
                  </td>
                  <td className="border px-4 py-2 text-center text-[12px] border-gray-400">
                    {serviceName}
                  </td>
                  <td className="border px-4 py-2 text-center text-[12px] border-gray-400">
                    {domainValue}
                  </td>
                  <td className="border px-4 py-2 text-center text-[12px] border-gray-400">
                    {price.toLocaleString()}
                  </td>
                  <td className="border px-4 py-2 text-center text-[12px] border-gray-400">
                     <div className="flex justify-center items-center gap-2">
                    <Link
                      href={`/user/invoices/${id}`}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-[10px]"
                    >
                      نمایش فاکتور
                    </Link>
                    <Link
                      href={`/user/orders/${id}`}
                      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-[10px]"
                    >
                      جزئیات سرویس
                    </Link>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}
