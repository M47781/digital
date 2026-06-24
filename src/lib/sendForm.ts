const WEBHOOK_URL =
    'https://script.google.com/macros/s/AKfycbyC7XxD3Wjmfh61V0oLYJdZw8yDJuPnBnZSxKHQuO0s284z5yOvXzX457FcqsjIwmPm/exec';

export async function sendForm(
    data: Record<string, string>,
    telegramData: Record<string, string>
) {
    const webhookPromise = fetch(WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data),
    });

    const telegramPromise = fetch('/api/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(telegramData),
    }).catch((err) => console.error('Telegram error:', err));

    await Promise.all([webhookPromise, telegramPromise]);

    return true;
}
