---
name: editorial-pass
description: Corrective pass on a blog post before it ships, or when the author asks for "passe anti-slop", "corrige les tournures", "attention aux anglicismes", or "mets des abbr". Covers AI-slop removal, French anglicisms, awkward phrasing, abbr definitions and a fact check against the sources, in both locales.
---

# Editorial pass

CLAUDE.md §2 is the doctrine (voice, concision, short sentences, no verbatim
repetition). This file is the checklist the author applies when he reviews a
draft, as he did on `handoverism` (2026-12-20). Run it on **both** locales
every time, even when he only names one, and run it before he has to ask.

Work on the post as it is on `master`: the author often rewrites a draft
between two passes. Fetch and re-read before editing; never rebase his
rewrite onto an older version.

## 1. AI slop: delete or rewrite

| Pattern | Example caught | Fix |
|---|---|---|
| Sentence that narrates the article | « Je précise ma position, pour qu'on ne me range pas dans le mauvais camp. » · "a point that matters for what follows" · "Let me be clear about where I stand." | Delete; start on the claim. |
| Hollow transition | « C'est justement le problème. » · « Ce qui m'inquiète le plus est ailleurs. » | Say the next fact directly: « Aucune ne déclenche d'alarme. » · « Mon inquiétude principale concerne les nouveaux. » |
| "Pas X : Y" / "Not X: Y" contrast | « Pas réécrire, pas tout relire. Savoir dire pourquoi. » · "Not what you meant to delegate: what actually was." | One plain sentence: « Ce qui a été délégué dans les faits, pas ce que vous aviez prévu. » |
| "It's not X. It's the opposite." | « Rien de tout cela n'est un argument pour… C'est même l'inverse. » | Drop the pivot sentence. |
| Punchline closer | « C'est la passation rampante, version tableur. » | Delete. The paragraph already landed. |
| Mixed metaphor | a slope (« pente ») that has steps (« marches ») you climb | Keep one image: « on descend la pente en trois temps ». |
| Purple abstraction | « la signature est déjà partie avec lui » · « Il ne peut pas les porter » | Literal: « plus personne ne peut vraiment le signer » · « Il ne peut pas en répondre ». |
| Same phrase in description and blockquote | "one comfort at a time" twice in EN | Rephrase one of them (CLAUDE.md §2 repetition rule). |
| Em dash as a connector | in a meta description | Full stop. |

Also flag any sentence that sounds like a LinkedIn post: emojis, "👉", numbered
emoji lists, "Et vous, où placez-vous la limite ? 👇".

## 2. French: anglicisms and phrasing

Replace, unless the English word is the subject of the article (then define it
once, e.g. « Le mot vient de l'anglais *handover*, la passation. »):

- handover → passation · creeping handover → passation rampante
- régulé (regulated) → réglementé
- commodité (convenience) → facilité
- diffs → modifications · sprint → itération
- « passe la chaîne » → « passe les contrôles automatiques »
- « prenez la direction » (direction of the effect) → « retenez le sens de l'effet »
- « en droit » used for "in theory" → « en théorie »
- elision before an English h: « le handoverisme », not « l'handoverisme »

Keep: `TL;DR` (house format), product and paper titles, tags.

Avoid English-shaped conditionals: « Qu'un seul échoue, et c'est déjà une remise » (calque of "Fail one, and…") → « Il suffit d'en rater un pour qu'elle devienne une remise. »

Then reread every sentence aloud in your head. Fix calques and stiff
constructions: « Méthode inconnue, essai que je n'ai pas pu lire » → « La
méthode est inconnue, et je n'ai pas pu lire son essai. »

## 3. Definitions: `<abbr>` everywhere it helps

Per locale, at first occurrence: every acronym, every researcher or author
name, every outlet, **and every term a non-specialist would stop on**. On
`handoverism` the author wanted, among others: handoverisme, sûreté de l'IA,
alignée, superintelligence, agents, réglementé, revue de code, fusionner,
code redondant, décisions d'architecture (ADR), surface exposée, système
d'information hospitalier, secrets d'entrée, suppression destructive, décision
opposable, capacité de reprise. When in doubt, add it. The title says what the
thing *is* in one plain sentence, not a dictionary gloss.

## 4. Facts: against the primary source

- Every attribution checked against the text actually read, not a summary or a
  secondary blog. On `handoverism`, the secondary blog credited the coinage to
  Scott Alexander, who does not claim it; the draft also placed "everyday
  delegation" on Alexander's ladder when it is Goldstein and Salib's example.
- A source that could not be read is said so in the Sources list, and any number
  from it carries "method unknown" or is cut.
- Never invent an anecdote, a colleague or a date for the author. Personal facts
  come from him: he discovered "handoverism" in a podcast the morning he asked
  for the post, so the opening says exactly that.

## 5. Ship

- `node .claude/hooks/check-post.mjs <file>` and `npm run typecheck`.
- If a diagram's text changed, screenshot it again (CLAUDE.md §2).
- Commit `edit(<slug>): …`, PR not draft, squash-merge (CLAUDE.md §5).
- Report back in French: what was removed, two or three before/after examples,
  any fact fixed, and anything you deliberately left (with the reason).
