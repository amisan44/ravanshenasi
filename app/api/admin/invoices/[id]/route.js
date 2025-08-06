// app/api/admin/process-invoices/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  const debugLogs = [];
  const log = (message, data = null) => {
    debugLogs.push({ message, data, timestamp: new Date().toISOString() });
    console.log(message, data || '');
  };

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    log('--- Invoice Processing Started ---');
    log('Current Date:', today.toISOString());

    // Include serviceType price/title directly with invoice
    const overdueInvoices = await prisma.invoice.findMany({
      where: {
        dueDate: { lte: today },
        nextInvoiceId: null,
      },
      include: {
        user: true,
        serviceType: { select: { price: true, title: true } },
        order: true,
      },
    });

    log(`Found ${overdueInvoices.length} overdue invoices.`);

    let generatedCount = 0;
    let updatedOldInvoicesCount = 0;
    const DOMAIN_SERVICE_TYPE_ID = 1;

    for (const inv of overdueInvoices) {
      log(`\n--- Processing Invoice ID: ${inv.id} ---`);
      let currentPrice = 0;
      let newDescItem = {};

      const original = Array.isArray(inv.description) ? inv.description[0] : inv.description;
      log('Original description:', original);

      if (inv.serviceTypeId === DOMAIN_SERVICE_TYPE_ID) {
        log('Domain renewal.');
        const domainName = original.domain;
        const years = original.year;
        if (!domainName || !years) {
          log('Invalid domain data, skipping.', original);
          continue;
        }
        // Fetch domain price
        const domain = await prisma.domain.findFirst({
          where: { name: domainName, year: years },
          select: { price: true },
        });
        if (!domain) {
          log('Domain record not found, skipping.', { domainName, years });
          continue;
        }
        currentPrice = domain.price;
        newDescItem = { ...original, price: currentPrice };
      } else {
        log('Service renewal.');
        // Use included serviceType price
        currentPrice = inv.serviceType.price;
        if (currentPrice == null) {
          log('Service price missing, skipping.', { serviceTypeId: inv.serviceTypeId });
          continue;
        }
        newDescItem = {
          ...original,
          price: currentPrice,
          title: inv.serviceType.title || original.title,
        };
      }

      // Calculate dates
      const startDate = new Date(inv.dueDate);
      startDate.setDate(startDate.getDate() + 1);
      const dueDate = new Date(startDate);
      switch (inv.subscriptionType) {
        case 'MONTHLY': dueDate.setMonth(dueDate.getMonth() + inv.period); break;
        case 'QUARTERLY': dueDate.setMonth(dueDate.getMonth() + 3 * inv.period); break;
        case 'SEMIANNUAL': dueDate.setMonth(dueDate.getMonth() + 6 * inv.period); break;
        case 'YEARLY': dueDate.setFullYear(dueDate.getFullYear() + inv.period); break;
        default:
          log('Unknown subscriptionType, skipping.', inv.subscriptionType);
          continue;
      }

      // Create new invoice
      const newInv = await prisma.invoice.create({
        data: {
          userId: inv.userId,
          serviceTypeId: inv.serviceTypeId,
          orderId: inv.orderId,
          startDate,
          dueDate,
          period: inv.period,
          subscriptionType: inv.subscriptionType,
          payment: 'unpaid',
          status: 'unpaid',
          description: [newDescItem],
        },
      });
      generatedCount++;

      // Link old invoice
      await prisma.invoice.update({ where: { id: inv.id }, data: { nextInvoiceId: newInv.id } });
      updatedOldInvoicesCount++;

      log(`New invoice ${newInv.id} for old invoice ${inv.id}, price ${currentPrice}.`);
    }

    log('--- Processing Finished ---');
    return NextResponse.json({ message: 'Completed', generatedCount, updatedOldInvoicesCount, debugLogs });
  } catch (error) {
    log('Error:', error.message);
    return NextResponse.json({ message: 'Internal Server Error', error: error.message, debugLogs }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
