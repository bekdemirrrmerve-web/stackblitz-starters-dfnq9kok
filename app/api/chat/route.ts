import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type ChatBody = {
  message?: string;
  userId?: string;
  mode?: 'chat' | 'research' | 'voice' | 'lab' | 'content' | string;
};

function buildLocalReply(message: string, mode: string) {
  const cleanMessage = message.trim();

  if (!cleanMessage) {
    return 'Kanka mesaj boş geldi. Bana bir şey yaz, Sirius Core API cevaplasın.';
  }

  if (mode === 'lab') {
    return `Sirius Core API Lab modu mesajını aldı: "${cleanMessage}". İleride burada kimya, formülasyon, INCI ve analiz beyni çalışacak.`;
  }

  if (mode === 'content') {
    return `Sirius Core API İçerik modu mesajını aldı: "${cleanMessage}". İleride burada hook, senaryo, TikTok/Reels metni ve kampanya fikri üreteceğiz.`;
  }

  if (mode === 'research') {
    return `Sirius Core API Araştırma modu mesajını aldı: "${cleanMessage}". İleride burada web araştırması, kaynak okuma ve özetleme çalışacak.`;
  }

  if (mode === 'voice') {
    return `Sirius Core API Ses modu mesajını aldı: "${cleanMessage}". İleride burada insansı sesli konuşma sistemi olacak.`;
  }

  return `Sirius Core API mesajını aldı kanka: "${cleanMessage}". Şu an v0.1 yerel beyin modundayım. Bir sonraki adımda beni gerçek modele bağlayacağız.`;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const message = searchParams.get('message') || 'Merhaba';
  const mode = searchParams.get('mode') || 'chat';

  return NextResponse.json({
    ok: true,
    name: 'Sirius Core API',
    endpoint: '/api/chat',
    method: 'GET',
    mode,
    reply: buildLocalReply(message, mode),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as ChatBody;

    const message = body.message || '';
    const mode = body.mode || 'chat';
    const userId = body.userId || 'guest';

    return NextResponse.json({
      ok: true,
      name: 'Sirius Core API',
      endpoint: '/api/chat',
      method: 'POST',
      userId,
      mode,
      reply: buildLocalReply(message, mode),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: 'CHAT_API_ERROR',
        message: 'Sirius Core API cevap üretirken hata aldı.',
      },
      { status: 500 }
    );
  }
}
