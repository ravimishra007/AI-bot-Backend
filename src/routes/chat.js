import { z } from 'zod';
import { Router } from 'express';
import { getChatCompletion } from '../lib/llm.js';

const router = Router();

const ChatRequestSchema = z.object({
  message: z.string().min(1, 'Message is required'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string()
      })
    )
    .optional()
    .default([])
});

router.post('/', async (req, res) => {
  const parsed = ChatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res
      .status(400)
      .json({ error: 'Invalid request', details: parsed.error.flatten() });
  }

  try {
    const { message, history } = parsed.data;
    const reply = await getChatCompletion({ message, history });
    return res.json({ reply });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Chat failed' });
  }
});

export default router;