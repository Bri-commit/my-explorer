import { Elysia, t } from 'elysia';
import { cors } from '@elysiajs/cors';
import { ItemRepository } from './repositories/item.repo';

const app = new Elysia()
  .use(cors()) // Agar frontend bisa akses backend
  .group('/api/v1', (app) => app
    .get('/tree', () => ItemRepository.getAllFolders())
    .get('/content/:id', ({ params: { id } }) =>
        ItemRepository.getChildren(Number(id)), {
        params: t.Object({ id: t.String() })
    })
  )
  .listen(3000);

console.log(`✅ Backend berjalan di http://localhost:3000`);
