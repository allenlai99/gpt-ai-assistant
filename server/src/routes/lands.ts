import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { AuthedRequest, requireAuth } from '../middleware/authMiddleware.js';

export const landsRouter = Router();

const landSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  address: z.string().min(1),
  city: z.string().min(1),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  price: z.number().int().optional(),
  areaSqm: z.number().optional(),
  zoning: z.string().optional(),
  status: z.enum(['DRAFT', 'ACTIVE', 'SOLD', 'ARCHIVED']).optional()
});

landsRouter.use(requireAuth);

landsRouter.get('/', async (req: AuthedRequest, res) => {
  const q = String(req.query.q || '').trim();
  const city = String(req.query.city || '').trim();
  const status = String(req.query.status || '').trim();
  const page = Number(req.query.page || 1);
  const pageSize = Math.min(100, Number(req.query.pageSize || 20));
  const where: any = { ownerId: req.userId };
  if (q) where.OR = [{ title: { contains: q } }, { address: { contains: q } }];
  if (city) where.city = { contains: city };
  if (status) where.status = status as any;
  const [total, items] = await Promise.all([
    prisma.landParcel.count({ where }),
    prisma.landParcel.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize })
  ]);
  res.json({ total, items, page, pageSize });
});

landsRouter.post('/', async (req: AuthedRequest, res) => {
  const parse = landSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const created = await prisma.landParcel.create({ data: { ...parse.data, ownerId: req.userId! } });
  res.status(201).json(created);
});

landsRouter.get('/:id', async (req: AuthedRequest, res) => {
  const item = await prisma.landParcel.findFirst({ where: { id: req.params.id, ownerId: req.userId } });
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

landsRouter.put('/:id', async (req: AuthedRequest, res) => {
  const parse = landSchema.partial().safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const updated = await prisma.landParcel.updateMany({ where: { id: req.params.id, ownerId: req.userId }, data: parse.data });
  if (updated.count === 0) return res.status(404).json({ error: 'Not found' });
  const item = await prisma.landParcel.findUnique({ where: { id: req.params.id } });
  res.json(item);
});

landsRouter.delete('/:id', async (req: AuthedRequest, res) => {
  const deleted = await prisma.landParcel.deleteMany({ where: { id: req.params.id, ownerId: req.userId } });
  if (deleted.count === 0) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});