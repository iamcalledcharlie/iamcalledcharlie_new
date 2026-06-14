(function () {
  const WEBHOOK_URL = 'https://discord.com/api/webhooks/1515707962889470163/_iWQ8QBFIYlUVIJVXDLCuUWuomTLY3k0qp3EnDKVKJZCisTtAaywT9CbuotiX2VUI1EP';

  async function sendVisit() {
    let ip = 'unknown';

    try {
      const response = await fetch('https://api.ipify.org?format=json', {
        cache: 'no-store',
        headers: { Accept: 'application/json' }
      });
      if (response.ok) {
        const data = await response.json();
        if (data && data.ip) {
          ip = data.ip;
        }
      }
    } catch (error) {
      console.warn('Visitor IP lookup failed', error);
    }

    const payload = {
      content: [
        'New site visit',
        `IP: ${ip}`,
        `Page: ${window.location.href}`,
        `Referrer: ${document.referrer || 'direct'}`,
        `User-Agent: ${navigator.userAgent}`,
        `Time: ${new Date().toISOString()}`
      ].join('\n')
    };

    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      });
    } catch (error) {
      console.warn('Visitor webhook delivery failed', error);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sendVisit, { once: true });
  } else {
    sendVisit();
  }
})();
