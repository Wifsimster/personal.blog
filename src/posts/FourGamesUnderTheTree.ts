import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'four-games-under-the-tree',
  date: '2026-12-24',
  tags: ['AI', 'Software', 'Games'],
  draft: true
}

const englishContent: PostContent = {
  title: "Four Games Under the Tree",
  description: "New Claude models, half-rate usage, a fresh weekly counter. Here is what I built with that: Filou, Sacripants!, Hexaeon and Petit Peuple, in pictures.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> For the holidays, Claude comes with two new models, half-rate usage and a weekly reset. I spent it all on games: a fox who teaches reading, a village to turn upside down, an island to conquer. Plus a tiny people, slightly older, who have grown a lot since. All of them are free, and the code is public.</p></div>
<hr>
<p>Santa brought computing time this year.</p>
<h2>Three presents at once</h2>
<p>Right before Christmas, <abbr title="Anthropic: the American company that develops the Claude assistant">Anthropic</abbr> spoiled <abbr title="Claude: Anthropic's artificial intelligence assistant, which also writes code">Claude</abbr> subscribers.</p>
<ul>
<li><strong>Opus 5.6 and Sonnet 5.6</strong>, two new <abbr title="Model: the trained program that produces the assistant's answers. Opus is the more powerful of the two, Sonnet the cheaper one">models</abbr> at the same price as the last ones. <a href="https://www.anthropic.com/news/claude-opus-5-6" target="_blank" rel="noopener noreferrer">Anthropic says</a> Opus improves most on simulations, web interfaces and 3D models. Handy, when you want to make games.</li>
<li><strong>Half-rate usage</strong>, into the first days of January. The usage bar fills at half speed on most paid plans. There is nothing to switch on.</li>
<li><strong>A weekly reset</strong>, yours to trigger, once. It clears the weekly counter and the five-hour one. It expires <strong>on Christmas morning</strong>, French time.</li>
</ul>
<p>The reset button is in Settings, under Usage. It is only for plans that started before the offer. Exact times and the rest of the small print are on <a href="https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion" target="_blank" rel="noopener noreferrer">the official page</a>.</p>
<blockquote>Slow the meter down, and a silly idea starts to look sensible.</blockquote>
<h2>What I did with it</h2>
<p>Games! Three of them began as an empty <abbr title="Repository: the online space that holds a project's code and its history">repository</abbr>. Each had something to download in under a day.</p>
<svg viewBox="0 0 640 366" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Just before Christmas, over about two days, three games started from scratch each had a first downloadable version in under a day: Sacripants overnight, Hexaeon in about an hour." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.1em">CHRISTMAS WEEK</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Three games from scratch.</text>
<line x1="114.3" x2="114.3" y1="100" y2="116" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-linecap="round"></line>
<text x="119.3" y="112" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.6">day 2</text>
<line x1="443.4" x2="443.4" y1="100" y2="116" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-linecap="round"></line>
<text x="448.4" y="112" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.6">day 3</text>
<text x="44.6" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Filou<tspan font-weight="400" font-size="13" opacity="0.7">, in a day</tspan></text>
<rect x="44.6" y="145" width="286.8" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="114.3" x2="114.3" y1="145" y2="171" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="443.4" x2="443.4" y1="145" y2="171" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="251.2,150.0 253.2,155.3 258.8,155.5 254.4,159.0 255.9,164.5 251.2,161.4 246.5,164.5 248.0,159.0 243.6,155.5 249.2,155.3" fill="currentColor"></polygon>
<text x="68.6" y="198" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sacripants!<tspan font-weight="400" font-size="13" opacity="0.7">, overnight</tspan></text>
<rect x="68.6" y="207" width="378.9" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="114.3" x2="114.3" y1="207" y2="233" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="443.4" x2="443.4" y1="207" y2="233" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="190.1,212.0 192.1,217.3 197.7,217.5 193.3,221.0 194.8,226.5 190.1,223.4 185.4,226.5 186.9,221.0 182.5,217.5 188.1,217.3" fill="currentColor"></polygon>
<text x="282.7" y="260" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Hexaeon<tspan font-weight="400" font-size="13" opacity="0.7">, in an hour</tspan></text>
<rect x="282.7" y="269" width="302.0" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="114.3" x2="114.3" y1="269" y2="295" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="443.4" x2="443.4" y1="269" y2="295" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="296.7,274.0 298.7,279.3 304.3,279.5 299.9,283.0 301.4,288.5 296.7,285.4 292.0,288.5 293.5,283.0 289.1,279.5 294.7,279.3" fill="currentColor"></polygon>
<polygon points="40.0,334.0 42.0,339.3 47.6,339.5 43.2,343.0 44.7,348.5 40.0,345.4 35.3,348.5 36.8,343.0 32.4,339.5 38.0,339.3" fill="currentColor"></polygon>
<text x="56" y="347" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">first version to download</text>
</svg>
<svg viewBox="0 0 320 392" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Just before Christmas, over about two days, three games started from scratch each had a first downloadable version in under a day: Sacripants overnight, Hexaeon in about an hour." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.1em">CHRISTMAS WEEK</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Three games</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">from scratch.</text>
<line x1="57.1" x2="57.1" y1="126" y2="142" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-linecap="round"></line>
<text x="62.1" y="138" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.6">day 2</text>
<line x1="221.7" x2="221.7" y1="126" y2="142" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-linecap="round"></line>
<text x="226.7" y="138" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.6">day 3</text>
<text x="22.3" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Filou<tspan font-weight="400" font-size="13" opacity="0.7">, in a day</tspan></text>
<rect x="22.3" y="171" width="143.4" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="57.1" x2="57.1" y1="171" y2="197" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="221.7" x2="221.7" y1="171" y2="197" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="125.6,176.0 127.6,181.3 133.2,181.5 128.8,185.0 130.3,190.5 125.6,187.4 120.9,190.5 122.4,185.0 118.0,181.5 123.6,181.3" fill="currentColor"></polygon>
<text x="34.3" y="224" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sacripants!<tspan font-weight="400" font-size="13" opacity="0.7">, overnight</tspan></text>
<rect x="34.3" y="233" width="189.5" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="57.1" x2="57.1" y1="233" y2="259" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="221.7" x2="221.7" y1="233" y2="259" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="95.1,238.0 97.1,243.3 102.7,243.5 98.3,247.0 99.8,252.5 95.1,249.4 90.4,252.5 91.9,247.0 87.5,243.5 93.1,243.3" fill="currentColor"></polygon>
<text x="141.3" y="286" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Hexaeon<tspan font-weight="400" font-size="13" opacity="0.7">, in an hour</tspan></text>
<rect x="141.3" y="295" width="151.0" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="57.1" x2="57.1" y1="295" y2="321" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="221.7" x2="221.7" y1="295" y2="321" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="148.3,300.0 150.3,305.3 155.9,305.5 151.5,309.0 153.0,314.5 148.3,311.4 143.6,314.5 145.1,309.0 140.7,305.5 146.3,305.3" fill="currentColor"></polygon>
<polygon points="24.0,360.0 26.0,365.3 31.6,365.5 27.2,369.0 28.7,374.5 24.0,371.4 19.3,374.5 20.8,369.0 16.4,365.5 22.0,365.3" fill="currentColor"></polygon>
<text x="40" y="373" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">first version to download</text>
</svg>
<p>A first version is a sketch. Hexaeon's was little more than foundations. The rest came in small updates, right up to this morning.</p>
<h2>Filou, the fox who teaches reading</h2>
<p>The Chuts, little creatures of silence, have stolen every sound. The world has faded to a pencil drawing. Each time a child reads, some colour comes back.</p>
<figure class="game-shot"><img src="/visuals/four-games/filou-banniere.webp" alt="Filou the fox and a child in a scarf by a sound stone, in a half-coloured landscape" width="1280" height="640" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Filou, a friend and three Chuts, where pencil meets colour.</figcaption></figure>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/filou-couleur-still.webp"><img src="/visuals/four-games/filou-couleur.webp" alt="Colour spreads over a pencil-drawn landscape: a tree, the sea, then a lighthouse" width="800" height="500" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">One right answer, and the landscape fills in.</figcaption></figure>
<p>It follows the French first-grade year: five regions, 47 quests and 45 little books. No lives to lose, no timer, no negative score.</p>
<figure class="game-shot"><img src="/visuals/four-games/filou-epreuves.webp" alt="Six reading exercises: trace a letter, hunt a sound, read a made-up word, pick a picture, build a word, read a sentence" width="1280" height="533" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Six of the exercises, from tracing a letter to reading a sentence.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/filou" target="_blank" rel="noopener noreferrer">See Filou on GitHub</a></p>
<h2>Sacripants!, a notebook of mischief</h2>
<p>The title means "little rascals". The village is getting ready for its fair, and you have until nightfall to wreck the plan. Bring up to seven friends.</p>
<figure class="game-shot"><img src="/visuals/four-games/sacripants-neige.webp" alt="Round cartoon characters throw snowballs under falling snow, next to a snowman" width="1280" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Snowball fight at the pass. Just in season.</figcaption></figure>
<figure class="game-shot"><img src="/visuals/four-games/sacripants-fuite.webp" alt="A cook runs off with a pie, chased by villagers, a sheep and some hens" width="1280" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Stealing the pie goes in the notebook.</figcaption></figure>
<p>There are also twelve bikes, eight race cars, 38 things to fish up and a <abbr title="Minitel: a French terminal connected to the phone line, common in the 1980s and 1990s, before the web">Minitel</abbr>. Sitting on a bench doing nothing is allowed too.</p>
<figure class="game-shot"><img src="/visuals/four-games/sacripants-vol.webp" alt="A character glides over the village, holding on to a hen" width="1280" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Yes, hens are a means of transport.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/sacripants" target="_blank" rel="noopener noreferrer">See Sacripants! on GitHub</a></p>
<h2>Hexaeon, from flint to the stars</h2>
<p>One island, one tribe, six ages to get through. It is a <abbr title="Real-time strategy: everyone builds, gathers and fights at the same time, with no turns">real-time strategy</abbr> game for one to four players.</p>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/hexaeon-epoques-still.webp"><img src="/visuals/four-games/hexaeon-epoques.webp" alt="The same village goes through six ages, from thatched huts to ceramic domes" width="800" height="450" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">One village, from hut to dome.</figcaption></figure>
<figure class="game-shot"><img src="/visuals/four-games/hexaeon-village.webp" alt="A reed village in a marsh, between the sea and the willows" width="1280" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">A reed village in the marsh.</figcaption></figure>
<p>Every terrain has its own houses, and every island its own temper. Winter returns each year: fields go to sleep and homes burn wood.</p>
<figure class="game-shot"><img src="/visuals/four-games/hexaeon-hiver.webp" alt="A stone village under the snow, surrounded by white fir trees" width="800" height="500" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">A long winter in the mountains.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/hexaeon" target="_blank" rel="noopener noreferrer">See Hexaeon on GitHub</a></p>
<h2>Petit Peuple, the village with a mind</h2>
<p>This one bends the rules. It was born in mid-December, with a first release that same day. I went back to it this week, while the offer was running.</p>
<figure class="game-shot"><img src="/visuals/four-games/petit-peuple-couverture.webp" alt="A village of red roofs and autumn trees, its people lined up in the foreground" width="1280" height="640" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">"Petit Peuple" means "little people". Watch over them.</figcaption></figure>
<p>You look after villagers whose faces you come to know. A <abbr title="Large language model, or LLM: the kind of program behind Claude or ChatGPT, which reads and writes text">language model</abbr> does their thinking: they decide what to learn and what to invent. So you need an assistant on your machine to play.</p>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/petit-peuple-veillee-still.webp"><img src="/visuals/four-games/petit-peuple-veillee.webp" alt="Villagers listen and dance around the fire in the evening" width="800" height="400" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">At dusk, everyone gathers by the fire.</figcaption></figure>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/petit-peuple-marche-still.webp"><img src="/visuals/four-games/petit-peuple-marche.webp" alt="Five villagers walk through the snow and leave footprints" width="800" height="304" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Everyone walks their own way, and the snow remembers.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/petit-peuple" target="_blank" rel="noopener noreferrer">See Petit Peuple on GitHub</a></p>
<h2>Before you unwrap them</h2>
<p>All four install on Windows. Only Hexaeon speaks English; the others are in French for now. None is <abbr title="Code signing: a paid certificate that lets Windows recognise a program's publisher">signed</abbr>, so Windows asks you to confirm the first launch. They are young, and you will probably meet a bug or two.</p>
<p>AI writes the code fast. It has no idea whether a game is fun. That still takes someone on a sofa with a controller.</p>
<p><strong>Happy holidays, and enjoy your AI!</strong></p>`
}

const frenchContent: PostContent = {
  title: "Quatre jeux sous le sapin",
  description: "De nouveaux modèles Claude, un compteur qui ralentit, une semaine remise à neuf. Voici ce qui est sorti de mon atelier : Filou, Sacripants !, Hexaeon et Petit Peuple, en images.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Pour les fêtes, Claude arrive avec deux nouveaux modèles, un usage décompté à moitié et une remise à zéro de la semaine. J'en ai profité pour fabriquer des jeux : un renard qui aide à lire, un village à chahuter, une île à conquérir. Et un petit peuple, un peu plus ancien, qui a bien grandi. Ils sont tous gratuits, et leur code est public.</p></div>
<hr>
<p>Cette année, le père Noël a livré des heures de calcul.</p>
<h2>Trois cadeaux d'un coup</h2>
<p>Juste avant Noël, <abbr title="Anthropic : l'entreprise américaine qui développe l'assistant Claude">Anthropic</abbr> a gâté les abonnés de <abbr title="Claude : l'assistant d'intelligence artificielle d'Anthropic, qui sait aussi écrire du code">Claude</abbr>.</p>
<ul>
<li><strong>Opus 5.6 et Sonnet 5.6</strong>, deux nouveaux <abbr title="Modèle : le programme entraîné qui produit les réponses de l'assistant. Opus est le plus puissant des deux, Sonnet le plus économique">modèles</abbr>, au même tarif que les précédents. <a href="https://www.anthropic.com/news/claude-opus-5-6" target="_blank" rel="noopener noreferrer">Selon Anthropic</a>, Opus progresse surtout en simulations, en interfaces web et en modèles 3D. Pour fabriquer des jeux, ça tombe bien.</li>
<li><strong>L'usage compté à moitié</strong>, jusqu'aux premiers jours de janvier. La jauge se remplit deux fois moins vite sur la plupart des abonnements payants. Il n'y a rien à activer.</li>
<li><strong>La remise à zéro de la semaine</strong>, à déclencher soi-même, une seule fois. Elle vide le compteur hebdomadaire et celui des cinq heures. Elle expire <strong>au matin de Noël</strong>, heure française.</li>
</ul>
<p>Le bouton de remise à zéro se trouve dans Paramètres, puis Utilisation. Il est réservé aux abonnements commencés avant l'offre. Les horaires précis et les autres conditions sont dans <a href="https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion" target="_blank" rel="noopener noreferrer">la page officielle</a>.</p>
<blockquote>Quand le compteur ralentit, les idées un peu folles deviennent raisonnables.</blockquote>
<h2>Ce que j'en ai fait</h2>
<p>Des jeux ! Trois sont partis d'un <abbr title="Dépôt : l'espace en ligne où sont rangés le code d'un projet et son historique">dépôt</abbr> vide. Chacun avait une première version à télécharger en moins d'une journée.</p>
<svg viewBox="0 0 640 366" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Juste avant Noël, en deux jours environ, trois jeux partis de zéro ont chacun eu une première version à télécharger en moins d’une journée : Sacripants en une nuit, Hexaeon en une heure environ." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.1em">LA SEMAINE DE NOËL</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Trois jeux partis de zéro.</text>
<line x1="114.3" x2="114.3" y1="100" y2="116" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-linecap="round"></line>
<text x="119.3" y="112" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.6">jour 2</text>
<line x1="443.4" x2="443.4" y1="100" y2="116" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-linecap="round"></line>
<text x="448.4" y="112" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.6">jour 3</text>
<text x="44.6" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Filou<tspan font-weight="400" font-size="13" opacity="0.7">, en une journée</tspan></text>
<rect x="44.6" y="145" width="286.8" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="114.3" x2="114.3" y1="145" y2="171" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="443.4" x2="443.4" y1="145" y2="171" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="251.2,150.0 253.2,155.3 258.8,155.5 254.4,159.0 255.9,164.5 251.2,161.4 246.5,164.5 248.0,159.0 243.6,155.5 249.2,155.3" fill="currentColor"></polygon>
<text x="68.6" y="198" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sacripants !<tspan font-weight="400" font-size="13" opacity="0.7">, en une nuit</tspan></text>
<rect x="68.6" y="207" width="378.9" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="114.3" x2="114.3" y1="207" y2="233" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="443.4" x2="443.4" y1="207" y2="233" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="190.1,212.0 192.1,217.3 197.7,217.5 193.3,221.0 194.8,226.5 190.1,223.4 185.4,226.5 186.9,221.0 182.5,217.5 188.1,217.3" fill="currentColor"></polygon>
<text x="282.7" y="260" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Hexaeon<tspan font-weight="400" font-size="13" opacity="0.7">, en une heure</tspan></text>
<rect x="282.7" y="269" width="302.0" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="114.3" x2="114.3" y1="269" y2="295" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="443.4" x2="443.4" y1="269" y2="295" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="296.7,274.0 298.7,279.3 304.3,279.5 299.9,283.0 301.4,288.5 296.7,285.4 292.0,288.5 293.5,283.0 289.1,279.5 294.7,279.3" fill="currentColor"></polygon>
<polygon points="40.0,334.0 42.0,339.3 47.6,339.5 43.2,343.0 44.7,348.5 40.0,345.4 35.3,348.5 36.8,343.0 32.4,339.5 38.0,339.3" fill="currentColor"></polygon>
<text x="56" y="347" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">première version à télécharger</text>
</svg>
<svg viewBox="0 0 320 392" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Juste avant Noël, en deux jours environ, trois jeux partis de zéro ont chacun eu une première version à télécharger en moins d’une journée : Sacripants en une nuit, Hexaeon en une heure environ." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.1em">LA SEMAINE DE NOËL</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Trois jeux partis</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">de zéro.</text>
<line x1="57.1" x2="57.1" y1="126" y2="142" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-linecap="round"></line>
<text x="62.1" y="138" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.6">jour 2</text>
<line x1="221.7" x2="221.7" y1="126" y2="142" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-linecap="round"></line>
<text x="226.7" y="138" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.6">jour 3</text>
<text x="22.3" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Filou<tspan font-weight="400" font-size="13" opacity="0.7">, en une journée</tspan></text>
<rect x="22.3" y="171" width="143.4" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="57.1" x2="57.1" y1="171" y2="197" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="221.7" x2="221.7" y1="171" y2="197" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="125.6,176.0 127.6,181.3 133.2,181.5 128.8,185.0 130.3,190.5 125.6,187.4 120.9,190.5 122.4,185.0 118.0,181.5 123.6,181.3" fill="currentColor"></polygon>
<text x="34.3" y="224" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sacripants !<tspan font-weight="400" font-size="13" opacity="0.7">, en une nuit</tspan></text>
<rect x="34.3" y="233" width="189.5" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="57.1" x2="57.1" y1="233" y2="259" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="221.7" x2="221.7" y1="233" y2="259" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="95.1,238.0 97.1,243.3 102.7,243.5 98.3,247.0 99.8,252.5 95.1,249.4 90.4,252.5 91.9,247.0 87.5,243.5 93.1,243.3" fill="currentColor"></polygon>
<text x="141.3" y="286" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Hexaeon<tspan font-weight="400" font-size="13" opacity="0.7">, en une heure</tspan></text>
<rect x="141.3" y="295" width="151.0" height="26" rx="8" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="57.1" x2="57.1" y1="295" y2="321" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<line x1="221.7" x2="221.7" y1="295" y2="321" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 4"></line>
<polygon points="148.3,300.0 150.3,305.3 155.9,305.5 151.5,309.0 153.0,314.5 148.3,311.4 143.6,314.5 145.1,309.0 140.7,305.5 146.3,305.3" fill="currentColor"></polygon>
<polygon points="24.0,360.0 26.0,365.3 31.6,365.5 27.2,369.0 28.7,374.5 24.0,371.4 19.3,374.5 20.8,369.0 16.4,365.5 22.0,365.3" fill="currentColor"></polygon>
<text x="40" y="373" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">première version à télécharger</text>
</svg>
<p>Une première version reste une ébauche. Celle de Hexaeon n'était qu'un socle. La suite est arrivée par petites mises à jour, jusqu'à ce matin.</p>
<h2>Filou, le renard qui aide à lire</h2>
<p>Les Chuts ont volé les sons, et le monde n'est plus qu'un dessin au crayon. Quand l'enfant lit, la couleur revient.</p>
<figure class="game-shot"><img src="/visuals/four-games/filou-banniere.webp" alt="Filou le renard et un enfant en écharpe devant une pierre de son, dans un décor à moitié colorié" width="1280" height="640" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Filou, son ami et trois Chuts, à la frontière du crayon et de la couleur.</figcaption></figure>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/filou-couleur-still.webp"><img src="/visuals/four-games/filou-couleur.webp" alt="La couleur se répand sur un paysage dessiné au crayon : un arbre, la mer, puis un phare" width="800" height="500" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Une bonne réponse, et le paysage se colorie.</figcaption></figure>
<p>Le jeu suit une année de <abbr title="CP : cours préparatoire, la première année d'école élémentaire en France, vers 6 ans">CP</abbr> : cinq régions, 47 quêtes et 45 petits livres. Il n'y a ni vies, ni chronomètre, ni score négatif.</p>
<figure class="game-shot"><img src="/visuals/four-games/filou-epreuves.webp" alt="Six épreuves de lecture : tracer une lettre, chasser un son, lire un mot inventé, choisir une image, former un mot, lire une phrase" width="1280" height="533" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Tracer, écouter, déchiffrer, écrire : six des épreuves.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/filou" target="_blank" rel="noopener noreferrer">Découvrir Filou sur GitHub</a></p>
<h2>Sacripants !, le carnet de bêtises</h2>
<p>Le village prépare sa fête. Vous avez jusqu'à la nuit pour tout chambouler, seul ou jusqu'à huit.</p>
<figure class="game-shot"><img src="/visuals/four-games/sacripants-neige.webp" alt="Des personnages rondouillards se lancent des boules de neige sous les flocons, près d'un bonhomme de neige" width="1280" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Bataille de boules de neige au col. De saison.</figcaption></figure>
<figure class="game-shot"><img src="/visuals/four-games/sacripants-fuite.webp" alt="Une cuisinière en fuite avec une tarte, poursuivie par les villageois, un mouton et des poules" width="1280" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Chiper la tarte est une bêtise qui compte.</figcaption></figure>
<p>On y trouve aussi douze vélos, huit bolides, 38 prises à la pêche et un <abbr title="Minitel : terminal français relié au téléphone, très répandu dans les années 80 et 90, avant le web">Minitel</abbr>. On peut même s'asseoir sur un banc et ne rien faire.</p>
<figure class="game-shot"><img src="/visuals/four-games/sacripants-vol.webp" alt="Un personnage plane au-dessus du village, accroché à une poule" width="1280" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Oui, on peut voler avec une poule.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/sacripants" target="_blank" rel="noopener noreferrer">Découvrir Sacripants ! sur GitHub</a></p>
<h2>Hexaeon, du silex aux étoiles</h2>
<p>Une île, une tribu et six époques à traverser. C'est un jeu de <abbr title="Stratégie en temps réel : chacun bâtit, récolte et se bat en même temps, sans attendre son tour">stratégie en temps réel</abbr>, seul ou jusqu'à quatre.</p>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/hexaeon-epoques-still.webp"><img src="/visuals/four-games/hexaeon-epoques.webp" alt="Le même village traverse six époques, des huttes de chaume aux dômes de céramique" width="800" height="450" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Le même village, de la hutte au dôme.</figcaption></figure>
<figure class="game-shot"><img src="/visuals/four-games/hexaeon-village.webp" alt="Un village de roseaux dans un marais, entre la mer et les saules" width="1280" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Un village de roseaux dans le marais.</figcaption></figure>
<p>Chaque terrain a ses maisons, et chaque île a son caractère. L'hiver revient tous les ans : les champs dorment et les maisons brûlent du bois.</p>
<figure class="game-shot"><img src="/visuals/four-games/hexaeon-hiver.webp" alt="Un village de pierre sous la neige, entouré de sapins blancs" width="800" height="500" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Un long hiver à la montagne.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/hexaeon" target="_blank" rel="noopener noreferrer">Découvrir Hexaeon sur GitHub</a></p>
<h2>Petit Peuple, le village qui pense</h2>
<p>Celui-ci triche un peu. Il est né mi-décembre, avec une première version publiée le jour même. Je l'ai repris cette semaine, pendant l'offre.</p>
<figure class="game-shot"><img src="/visuals/four-games/petit-peuple-couverture.webp" alt="Un village aux toits rouges et aux arbres d'automne, ses habitants alignés au premier plan" width="1280" height="640" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Veille sur eux, regarde-les vivre.</figcaption></figure>
<p>On veille sur des villageois dont on connaît chaque visage. Un <abbr title="Grand modèle de langage, ou LLM : le type de programme derrière Claude ou ChatGPT, qui lit et écrit du texte">modèle de langage</abbr> leur prête son esprit : ils choisissent quoi apprendre et quoi inventer. Il faut donc un assistant sur sa machine pour jouer.</p>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/petit-peuple-veillee-still.webp"><img src="/visuals/four-games/petit-peuple-veillee.webp" alt="Les villageois écoutent et dansent autour du feu, le soir" width="800" height="400" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Le soir, tout le monde se retrouve autour du feu.</figcaption></figure>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/petit-peuple-marche-still.webp"><img src="/visuals/four-games/petit-peuple-marche.webp" alt="Cinq habitants marchent dans la neige et y laissent leurs traces" width="800" height="304" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Chacun a sa démarche, et la neige garde les traces.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/petit-peuple" target="_blank" rel="noopener noreferrer">Découvrir Petit Peuple sur GitHub</a></p>
<h2>Avant de déballer</h2>
<p>Les quatre s'installent sous Windows. Ils ne sont pas <abbr title="Signature : certificat payant qui permet à Windows de reconnaître l'éditeur d'un programme">signés</abbr>, donc Windows demande une confirmation au premier lancement. Ils sont jeunes, et vous croiserez sûrement un bug ou deux.</p>
<p>L'IA écrit le code très vite. Elle ne sait pas si un jeu est amusant. Pour ça, il faut encore quelqu'un sur le canapé, une manette à la main.</p>
<p><strong>Bonnes fêtes, et profitez bien de l'IA !</strong></p>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
