import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { AuthedRequest, requireAuth } from '../middleware/authMiddleware.js';

export const activitiesRouter = Router();

const activitySchema = z.object({
  type: z.enum(['CALL', 'MEETING', 'VISIT', 'TASK']),
  title: z.string().min(1),
  description: z.string().optional(),
  dueAt: z.string().datetime().optional(),
  doneAt: z.string().datetime().optional(),
  clientId: z.string().optional(),
  propertyId: z.string().optional(),
  landId: z.string().optional()
});

activitiesRouter.use(requireAuth);

activitiesRouter.get('/', async (req: AuthedRequest, res) => {
  const page = Number(req.query.page || 1);
  const pageSize = Math.min(100, Number(req.query.pageSize || 20));
  const [total, items] = await Promise.all([
    prisma.activity.count({ where: { ownerId: req.userId } }),
    prisma.activity.findMany({
      where: { ownerId: req.userId },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize
    })
  ]);
  res.json({ total, items, page, pageSize });
});

activitiesRouter.post('/', async (req: AuthedRequest, res) => {
  const parse = activitySchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const data = parse.data;
  const created = await prisma.activity.create({
    data: {
      type: data.type,
      title: data.title,
      description: data.description,
      dueAt: data.dueAt ? new Date(data.dueAt) : undefined,
      doneAt: data.doneAt ? new Date(data.doneAt) : undefined,
      clientId: data.clientId,
      propertyId: data.propertyId,
      landId: data.landId,
      ownerId: req.userId!
    }
  });
  res.status(201).json(created);
});

activitiesRouter.put('/:id', async (req: AuthedRequest, res) => {
  const parse = activitySchema.partial().safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const data = parse.data;
  const updated = await prisma.activity.updateMany({
    where: { id: req.params.id, ownerId: req.userId },
    data: {
      ...('type' in data ? { type: data.type } : {}),
      ...('title' in data ? { title: data.title } : {}),
      ...('description' in data ? { description: data.description } : {}),
      ...('dueAt' in data ? { dueAt: data.dueAt ? new Date(data.dueAt) : null } : {}),
      ...('doneAt' in data ? { doneAt: data.doneAt ? new Date(data.doneAt) : null } : {}),
      ...('clientId' in data ? { clientId: data.clientId ?? null } : {}),
      ...('propertyId' in data ? { propertyId: data.propertyId ?? null } : {}),
      ...('landId' in data ? { landId: data.landId ?? null } : {})
    }
  });
  if (updated.count === 0) return res.status(404).json({ error: 'Not found' });
  const item = await prisma.activity.findUnique({ where: { id: req.params.id } });
  res.json(item);
});

activitiesRouter.delete('/:id', async (req: AuthedRequest, res) => {
  const deleted = await prisma.activity.deleteMany({ where: { id: req.params.id, ownerId: req.userId } });
  if (deleted.count === 0) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});