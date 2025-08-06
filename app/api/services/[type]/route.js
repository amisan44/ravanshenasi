// app/api/services/[type]/route.js
import { NextResponse } from 'next/server'
import prisma from '../../../../lib/prisma'

export async function GET(request, context) {
  // 👇 destructure and await the dynamic params object
  const { params } = context
  const { type } = await params

  const serviceTypeId = parseInt(type, 10)
  if (isNaN(serviceTypeId)) {
    return NextResponse.json(
      { error: 'Invalid serviceTypeId' },
      { status: 400 }
    )
  }

  try {
    const services = await prisma.service.findMany({
      where: { serviceTypeId },
      orderBy: [
        { sortOrder: 'asc' },  // first by the new sortOrder
        { price:     'asc' },  // then by price
      ],
    })
    return NextResponse.json(services)
  } catch (err) {
    console.error('Error loading services:', err)
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
