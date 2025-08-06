import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path            from 'path'

export const config = { api: { bodyParser: false } }

export async function POST(req) {
  try {
    const formData = await req.formData()
    const file     = formData.get('image')
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'فایل معتبر نیست' }, { status: 400 })
    }

    const buffer    = Buffer.from(await file.arrayBuffer())
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'questionnaires')
    await fs.mkdir(uploadDir, { recursive: true })

    const filename = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`
    const filePath = path.join(uploadDir, filename)
    await fs.writeFile(filePath, buffer)

    const imageUrl = `/uploads/questionnaires/${filename}`
    return NextResponse.json({ data: { imageUrl } }, { status: 201 })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
