import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { AuthedRequest, requireAuth } from '../middleware/authMiddleware.js';

export const clientsRouter = Router();

const clientSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional().or(z.literal('').transform(() => undefined)),
  phone: z.string().optional()
});

clientsRouter.use(requireAuth);

clientsRouter.get('/', async (req: AuthedRequest, res) => {
  const q = String(req.query.q || '').trim();
  const page = Number(req.query.page || 1);
  const pageSize = Math.min(100, Number(req.query.pageSize || 20));
  const where = {
    ownerId: req.userId,
    OR: q
      ? [
          { name: { contains: q } },
          { email: q ? { contains: q } : undefined },
          { phone: q ? { contains: q } : undefined }
        ]
      : undefined
  };
  const [total, items] = await Promise.all([
    prisma.client.count({ where }),
    prisma.client.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize })
  ]);
  res.json({ total, items, page, pageSize });
});

clientsRouter.post('/', async (req: AuthedRequest, res) => {
  const parse = clientSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const created = await prisma.client.create({ data: { ...parse.data, ownerId: req.userId! } });
  res.status(201).json(created);
});

clientsRouter.get('/:id', async (req: AuthedRequest, res) => {
  const item = await prisma.client.findFirst({ where: { id: req.params.id, ownerId: req.userId } });
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

clientsRouter.put('/:id', async (req: AuthedRequest, res) => {
  const parse = clientSchema.partial().safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const updated = await prisma.client.updateMany({ where: { id: req.params.id, ownerId: req.userId }, data: parse.data });
  if (updated.count === 0) return res.status(404).json({ error: 'Not found' });
  const item = await prisma.client.findUnique({ where: { id: req.params.id } });
  res.json(item);
});

clientsRouter.delete('/:id', async (req: AuthedRequest, res) => {
  const deleted = await prisma.client.deleteMany({ where: { id: req.params.id, ownerId: req.userId } });
  if (deleted.count === 0) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});