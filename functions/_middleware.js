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

    return context.next();
}