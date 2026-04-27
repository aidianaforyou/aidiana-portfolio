import type { VercelRequest, VercelResponse } from '@vercel/node';

// In-memory storage for demo (use database in production)
const orders = new Map<string, { amount?: number; status: string }>();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid order ID' });
  }

  if (req.method === 'GET') {
    // Get order status
    const order = orders.get(id) || { status: 'pending' };
    return res.status(200).json(order);
  }

  if (req.method === 'POST') {
    // Update order (called by webhook from Telegram)
    const { amount, status } = req.body;

    orders.set(id, {
      amount: amount ? parseFloat(amount) : undefined,
      status: status || 'pending',
    });

    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
