import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const ItemRepository = {
  async getAllFolders() {
    return await prisma.item.findMany({
      where: { type: 'folder' }
    });
  },

  async getChildren(parentId: number) {
    return await prisma.item.findMany({
      where: { parentId: parentId }
    });
  }
};
