import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.item.deleteMany({})
  // Folder
  const docs = await prisma.item.create({
    data: { name: 'Documents', type: 'folder' }
  })
  // Sub Folder
  const music = await prisma.item.create({
    data: { name: 'Music', type: 'folder', parentId: docs.id }
  })
  // Sub Folder
  const work = await prisma.item.create({
    data: { name: 'Work', type: 'folder', parentId: docs.id }
  })

  // File
  await prisma.item.createMany({
    data: [
      { name: 'report.docx', type: 'file', parentId: work.id },
      { name: 'budget.xlsx', type: 'file', parentId: work.id },
      { name: 'favorite_song.mp3', type: 'file', parentId: music.id }
    ]
  })

  console.log('✅ Dummy data berhasil dibuat!')
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect())
