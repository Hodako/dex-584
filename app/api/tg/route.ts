import { NextRequest, NextResponse } from 'next/server';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID!;
const BASE = `https://api.telegram.org/bot${BOT_TOKEN}`;

async function callTg(method: string, payload: object) {
  const res = await fetch(`${BASE}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, message, messageId } = body;

    if (!BOT_TOKEN || !CHAT_ID) {
      return NextResponse.json({ ok: false, error: 'Missing env vars' }, { status: 500 });
    }

    // ── Send a new message, return its message_id ──────────────────────────
    if (action === 'send') {
      const data = await callTg('sendMessage', {
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'HTML',
      });
      return NextResponse.json({ ok: true, messageId: data?.result?.message_id });
    }

    // ── Edit existing message in place (live update) ───────────────────────
    if (action === 'edit' && messageId) {
      await callTg('editMessageText', {
        chat_id: CHAT_ID,
        message_id: messageId,
        text: message,
        parse_mode: 'HTML',
      });
      return NextResponse.json({ ok: true });
    }

    // ── Pin a message ──────────────────────────────────────────────────────
    if (action === 'pin' && messageId) {
      await callTg('pinChatMessage', {
        chat_id: CHAT_ID,
        message_id: messageId,
        disable_notification: true,
      });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: 'Invalid action' }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
