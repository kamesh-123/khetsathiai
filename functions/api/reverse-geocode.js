const DEFAULT_REVERSE_GEOCODE_URL = 'https://nominatim.openstreetmap.org/reverse';
const LOCATION_CACHE_TTL = 86400;
const SUPPORTED_LANGUAGES = new Set(['en', 'hi', 'mr', 'bn', 'gu', 'kn', 'ml', 'or', 'pa', 'ta', 'te', 'ur', 'as']);

function jsonResponse(body, status = 200, cacheControl = 'no-store') {
    return Response.json(body, {
        status,
        headers: { 'cache-control': cacheControl }
    });
}

function uniqueNames(values) {
    const seen = new Set();
    return values.filter((value) => {
        if (typeof value !== 'string' || !value.trim()) return false;
        const key = value.trim().toLocaleLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    }).map((value) => value.trim());
}

export async function onRequestGet({ request, env }) {
    const requestUrl = new URL(request.url);
    const latitudeValue = requestUrl.searchParams.get('latitude');
    const longitudeValue = requestUrl.searchParams.get('longitude');
    const latitude = Number(latitudeValue);
    const longitude = Number(longitudeValue);
    if (
        latitudeValue === null ||
        longitudeValue === null ||
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
    ) {
        return jsonResponse({ error: 'A valid latitude and longitude are required.' }, 400);
    }

    const roundedLatitude = Number(latitude.toFixed(4));
    const roundedLongitude = Number(longitude.toFixed(4));
    const requestedLanguage = requestUrl.searchParams.get('language') || 'en';
    const language = SUPPORTED_LANGUAGES.has(requestedLanguage) ? requestedLanguage : 'en';
    const cacheKey = new Request(
        `${requestUrl.origin}/api/reverse-geocode?latitude=${roundedLatitude.toFixed(4)}&longitude=${roundedLongitude.toFixed(4)}&language=${language}&version=2`
    );
    const cache = caches.default;
    const cachedResponse = await cache.match(cacheKey);
    if (cachedResponse) return cachedResponse;

    let providerUrl;
    try {
        providerUrl = new URL(env.REVERSE_GEOCODE_URL || DEFAULT_REVERSE_GEOCODE_URL);
    } catch {
        return jsonResponse({ error: 'The place-name service is misconfigured.' }, 500);
    }
    if (providerUrl.protocol !== 'https:') {
        return jsonResponse({ error: 'The place-name service must use HTTPS.' }, 500);
    }
    providerUrl.searchParams.set('lat', roundedLatitude.toFixed(4));
    providerUrl.searchParams.set('lon', roundedLongitude.toFixed(4));
    providerUrl.searchParams.set('format', 'jsonv2');
    providerUrl.searchParams.set('addressdetails', '1');
    providerUrl.searchParams.set('zoom', '14');
    providerUrl.searchParams.set('accept-language', language);

    let providerResponse;
    try {
        providerResponse = await fetch(providerUrl, {
            headers: {
                accept: 'application/json',
                'user-agent': 'KhetSathi/1.0 (+https://khetsathiai.kameshkatuke.workers.dev)',
                referer: requestUrl.origin
            }
        });
    } catch (error) {
        console.error('Reverse geocoding request failed:', error);
        return jsonResponse({ error: 'The place-name service is temporarily unavailable.' }, 502);
    }
    if (!providerResponse.ok) {
        return jsonResponse({
            error: providerResponse.status === 429
                ? 'The place-name service is busy. Please try again later.'
                : 'The place-name service is temporarily unavailable.'
        }, providerResponse.status === 429 ? 503 : 502);
    }

    let result;
    try {
        result = await providerResponse.json();
    } catch (error) {
        console.error('Reverse geocoding response was not valid JSON:', error);
        return jsonResponse({ error: 'The place-name service returned an invalid response.' }, 502);
    }

    const address = result && result.address && typeof result.address === 'object' ? result.address : {};
    const locality = address.village
        || address.hamlet
        || address.isolated_dwelling
        || address.town
        || address.city
        || address.suburb
        || address.neighbourhood
        || address.locality
        || address.municipality
        || address.city_district;
    const district = address.state_district || address.district || address.county;
    const nameParts = uniqueNames([locality, district || address.state, address.country]).slice(0, 2);
    if (!nameParts.length) {
        return jsonResponse({ error: 'No nearby village or area name was found.' }, 404);
    }

    const response = jsonResponse({
        name: nameParts.join(', '),
        attribution: '© OpenStreetMap contributors'
    }, 200, `public, max-age=${LOCATION_CACHE_TTL}, s-maxage=${LOCATION_CACHE_TTL}`);
    await cache.put(cacheKey, response.clone());
    return response;
}
