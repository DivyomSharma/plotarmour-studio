export const config = { runtime: 'edge' };

// Bot user-agents that crawl for Open Graph / social media previews
const BOT_PATTERN =
    /facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|WhatsApp|TelegramBot|Discordbot|Googlebot|bingbot/i;

export default async function handler(request: Request) {
    const ua = request.headers.get('user-agent') ?? '';

    // Only intercept for social-media bots; real users get the normal SPA
    if (!BOT_PATTERN.test(ua)) {
        // Serve the SPA index.html for real users
        const url = new URL(request.url);
        const origin = url.origin;
        const res = await fetch(`${origin}/index.html`);
        return new Response(res.body, {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
    }

    const title = 'Intern at PlotArmour Studio | Apply Now';
    const description =
        'Work on real projects in AI, design, development, and digital strategy. Structured internships with real-world project contribution, mentorship, and performance-based growth.';
    const image = 'https://studio.theplotarmour.store/intern-banner.png';
    const pageUrl = 'https://studio.theplotarmour.store/intern';

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${description}" />

  <!-- Open Graph -->
  <meta property="og:type"        content="website" />
  <meta property="og:title"       content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image"       content="${image}" />
  <meta property="og:url"         content="${pageUrl}" />
  <meta property="og:site_name"   content="PlotArmour Studio" />

  <!-- Twitter Card -->
  <meta name="twitter:card"        content="summary_large_image" />
  <meta name="twitter:site"        content="@PlotArmour" />
  <meta name="twitter:title"       content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image"       content="${image}" />

  <!-- Redirect real browsers to the SPA -->
  <meta http-equiv="refresh" content="0; url=/intern" />
</head>
<body>
  <p>Redirecting to <a href="/intern">PlotArmour Studio Internships</a>...</p>
</body>
</html>`;

    return new Response(html, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
}
