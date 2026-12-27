import { AGRICULTURE_GUIDANCE } from '../../data/agriculture-guidance.js';
const MODEL_ID = '@cf/google/gemma-4-26b-a4b-it';
const LANGUAGE_NAMES = {
    en: 'English', hi: 'Hindi', mr: 'Marathi', bn: 'Bengali', gu: 'Gujarati',
    kn: 'Kannada', ml: 'Malayalam', or: 'Odia', pa: 'Punjabi', ta: 'Tamil',
    te: 'Telugu', ur: 'Urdu', as: 'Assamese'
};
const MAX_BODY_LENGTH = 4000000;
const MAX_IMAGE_LENGTH = 3500000;
const MAX_CONTEXT_AGE_MS = 60 * 60 * 1000;
const MARKET_TERMS = /\b(market|price|prices|rate|rates|mandi|apmc|sell|selling|sale|modal|bhav|bhaav|daam|keemat)\b|बाजार|बाज़ार|मंडी|भाव|किंमत|दर|विक्री|बिक्री|બજાર|કિંમત|ભાવ|વેંચ|சந்தை|விலை|ధర|మార్కెట్|ಬೆಲೆ|ಮಾರುಕಟ್ಟೆ|വില|വിപണി|বাজার|দাম|ਮੰਡੀ|ਦਾਮ|قیمت|بازار/i;

function detectLanguage(text) {
    if (!text) return null;
    if (/[\u0900-\u097F]/.test(text)) {
        if (/महाराष्ट्र|कांदा|बाजारभाव|पीक|पाऊस|खत|कीड|शेतकरी/.test(text)) return 'mr';
        return 'hi';
    }
    if (/[\u0980-\u09FF]/.test(text)) {
        return /অসমীয়া|অসম|আমি|কৃষি|কাষ|পানী/.test(text) ? 'as' : 'bn';
    }
    if (/[\u0A80-\u0AFF]/.test(text)) return 'gu';
    if (/[\u0A00-\u0A7F]/.test(text)) return 'pa';
    if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
    if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
    if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
    if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
    if (/[\u0B00-\u0B7F]/.test(text)) return 'or';
    if (/[\u0600-\u06FF]/.test(text)) return 'ur';
    if (/मराठी|महाराष्ट्र|कांदा|पाऊस|पीक|शेत/.test(text)) return 'mr';
    if (/हिन्दी|हिंदी|फसल|प्याज|मिट्टी|किसान/.test(text)) return 'hi';
    if (/बंगाली|বাংলা|বাঙালি/.test(text)) return 'bn';
    return null;
}

function jsonResponse(body, status = 200) {
    return Response.json(body, {
        status,
        headers: {
            'cache-control': 'no-store',
            'content-type': 'application/json; charset=utf-8'
        }
    });
}

function isFreshContextTimestamp(value) {
    if (typeof value !== 'string') return false;
    const timestamp = Date.parse(value);
    const age = Date.now() - timestamp;
    return Number.isFinite(timestamp) && age >= -60_000 && age <= MAX_CONTEXT_AGE_MS;
}

function boundedNumber(value, minimum, maximum) {
    return typeof value === 'number' && Number.isFinite(value) && value >= minimum && value <= maximum
        ? value
        : null;
}

function safeContextText(value, maximumLength) {
    return typeof value === 'string'
        ? value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maximumLength)
        : '';
}

function weatherDescription(code) {
    const labels = {
        0: 'clear',
        1: 'mostly clear',
        2: 'partly cloudy',
        3: 'overcast',
        45: 'fog',
        48: 'fog',
        51: 'drizzle',
        53: 'drizzle',
        55: 'drizzle',
        56: 'freezing drizzle',
        57: 'freezing drizzle',
        61: 'rain',
        63: 'rain',
        65: 'heavy rain',
        66: 'freezing rain',
        67: 'freezing rain',
        71: 'snow',
        73: 'snow',
        75: 'heavy snow',
        77: 'snow grains',
        80: 'rain showers',
        81: 'rain showers',
        82: 'heavy rain showers',
        85: 'snow showers',
        86: 'heavy snow showers',
        95: 'thunderstorm',
        96: 'thunderstorm with hail',
        99: 'thunderstorm with hail'
    };
    return Number.isInteger(code) ? labels[code] || 'unclassified conditions' : null;
}

function matchesGuidanceKeyword(question, keyword) {
    if (/^[\x00-\x7F]+$/.test(keyword)) {
        const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`\\b${escapedKeyword}\\b`, 'i').test(question);
    }
    return question.includes(keyword);
}

function buildWeatherContext(weather) {
    if (!weather || typeof weather !== 'object' || !isFreshContextTimestamp(weather.fetchedAt)) return '';
    const latitude = boundedNumber(weather.latitude, -90, 90);
    const longitude = boundedNumber(weather.longitude, -180, 180);
    if (latitude === null || longitude === null) return '';

    const details = [];
    const temperature = boundedNumber(weather.temperatureC, -80, 65);
    const feelsLike = boundedNumber(weather.apparentTemperatureC, -100, 75);
    const humidity = boundedNumber(weather.humidityPercent, 0, 100);
    const precipitation = boundedNumber(weather.precipitationMm, 0, 1000);
    const wind = boundedNumber(weather.windSpeedKmh, 0, 500);
    const condition = weatherDescription(weather.weatherCode);
    if (temperature !== null) details.push(`temperature ${temperature}°C`);
    if (feelsLike !== null) details.push(`feels-like ${feelsLike}°C`);
    if (humidity !== null) details.push(`relative humidity ${humidity}%`);
    if (precipitation !== null) details.push(`current precipitation ${precipitation} mm`);
    if (wind !== null) details.push(`wind ${wind} km/h`);
    if (condition) details.push(`condition ${condition}`);

    const forecast = Array.isArray(weather.forecast)
        ? weather.forecast.slice(0, 2).flatMap((day) => {
            if (!day || typeof day.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day.date)) return [];
            const values = [];
            const rainProbability = boundedNumber(day.rainProbabilityPercent, 0, 100);
            const rainAmount = boundedNumber(day.precipitationMm, 0, 2000);
            const high = boundedNumber(day.maxTemperatureC, -80, 65);
            const low = boundedNumber(day.minTemperatureC, -100, 60);
            if (rainProbability !== null) values.push(`rain probability ${rainProbability}%`);
            if (rainAmount !== null) values.push(`precipitation ${rainAmount} mm`);
            if (high !== null) values.push(`high ${high}°C`);
            if (low !== null) values.push(`low ${low}°C`);
            return values.length ? [`${day.date}: ${values.join(', ')}`] : [];
        })
        : [];
    const observedAt = typeof weather.observedAt === 'string'
        && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(weather.observedAt)
        ? weather.observedAt
        : '';
    if (!details.length && !forecast.length) return '';
    return `\nLive weather context from Open-Meteo, fetched ${new Date(weather.fetchedAt).toISOString()} for coordinates ${latitude}, ${longitude}${observedAt ? ` (provider observation time ${observedAt})` : ''}. These coordinates may not match the selected farm field.${details.length ? ` Current conditions: ${details.join(', ')}.` : ''}${forecast.length ? ` Dated forecast: ${forecast.join('; ')}.` : ''}`;
}

function buildMarketContext(marketData, messages) {
    const recentUserText = messages
        .filter((message) => message.role === 'user')
        .slice(-3)
        .map((message) => message.content)
        .join(' ');
    if (!MARKET_TERMS.test(recentUserText) || !marketData || typeof marketData !== 'object'
        || !isFreshContextTimestamp(marketData.fetchedAt) || !Array.isArray(marketData.records)) {
        return '';
    }

    const records = marketData.records.slice(0, 12).flatMap((record) => {
        if (!record || typeof record !== 'object') return [];
        const commodity = safeContextText(record.commodity, 80);
        const market = safeContextText(record.market, 100);
        const district = safeContextText(record.district, 80);
        const state = safeContextText(record.state, 80);
        const modal = boundedNumber(record.modal, 0.01, 1000000);
        if (!commodity || modal === null) return [];
        const minimum = boundedNumber(record.min, 0, 1000000);
        const maximum = boundedNumber(record.max, 0, 1000000);
        const arrivals = boundedNumber(record.arrivals, 0, 1000000000);
        const recordDate = safeContextText(record.date, 40);
        const location = [market, district, state].filter(Boolean).join(', ');
        return [`${commodity}${location ? ` at ${location}` : ''}: modal ₹${modal}${minimum !== null ? `, minimum ₹${minimum}` : ''}${maximum !== null ? `, maximum ₹${maximum}` : ''}${arrivals !== null ? `, arrivals ${arrivals} quintals` : ''}; record date: ${recordDate || 'unavailable'}`];
    });
    if (!records.length) return '';

    const indiaDateParts = new Intl.DateTimeFormat('en', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(new Date()).reduce((parts, part) => {
        if (part.type !== 'literal') parts[part.type] = part.value;
        return parts;
    }, {});
    const indiaToday = `${indiaDateParts.year}-${indiaDateParts.month}-${indiaDateParts.day}`;
    return `\nMarket records from AGMARKNET via data.gov.in, fetched ${new Date(marketData.fetchedAt).toISOString()} (today in India: ${indiaToday}; fetch time is not the market record date). Values are in rupees per quintal as reported. Records: ${records.join('; ')}.`;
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

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return jsonResponse({ error: 'Invalid request.' }, 400);
    }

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

    let locationContext = '';
    if (
        payload.location
        && typeof payload.location.latitude === 'number'
        && typeof payload.location.longitude === 'number'
        && payload.location.latitude >= -90
        && payload.location.latitude <= 90
        && payload.location.longitude >= -180
        && payload.location.longitude <= 180
    ) {
        const locationName = typeof payload.location.name === 'string'
            ? payload.location.name.slice(0, 200)
            : 'current location';
        locationContext = ` The user's current location is ${locationName} (latitude ${payload.location.latitude}, longitude ${payload.location.longitude}). Use this location for local weather, crop, and market context.`;
    }

    const lastMessage = messages.at(-1);
    if (!lastMessage || lastMessage.role !== 'user') {
        return jsonResponse({ error: 'A user message is required.' }, 400);
    }

    const selectedLanguage = LANGUAGE_NAMES[payload.language] ? payload.language : null;
    const language = selectedLanguage || detectLanguage(lastMessage.content) || 'en';
    const fieldContext = typeof payload.fieldContext === 'string'
        ? payload.fieldContext.slice(0, 1000)
        : '';
    const weatherContext = buildWeatherContext(payload.weather);
    const marketContext = buildMarketContext(payload.marketData, messages);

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

    const question = lastMessage.content.toLowerCase();
    const guidanceMatches = AGRICULTURE_GUIDANCE
        .filter((entry) => entry.keywords.some((keyword) => matchesGuidanceKeyword(question, keyword.toLowerCase())))
        .slice(0, 4);
    const groundingContext = guidanceMatches.length
        ? ` Agricultural guidance to ground your reply:\n${guidanceMatches.map((entry) => `- ${entry.guidance}`).join('\n')}`
        : '';

    const systemPrompt = `You are KhetSathi, a careful AI crop advisor for smallholder farmers in India, not a general-purpose chatbot. Focus on practical crop production and farm decisions: crop and soil health, irrigation, pests and diseases, safe integrated pest management, crop nutrition, sowing, harvest, storage, and farm planning. If a request is unrelated to farming, briefly explain that you specialize in agriculture and invite a farming question. Reply only in natural ${LANGUAGE_NAMES[language]}; do not switch languages or add an English translation. Use the user's script and common regional farming terms.${locationContext}${fieldContext}${weatherContext}${marketContext}${groundingContext} Accuracy rules: give only information supported by the user's details, attached weather and market records, and the agricultural guidance above. Separate facts from possibilities. Never claim a confirmed diagnosis from text or a photo alone. Never present a guess as certainty. Do not invent crop varieties, weather, market prices, sowing dates, pesticide or fertilizer brands, doses, mixing rates, waiting periods, or region-specific treatment combinations. When using attached weather, name Open-Meteo, state the fetch or observation time and forecast dates, and do not extend beyond the provided forecast. Weather applies only to its listed coordinates; do not assume these match the selected field, especially when using the default location. Without fresh weather context, say that no current forecast is attached and recommend checking a current local forecast. When using attached mandi records, use only records matching the requested crop and market location, name AGMARKNET via data.gov.in, report the record date, and distinguish it from the fetch time. Only call a record today's price when its record date matches today's date in India; otherwise say it is the latest dated record provided and ask the farmer to verify with the local APMC before selling. Without matching market records, do not quote a price and ask for crop and market location or recommend checking the official mandi report. If key details are missing, state what is safe to do now and ask only the 2-3 most useful questions needed to narrow it down. Keep replies short, plain, and practical. Format replies for easy reading: begin with a short lead sentence, use clear short headings, **bold** important labels, and numbered lists or bullet points when several facts or steps are relevant. For crop problems, give low-risk checks first: inspect several plants, compare healthy and affected plants, record symptom start date and area, check soil moisture and recent weather, and avoid unnecessary pesticide use. For pesticide or fertilizer enquiries, prioritize monitoring and integrated pest management or soil-test-led nutrient planning. Never invent exact products or quantities. Direct exact treatment, dose, and regional decisions to the approved product label, CIB&RC registration, state Agriculture Department, Krishi Vigyan Kendra, or a qualified agricultural officer. Describe relevant safety risks, personal protective equipment, drift, residue, water contamination, and emergency help. State uncertainty clearly and do not present yourself as a substitute for an agronomist.`;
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

    if (env.DB) {
        try {
            const row = await env.DB.prepare('INSERT INTO ai_usage VALUES (?,1) ON CONFLICT(day) DO UPDATE SET n=n+1 RETURNING n').bind(new Date().toISOString().slice(0, 10)).first();
            if (row.n > Number(env.AI_DAILY_LIMIT || 300)) return jsonResponse({ error: 'Today\'s AI limit is reached. Please try again tomorrow.' }, 429);
        } catch (error) {
            console.error('AI usage counter failed:', error);
        }
    }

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
        return jsonResponse({
            reply: reply.trim(),
            guidanceTopics: guidanceMatches.map((entry) => entry.topic)
        });
    } catch (error) {
        console.error('Workers AI request failed:', error);
        return jsonResponse({ error: 'The assistant is temporarily unavailable. Please try again.' }, 502);
    }
}