// app/domains/prices/page.js
import DomainPricesClient from '../../../components/domains/DomainPricesClient';
import prisma from '@/lib/prisma';

export default async function DomainPricesPage({ searchParams }) {
  const page     = parseInt(searchParams.page  || "1", 10);
  const pageSize = parseInt(searchParams.size  || "20", 10);
  const filter   = searchParams.filter?.trim() || "";
  const skip     = (page - 1) * pageSize;

    const where = filter
      // در MySQL کافی‌ست فقط contains را فراخوانی کنید.
      ? { name: { contains: filter } }
      : {};

  const [domains, total] = await Promise.all([
    prisma.domain.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: [{ name: 'asc' }, { year: 'asc' }],
      select: { id: true, name: true, year: true, price: true },
    }),
    prisma.domain.count({ where }),
  ]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">قیمت دامنه‌ها</h1>
      <DomainPricesClient
        initialData={domains}
        totalCount={total}
        currentPage={page}
        pageSize={pageSize}
        initialFilter={filter}
      />
    </div>
  );
}
