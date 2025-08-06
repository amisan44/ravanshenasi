// app/api/admin/services/[id]/route.js
import { NextResponse } from 'next/server'
import prisma from '../../../../../lib/prisma'

export async function PATCH(request, { params }) {
  const id = parseInt(params.id, 10)
  if (isNaN(id)) {
    return NextResponse.json({ error: 'Invalid service ID' }, { status: 400 })
  }
  const data = await request.json()
  try {
    const updated = await prisma.service.update({
      where: { id },
      data: {
        title:         data.title,
        description:   data.description,
        price:         data.price,
        serviceTypeId: data.serviceTypeId,
        sortOrder:     data.sortOrder,    // ← اینجا استفاده می‌شود
      },
    })
    return NextResponse.json(updated)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to update service' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id, 10)
  if (isNaN(id)) {
    return NextResponse.json({ error: 'Invalid service ID' }, { status: 400 })
  }
  try {
    await prisma.service.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to delete service' }, { status: 500 })
  }
}
