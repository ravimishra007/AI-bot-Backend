import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import chatRouter from './routes/chat.js';

const app = express();
const port = process.env.PORT || 3001;
const origin = process.env.FRONTEND_ORIGIN || 'http://localhost:3000';

app.use(cors({ origin, credentials: false }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/api/chat', chatRouter);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});