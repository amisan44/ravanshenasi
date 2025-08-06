// app/api/admin/process-invoices/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  // ... (کدهای احراز هویت و لاگ‌های اولیه) ...

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    console.log('--- Invoice Processing Started ---');
    console.log('Current Date (normalized to midnight):', today.toISOString());

    const overdueInvoices = await prisma.invoice.findMany({
      where: {
        dueDate: {
          lte: today,
        },
        nextInvoiceId: null,
      },
      include: {
        user: true,
        serviceType: true,
        order: true, // اطمینان حاصل کنید که اطلاعات سفارش هم شامل شود تا amount را بگیریم
      },
    });

    console.log(`Found ${overdueInvoices.length} overdue invoices ready for renewal.`);
    if (overdueInvoices.length > 0) {
      console.log('Details of found invoices:', overdueInvoices.map(inv => ({ id: inv.id, dueDate: inv.dueDate.toISOString(), nextInvoiceId: inv.nextInvoiceId, status: inv.status, orderId: inv.orderId, amount: inv.amount })));
    } else {
      console.log('No overdue invoices found matching criteria (dueDate <= today AND nextInvoiceId = null).');
    }

    let generatedCount = 0;
    let updatedOldInvoicesCount = 0;

    for (const inv of overdueInvoices) {
      // 1. محاسبه تاریخ شروع و سررسید فاکتور جدید
      const newStartDate = new Date(inv.dueDate);
      newStartDate.setDate(newStartDate.getDate() + 1);

      let newDueDate = new Date(newStartDate);
      if (inv.subscriptionType === 'MONTHLY') {
        newDueDate.setMonth(newDueDate.getMonth() + inv.period);
      } else if (inv.subscriptionType === 'QUARTERLY') {
        newDueDate.setMonth(newDueDate.getMonth() + (inv.period * 3));
      } else if (inv.subscriptionType === 'SEMIANNUAL') {
        newDueDate.setMonth(newDueDate.getMonth() + (inv.period * 6));
      } else if (inv.subscriptionType === 'YEARLY') {
        newDueDate.setFullYear(newDueDate.getFullYear() + inv.period);
      } else {
        console.warn(`Unknown subscriptionType for invoice ${inv.id}: ${inv.subscriptionType}. Skipping new invoice generation.`);
        continue; 
      }

      // 2. ایجاد فاکتور جدید
      const newInvoice = await prisma.invoice.create({
        data: {
          userId: inv.userId,
          serviceTypeId: inv.serviceTypeId,
          // *** این دو خط را اضافه یا اصلاح کنید ***
          orderId: inv.orderId, // اطمینان حاصل کنید که orderId از فاکتور قبلی کپی شود
          amount: inv.amount,   // اطمینان حاصل کنید که amount از فاکتور قبلی کپی شود
          // ************************************
          startDate: newStartDate,
          dueDate: newDueDate,
          period: inv.period,
          subscriptionType: inv.subscriptionType,
          payment: 'unpaid',
          status: 'unpaid',
          description: inv.description,
        },
      });
      generatedCount++;

      // 3. به روزرسانی فاکتور قبلی
      await prisma.invoice.update({
        where: { id: inv.id },
        data: {
          nextInvoiceId: newInvoice.id,
        },
      });
      updatedOldInvoicesCount++;

      console.log(`Generated new invoice ${newInvoice.id} for user ${inv.userId} from invoice ${inv.id}. Old invoice ${inv.id} linked to new invoice.`);
    }

    console.log('--- Invoice Processing Finished ---');
    return NextResponse.json({ 
      message: 'Invoice generation process completed successfully.', 
      generatedCount: generatedCount,
      updatedOldInvoicesCount: updatedOldInvoicesCount
    });

  } catch (error) {
    console.error('Error processing invoices:', error);
    return NextResponse.json({ message: 'Internal Server Error', error: error.message }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}