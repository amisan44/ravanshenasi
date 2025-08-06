import { prisma } from '@/lib/prisma';

export default async function handler(req, res) {
  const { slug } = req.query;

  if (!slug) return res.status(400).json({ error: 'Slug is required' });

  try {
    const category = await prisma.category.findUnique({
      where: { slug },
    });

    if (!category) return res.status(404).json({ error: 'Category not found' });

    const questionnaires = await prisma.questionnaire.findMany({
      where: {
        categoryId: category.id,
        isActive: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({ category, questionnaires });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'مشکلی در سرور رخ داد' });
  }
}
