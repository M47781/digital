import { NextRequest, NextResponse } from 'next/server';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

function formatMessage(data: any): string {
    const { form_type } = data;

    if (form_type === 'project') {
        return [
            '🚀 *طلب مشروع جديد*',
            '',
            `👤 *الاسم:* ${data.full_name || '—'}`,
            `📧 *البريد:* ${data.email || '—'}`,
            `📱 *الهاتف:* ${data.phone || '—'}`,
            `🔧 *الخدمة:* ${data.service || '—'}`,
            `🎨 *رابط Figma:* ${data.figma_link || '—'}`,
            `📝 *وصف المشروع:* ${data.project_description || '—'}`,
            `📌 *ملاحظات:* ${data.notes || '—'}`,
        ].join('\n');
    }

    if (form_type === 'join') {
        return [
            '👋 *طلب انضمام جديد*',
            '',
            `👤 *الاسم:* ${data.name || '—'}`,
            `📧 *البريد:* ${data.email || '—'}`,
            `💼 *التخصص:* ${data.speciality || '—'}`,
            `🔗 *Portfolio:* ${data.portfolio || '—'}`,
            `📝 *نبذة:* ${data.bio || '—'}`,
        ].join('\n');
    }

    if (form_type === 'contact') {
        return [
            '✉️ *رسالة تواصل جديدة*',
            '',
            `👤 *الاسم:* ${data.name || '—'}`,
            `📧 *البريد:* ${data.email || '—'}`,
            `💬 *الرسالة:* ${data.message || '—'}`,
        ].join('\n');
    }

    return `📩 *رسالة جديدة*\n\n${JSON.stringify(data, null, 2)}`;
}

export async function POST(request: NextRequest) {
    try {
        const data = await request.json();

        if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
            return NextResponse.json(
                { error: 'Telegram configuration missing' },
                { status: 500 }
            );
        }

        const message = formatMessage(data);

        const telegramResponse = await fetch(
            `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: 'Markdown',
                }),
            }
        );

        const result = await telegramResponse.json();

        if (!result.ok) {
            console.error('Telegram API error:', result);
            return NextResponse.json(
                { error: 'Failed to send Telegram message' },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Telegram route error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
