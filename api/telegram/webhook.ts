import type { VercelRequest, VercelResponse } from '@vercel/node';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const update = req.body;

    // Handle incoming messages from Telegram
    if (update.message && update.message.text) {
      const text = update.message.text;
      const chatId = update.message.chat.id;

      // Parse price updates in format: "ORD-xxxx 5000"
      const priceMatch = text.match(/ORD-[0-9]+-[a-z0-9]+\s+(\d+)/i);

      if (priceMatch) {
        const orderId = text.split(' ')[0];
        const amount = priceMatch[1];

        // Update order in database/storage
        await fetch(`${process.env.VERCEL_URL || 'http://localhost:3000'}/api/orders/${orderId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: parseFloat(amount), status: 'quoted' }),
        });

        // Send confirmation to Telegram
        await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `✅ Стоимость для заказа ${orderId} установлена: ${amount} ₽`,
          }),
        });
      }
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
