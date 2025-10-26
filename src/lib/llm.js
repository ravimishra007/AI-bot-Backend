import { ChatOpenAI } from '@langchain/openai';
import { AIMessage, HumanMessage, SystemMessage } from '@langchain/core/messages';

const model = new ChatOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  temperature: Number(process.env.OPENAI_TEMPERATURE ?? 0.3),
  maxTokens: Number(process.env.AI_MAX_TOKENS ?? 0) || undefined
});


const SYSTEM_PROMPT = 'You are a helpful, concise assistant. Answer clearly.';

export async function getChatCompletion({ message, history = [] }) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is missing');
  }

  const lcMessages = [
    new SystemMessage(SYSTEM_PROMPT),
    ...history.map((m) =>
      m.role === 'user' ? new HumanMessage(m.content) : new AIMessage(m.content)
    ),
    new HumanMessage(message)
  ];

  const response = await model.invoke(lcMessages);
  const content =
    typeof response.content === 'string'
      ? response.content
      : response.content?.map((c) => c.text).join('') ?? '';
  return content.trim();
}