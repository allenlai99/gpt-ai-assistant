import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';
import { authRouter } from './routes/auth.js';
import { clientsRouter } from './routes/clients.js';
import { propertiesRouter } from './routes/properties.js';
import { landsRouter } from './routes/lands.js';
import { activitiesRouter } from './routes/activities.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/auth', authRouter);
app.use('/clients', clientsRouter);
app.use('/properties', propertiesRouter);
app.use('/lands', landsRouter);
app.use('/activities', activitiesRouter);

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Real Estate API', version: '1.0.0' },
    servers: [{ url: `http://localhost:${process.env.PORT || 4000}` }],
    components: {
      securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } }
    },
    security: [{ bearerAuth: [] }]
  },
  apis: []
});
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
  console.log(`Swagger docs available at http://localhost:${port}/docs`);
});