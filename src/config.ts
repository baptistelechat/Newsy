export const APP_CONFIG = {
  name: "Newsy",
  description: "📰 Ton assistant de veille pour les dernières actualités.",
  defaultFeeds: [
    "https://village-bim.fr/feed/",
    "https://www.hexabim.com/blog?format=feed&type=rss",
    "https://www.bimpure.com/blog.rss",
    "https://news.google.com/rss/search?q=site:lemoniteur.fr/numerique/bim&hl=fr&gl=FR&ceid=FR:fr",
    "https://news.google.com/rss/search?q=site:lemoniteur.fr/numerique/intelligence-artificielle&hl=fr&gl=FR&ceid=FR:fr",
    "https://github.com/pyrevitlabs/pyRevit/releases.atom",
    "https://github.com/microsoft/PowerToys/releases.atom",
    "https://github.com/louislam/uptime-kuma/releases.atom",
    "https://claude.com/changelog/rss.xml",
  ],
  // Flux trop larges : on ne garde que les titres qui matchent.
  // ponytail: le RSS claude.com ignore ?product= (seule la page HTML filtre), d'où un filtre sur le titre
  feedTitleFilters: {
    "https://claude.com/changelog/rss.xml":
      /claude code|code mode|desktop|cowork|artifact|connector|plugin|skill|mcp|browser|computer use|\bship\b|opus|sonnet|haiku|fable|mythos/i,
  } as Record<string, RegExp>,
};

export const matchesFeedFilter = (feedUrl: string, title = ""): boolean =>
  APP_CONFIG.feedTitleFilters[feedUrl]?.test(title) ?? true;
