const RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';

function jsonResponse(body, status = 200) {
    return Response.json(body, {
        status,
        headers: {
            'cache-control': 'no-store',
            'content-type': 'application/json; charset=utf-8'
        }
    });
}

export async function onRequestMarketPost({ request, env }) {
    let payload;
    try {
        payload = await request.json();
    } catch {
        return jsonResponse({ error: 'Invalid request.' }, 400);
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return jsonResponse({ error: 'Invalid request.' }, 400);
    }

    const apiKey = env.DATA_GOV_API_KEY;
    if (!apiKey) {
        return jsonResponse({ error: 'Official market API key is not configured.' }, 503);
    }

    const url = new URL(`https://api.data.gov.in/resource/${RESOURCE_ID}`);
    url.searchParams.set('api-key', apiKey);
    url.searchParams.set('format', 'json');
    url.searchParams.set('limit', '50');
    if (typeof payload.state === 'string' && payload.state) {
        url.searchParams.set('filters[state]', payload.state);
    }
    if (typeof payload.district === 'string' && payload.district && payload.district !== 'All') {
        url.searchParams.set('filters[district]', payload.district);
    }
    if (typeof payload.commodity === 'string' && payload.commodity && payload.commodity !== 'All') {
        url.searchParams.set('filters[commodity]', payload.commodity);
    }

    try {
        const response = await fetch(url.toString(), { signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error(`Market API returned ${response.status}`);
        const data = await response.json();
        const records = (data.records || []).map((record) => ({
            state: record.state || record.state_name || payload.state || '',
            district: record.district || record.district_name || payload.district || '',
            market: record.market || record.market_name || 'APMC',
            commodity: record.commodity || payload.commodity || '',
            arrivals: Number(record.arrival || record.arrivals || record.arrival_quantity || 0),
            min: Number(record.min_price || record.min_modal_price || 0),
            modal: Number(record.modal_price || record.modal || 0),
            max: Number(record.max_price || record.max_modal_price || 0),
            date: record.arrival_date || record.price_date || 'Date unavailable'
        })).filter((record) => record.commodity && record.modal > 0);

        const fetchedAt = new Date().toISOString();
        return jsonResponse({
            records,
            source: 'AGMARKNET via data.gov.in',
            fetchedAt,
            updatedAt: fetchedAt
        });
    } catch (error) {
        console.error('Market price request failed:', error);
        return jsonResponse({ error: 'The official market source is temporarily unavailable.' }, 502);
    }
}
