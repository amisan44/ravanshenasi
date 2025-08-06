// app/api/domains/check/route.js
import { NextResponse } from 'next/server';
import prisma from "../../../../lib/prisma";
import whois from "whois";
import { promisify } from "util";

const whoisLookup = promisify(whois.lookup);

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const domain = searchParams.get('domain');
  if (!domain) {
    return NextResponse.json({ error: "دامنه وارد نشده است" }, { status: 400 });
  }

  const domainTrimmed = domain.toLowerCase().trim();
  const parts = domainTrimmed.split('.');
  if (parts.length < 2) {
    return NextResponse.json({ error: "دامنه نامعتبر است" }, { status: 400 });
  }
  const extension = parts.pop();

  // دریافت همه رکوردهای قیمت برای این پسوند
  const domainPrices = await prisma.domain.findMany({
    where: { name: extension },
    select: { id: true, year: true, price: true, response: true }
  });
  if (!domainPrices.length) {
    return NextResponse.json({ error: `پسوند .${extension} پشتیبانی نمی‌شود` }, { status: 400 });
  }

  // بررسی دسترسی
  try {
    // از اولین رکورد برای الگوی whois استفاده می‌کنیم
    const pattern = domainPrices[0].response.trim().toLowerCase();
    const rawText = await whoisLookup(domainTrimmed, { follow: 3, timeout: 15000 });
    const isAvailable = rawText.toLowerCase().includes(pattern);

    const prices = domainPrices.map(dp => ({ id: dp.id, year: dp.year, price: dp.price }));
    return NextResponse.json({ available: isAvailable, prices, whois: isAvailable ? null : rawText });
  } catch (error) {
    console.error("WHOIS Error:", error);
    return NextResponse.json({ error: "خطا در دریافت اطلاعات دامنه" }, { status: 500 });
  }
}