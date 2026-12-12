---
register: journal
---

## 2026-11-22

Initialisation de la mémoire agent locale pour Newsy (`memory-setup`), à l'occasion de l'ajout de deux nouveaux flux de releases GitHub à surveiller (PowerToys, Uptime Kuma) en complément de pyRevit déjà en place. Le `CLAUDE.md` du projet a été créé (contexte, stack, architecture, conventions clés), et les registres `decisions/`, `learnings/`, `blockers/` ont été amorcés avec des entrées réelles issues de l'historique du projet : l'isolation des flux RSS par try/catch individuel (suite à l'incident où un flux cassé bloquait tous les envois), le choix de persister abonnés/articles sur JSON plutôt qu'en base, et le pattern d'ajout d'un flux de releases GitHub via son URL `releases.atom`.

**Entrées clés :**

- [BDR-001](decisions/BDR-001.md) — Isolation des flux RSS par try/catch individuel
- [ZBLK-001](archive/blockers/ZBLK-001.md) — Un flux RSS cassé bloquait silencieusement tous les envois

## 2026-12-12

Ajout du changelog officiel de Claude (`claude.com/changelog/rss.xml`) dans Newsy pour suivre les nouveautés de Claude desktop et Claude Code. Le flux GitHub `claude-code/releases.atom` a été ajouté puis retiré : il ne parle que du CLI, alors que Baptiste passe par Claude desktop. Le RSS de claude.com ignore les filtres produit (seule la page HTML filtre), d'où un filtre par regex sur le titre, mesuré à 32/33 sur les entrées Desktop et Code. Correction en cours de route : le flux claude.com n'est pas « léger » (jusqu'à 19 entrées par jour), contrairement à ce qui avait été dit.

En testant tous les flux depuis le Pi, découverte que Hexabim échouait à chaque passage depuis des semaines : l'ancienne URL renvoie du HTML. Nouvelle URL Joomla `?format=feed&type=rss`. Le digest quotidien passe ensuite en 7j/7, de 7h à 19h ; aucune actu n'était perdue le week-end, elle partait juste le lundi. Quatre déploiements sur le Pi (git pull, pnpm build, pm2 restart newsy), tous vérifiés.

Côté outillage Claude : création du skill global `/claude-news` (rapport expliqué des nouveautés Claude, propose `/doctor prompt-audit` en fin). Découverte de `/doctor prompt-audit` via l'article « Unhobbling agent harnesses » ; lancé dans une session annexe, il a relevé 9 constats sur la config globale (lint/build imposé partout, référence morte dans RTK.md, `effortLevel: normal` invalide), non appliqués à ce stade.

**Entrées clés :**

- [BDR-261212_2157-4](decisions/BDR-261212_2157-4.md) — Flux Claude filtré par regex sur le titre
- [LRN-261212_2157-1](learnings/LRN-261212_2157-1.md) — Isoler un flux par try/catch masque sa panne durable
