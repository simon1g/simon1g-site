const CANONICAL_HOST = 'simon1g.xyz';
const PAGES_HOST = 'simon1g-site.pages.dev';

export async function onRequest(context) {
    const url = new URL(context.request.url);
    const hostname = url.hostname.toLowerCase();

    if (hostname === PAGES_HOST || hostname.endsWith(`.${PAGES_HOST}`)) {
        url.protocol = 'https:';
        url.hostname = CANONICAL_HOST;
        url.port = '';
        return Response.redirect(url.toString(), 301);
    }

    const response = await context.next();
    if (
        url.pathname.startsWith('/assets/') &&
        response.headers.get('Content-Type')?.toLowerCase().startsWith('text/html')
    ) {
        return new Response('Not Found', {
            status: 404,
            headers: {
                'Cache-Control': 'no-store',
                'Content-Type': 'text/plain; charset=utf-8',
                'X-Content-Type-Options': 'nosniff',
            },
        });
    }

    return response;
}