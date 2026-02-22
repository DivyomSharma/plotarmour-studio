export const config = { runtime: 'edge' };

const BOT_PATTERN =
    /facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|WhatsApp|TelegramBot|Discordbot|Googlebot|bingbot/i;

export default async function handler(request: Request) {
    const ua = request.headers.get('user-agent') ?? '';

    if (!BOT_PATTERN.test(ua)) {
        const url = new URL(request.url);
        const res = await fetch(`${url.origin}/index.html`);
        return new Response(res.body, {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
    }

    const title = 'Our Team | PlotArmour Studio';
    const description =
        'Meet the team building the next generation of digital experiences, games, and brands at PlotArmour Studio.';
    const image = 'https://studio.theplotarmour.store/banner.png';
    const pageUrl = 'https://studio.theplotarmour.store/team';

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta property="og:type"        content="website" />
  <meta property="og:title"       content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image"       content="${image}" />
  <meta property="og:url"         content="${pageUrl}" />
  <meta property="og:site_name"   content="PlotArmour Studio" />
  <meta name="twitter:card"        content="summary_large_image" />
  <meta name="twitter:site"        content="@PlotArmour" />
  <meta name="twitter:title"       content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image"       content="${image}" />
  <meta http-equiv="refresh" content="0; url=/team" />
</head>
<body>
  <p>Redirecting to <a href="/team">PlotArmour Studio Team</a>...</p>
</body>
</html>`;

    return new Response(html, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
}
