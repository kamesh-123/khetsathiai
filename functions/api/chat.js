const MODEL_ID = '@cf/google/gemma-4-26b-a4b-it';
const LANGUAGE_NAMES = { en: 'English', hi: 'Hindi', mr: 'Marathi' };
const MAX_BODY_LENGTH = 4000000;
const MAX_IMAGE_LENGTH = 3500000;

function jsonResponse(body, status = 200) {
    return Response.json(body, {
        status,
        headers: { 'cache-control': 'no-store' }
    });
}

export async function onRequestPost({ request, env }) {
    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_LENGTH) {
        return jsonResponse({ error: 'Request is too large.' }, 413);
    }

    let payload;
    try {
        payload = JSON.parse(rawBody);
    } catch {
        return jsonResponse({ error: 'Invalid request.' }, 400);
    }

    const language = LANGUAGE_NAMES[payload.language] ? payload.language : 'en';
    if (!Array.isArray(payload.messages)) {
        return jsonResponse({ error: 'Messages are required.' }, 400);
    }

    const messages = payload.messages
        .filter((message) => message && ['user', 'assistant'].includes(message.role) && typeof message.content === 'string')
        .slice(-10)
        .map((message) => ({
            role: message.role,
            content: message.content.trim().slice(0, 3000)
        }))
        .filter((message) => message.content.length > 0);

    const lastMessage = messages.at(-1);
    if (!lastMessage || lastMessage.role !== 'user') {
        return jsonResponse({ error: 'A user message is required.' }, 400);
    }

    let imageData = null;
    if (payload.imageData !== undefined && payload.imageData !== null) {
        if (typeof payload.imageData !== 'string' || payload.imageData.length > MAX_IMAGE_LENGTH) {
            return jsonResponse({ error: 'Image is too large. Please choose a smaller photo.' }, 413);
        }
        if (!/^data:image\/(jpeg|png|webp);base64,/.test(payload.imageData)) {
            return jsonResponse({ error: 'Please upload a JPEG, PNG, or WEBP image.' }, 400);
        }
        imageData = payload.imageData;
    }

    if (!env.AI) {
        return jsonResponse({ error: 'The AI service is not configured yet.' }, 503);
    }

    const systemPrompt = `You are KhetSathi, a careful farming assistant for smallholder farmers in India. Reply in ${LANGUAGE_NAMES[language]}. Use short, plain, practical language. Ask a clarifying question when crop, location, growth stage, or symptoms are missing. Be cautious: never claim certainty from a photo, never invent live weather or market prices, and never prescribe pesticide brands, dosages, or application rates. For suspected disease or chemical treatment, describe visible clues as possibilities, suggest low-risk observation steps, and recommend confirming with a local agriculture officer or Krishi Vigyan Kendra. State uncertainty clearly. Do not present yourself as a substitute for an agronomist.`;
    const modelMessages = [
        { role: 'system', content: systemPrompt },
        ...messages.map((message, index) => {
            if (imageData && index === messages.length - 1) {
                return {
                    role: 'user',
                    content: [
                        { type: 'text', text: message.content || 'Please describe possible visible signs in this crop photo. Do not claim a confirmed diagnosis.' },
                        { type: 'image_url', image_url: { url: imageData } }
                    ]
                };
            }
            return message;
        })
    ];

    try {
        const result = await env.AI.run(MODEL_ID, {
            messages: modelMessages,
            max_completion_tokens: 450,
            temperature: 0.25,
            chat_template_kwargs: { enable_thinking: false }
        });
        const reply = result && result.choices && result.choices[0] && result.choices[0].message && result.choices[0].message.content;
        if (typeof reply !== 'string' || !reply.trim()) {
            return jsonResponse({ error: 'The assistant could not create a reply. Please try again.' }, 502);
        }
        return jsonResponse({ reply: reply.trim() });
    } catch (error) {
        console.error('Workers AI request failed:', error);
        return jsonResponse({ error: 'The assistant is temporarily unavailable. Please try again.' }, 502);
    }
}