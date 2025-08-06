import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../api/auth/[...nextauth]/route';

export async function GET(request) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  
    const invoices = await prisma.invoice.findMany({
      where: { userId: session.user.id },
      include: { serviceType: true },
      orderBy: { startDate: 'desc' }
    });
    return NextResponse.json(invoices);
  }