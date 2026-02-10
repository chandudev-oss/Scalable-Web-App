import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/tasks', taskRoutes);
app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

app.use((_, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, _, res) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

export default app;
