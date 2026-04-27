import type { VercelRequest, VercelResponse } from '@vercel/node';
import formidable from 'formidable';
import fs from 'fs';

export const config = {
  api: {
    bodyParser: false,
  },
};

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.error('Missing environment variables');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const form = formidable({ multiples: false });

    const { fields, files } = await new Promise<{ fields: formidable.Fields; files: formidable.Files }>((resolve, reject) => {
      form.parse(req as any, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    const brief = Array.isArray(fields.brief) ? fields.brief[0] : fields.brief;
    const photoFile = files.photo?.[0];

    if (!photoFile || !brief) {
      return res.status(400).json({ error: 'Missing photo or brief' });
    }

    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Read photo file
    const photoBuffer = fs.readFileSync(photoFile.filepath);

    // Send photo to Telegram
    const formData = new FormData();
    const blob = new Blob([photoBuffer], { type: photoFile.mimetype || 'image/jpeg' });
    formData.append('chat_id', TELEGRAM_CHAT_ID);
    formData.append('photo', blob, photoFile.originalFilename || 'photo.jpg');
    formData.append('caption', `🆕 Новый заказ #${orderId}\n\n📝 Техническое задание:\n${brief}\n\n⏰ Ожидает расчета стоимости`);

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`,
      {
        method: 'POST',
        body: formData,
      }
    );

    const telegramData = await telegramResponse.json();

    if (!telegramData.ok) {
      console.error('Telegram API error:', telegramData);
      return res.status(500).json({ error: 'Failed to send to Telegram' });
    }

    // Clean up uploaded file
    fs.unlinkSync(photoFile.filepath);

    // In production, save order to database here
    return res.status(200).json({
      success: true,
      orderId,
      message: 'Order sent successfully',
    });
  } catch (error) {
    console.error('Error processing order:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
