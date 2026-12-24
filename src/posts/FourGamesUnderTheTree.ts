import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'four-games-under-the-tree',
  date: '2026-12-24',
  tags: ['AI', 'Software', 'Games']
}

const englishContent: PostContent = {
  title: "Four Games Under the Tree",
  description: "New Claude models, half-rate usage, a fresh weekly counter. Here is what I built with that: Filou, Sacripants!, Hexaeon and Petit Peuple, in pictures.",
  html: `<figure class="game-shot"><img src="/visuals/four-games/quatre-jeux.webp" alt="The worlds of Filou, Petit Peuple, Sacripants and Hexaeon blended into one picture, under falling snow" width="1280" height="668" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Four worlds, one snowfall.</figcaption></figure>
<div class="post-tldr"><p><strong>TL;DR</strong> For the holidays, Claude comes with two new models, half-rate usage and a weekly reset. I put it to use on four games: a fox who teaches reading, a village to turn upside down, an island to conquer and a tiny people to care for. All of them are free, and the code is public.</p></div>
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
<p>Four brand new games, made for Christmas! Each began as an empty <abbr title="Repository: the online space that holds a project's code and its history">repository</abbr> and had something to download in under a day.</p>
<svg viewBox="0 0 640 394" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="At public prices, the four games would have cost about 1,800 dollars: 130 for Filou, 480 for Petit Peuple, 490 for Hexaeon and 730 for Sacripants, the most expensive." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.1em">PRODUCTION COST</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">About $1,800 for four games.</text>
<text x="32" y="112" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Filou</text>
<text x="608" y="112" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">$130</text>
<rect x="32" y="121" width="576" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="32" y="121" width="102.6" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="120.6,126.0 122.6,131.3 128.2,131.5 123.8,135.0 125.3,140.5 120.6,137.4 115.9,140.5 117.4,135.0 113.0,131.5 118.6,131.3" fill="currentColor"></polygon>
<text x="32" y="174" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Petit Peuple</text>
<text x="608" y="174" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">$480</text>
<rect x="32" y="183" width="576" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="32" y="183" width="378.7" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="396.7,188.0 398.7,193.3 404.3,193.5 399.9,197.0 401.4,202.5 396.7,199.4 392.0,202.5 393.5,197.0 389.1,193.5 394.7,193.3" fill="currentColor"></polygon>
<text x="32" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Hexaeon</text>
<text x="608" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">$490</text>
<rect x="32" y="245" width="576" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="32" y="245" width="386.6" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="404.6,250.0 406.6,255.3 412.2,255.5 407.8,259.0 409.3,264.5 404.6,261.4 399.9,264.5 401.4,259.0 397.0,255.5 402.6,255.3" fill="currentColor"></polygon>
<text x="32" y="298" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sacripants!</text>
<text x="608" y="298" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">$730</text>
<rect x="32" y="307" width="576" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="32" y="307" width="576.0" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="594.0,312.0 596.0,317.3 601.6,317.5 597.2,321.0 598.7,326.5 594.0,323.4 589.3,326.5 590.8,321.0 586.4,317.5 592.0,317.3" fill="currentColor"></polygon>
<text x="32" y="378" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">Estimate at public API prices.</text>
</svg>
<svg viewBox="0 0 320 422" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="At public prices, the four games would have cost about 1,800 dollars: 130 for Filou, 480 for Petit Peuple, 490 for Hexaeon and 730 for Sacripants, the most expensive." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.1em">PRODUCTION COST</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">About $1,800</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">for four games.</text>
<text x="16" y="140" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Filou</text>
<text x="304" y="140" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">$130</text>
<rect x="16" y="149" width="288" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="16" y="149" width="51.3" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="53.3,154.0 55.3,159.3 60.9,159.5 56.5,163.0 58.0,168.5 53.3,165.4 48.6,168.5 50.1,163.0 45.7,159.5 51.3,159.3" fill="currentColor"></polygon>
<text x="16" y="202" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Petit Peuple</text>
<text x="304" y="202" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">$480</text>
<rect x="16" y="211" width="288" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="16" y="211" width="189.4" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="191.4,216.0 193.4,221.3 199.0,221.5 194.6,225.0 196.1,230.5 191.4,227.4 186.7,230.5 188.2,225.0 183.8,221.5 189.4,221.3" fill="currentColor"></polygon>
<text x="16" y="264" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Hexaeon</text>
<text x="304" y="264" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">$490</text>
<rect x="16" y="273" width="288" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="16" y="273" width="193.3" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="195.3,278.0 197.3,283.3 202.9,283.5 198.5,287.0 200.0,292.5 195.3,289.4 190.6,292.5 192.1,287.0 187.7,283.5 193.3,283.3" fill="currentColor"></polygon>
<text x="16" y="326" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sacripants!</text>
<text x="304" y="326" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">$730</text>
<rect x="16" y="335" width="288" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="16" y="335" width="288.0" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="290.0,340.0 292.0,345.3 297.6,345.5 293.2,349.0 294.7,354.5 290.0,351.4 285.3,354.5 286.8,349.0 282.4,345.5 288.0,345.3" fill="currentColor"></polygon>
<text x="16" y="406" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">Estimate at public API prices.</text>
</svg>
<p>I counted the <abbr title="Token: a small piece of text, the unit an AI reads, writes and bills">tokens</abbr> each game used, then applied public <abbr title="API: direct access to a service for programs, billed here by usage">API</abbr> prices. The count probably runs about 5% low. Opus 5.6 did most of the work. I'm on a subscription, so this bill never came. My own hours are not in it.</p>
<p>A first version is a sketch. Hexaeon's was little more than foundations. The rest came in small updates.</p>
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
<p>A fire, a clearing and two small beings who know nothing yet. Give them a nudge.</p>
<figure class="game-shot"><img src="/visuals/four-games/petit-peuple-couverture.webp" alt="A village of red roofs and autumn trees, its people lined up in the foreground" width="1280" height="640" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">"Petit Peuple" means "little people". Watch over them.</figcaption></figure>
<p>You look after villagers whose faces you come to know. A <abbr title="Large language model, or LLM: the kind of program behind Claude or ChatGPT, which reads and writes text">language model</abbr> does their thinking: they decide what to learn and what to invent. So you need an assistant on your machine to play.</p>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/petit-peuple-veillee-still.webp"><img src="/visuals/four-games/petit-peuple-veillee.webp" alt="Villagers listen and dance around the fire in the evening" width="800" height="400" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">At dusk, everyone gathers by the fire.</figcaption></figure>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/petit-peuple-marche-still.webp"><img src="/visuals/four-games/petit-peuple-marche.webp" alt="Five villagers walk through the snow and leave footprints" width="800" height="304" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Everyone walks their own way, and the snow remembers.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/petit-peuple" target="_blank" rel="noopener noreferrer">See Petit Peuple on GitHub</a></p>
<h2>Before you unwrap them</h2>
<p>All four install on Windows. Only Hexaeon speaks English; the others are in French for now. They are young, and you will probably meet a bug or two.</p>
<p>AI writes the code fast. It has no idea whether a game is fun. That still takes someone on a sofa with a controller.</p>
<p><strong>Happy holidays, and enjoy your AI!</strong></p>
<p>Have fun with whichever assistant you like best. I can't wait to see what 2027 brings!</p>`
}

const frenchContent: PostContent = {
  title: "Quatre jeux sous le sapin",
  description: "De nouveaux modèles Claude, un compteur qui ralentit, une semaine remise à neuf. Voici ce qui est sorti de mon atelier : Filou, Sacripants !, Hexaeon et Petit Peuple, en images.",
  html: `<figure class="game-shot"><img src="/visuals/four-games/quatre-jeux.webp" alt="Les mondes de Filou, Petit Peuple, Sacripants et Hexaeon fondus en une seule image, sous la neige" width="1280" height="668" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Quatre mondes, une seule neige.</figcaption></figure>
<div class="post-tldr"><p><strong>TL;DR</strong> Pour les fêtes, Claude arrive avec deux nouveaux modèles, un usage décompté à moitié et une remise à zéro de la semaine. J'en ai profité pour fabriquer quatre jeux : un renard qui aide à lire, un village à chahuter, une île à conquérir et un petit peuple à choyer. Ils sont tous gratuits, et leur code est public.</p></div>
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
<p>Quatre jeux tout neufs, faits pour Noël ! Ils sont partis d'un <abbr title="Dépôt : l'espace en ligne où sont rangés le code d'un projet et son historique">dépôt</abbr> vide. Chacun avait une première version à télécharger en moins d'une journée.</p>
<svg viewBox="0 0 640 394" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les quatre jeux auraient coûté environ 1 800 dollars au tarif public : 130 pour Filou, 480 pour Petit Peuple, 490 pour Hexaeon et 730 pour Sacripants, le plus cher." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.1em">COÛT DE PRODUCTION</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Environ 1 800 $ pour quatre jeux.</text>
<text x="32" y="112" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Filou</text>
<text x="608" y="112" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">130 $</text>
<rect x="32" y="121" width="576" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="32" y="121" width="102.6" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="120.6,126.0 122.6,131.3 128.2,131.5 123.8,135.0 125.3,140.5 120.6,137.4 115.9,140.5 117.4,135.0 113.0,131.5 118.6,131.3" fill="currentColor"></polygon>
<text x="32" y="174" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Petit Peuple</text>
<text x="608" y="174" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">480 $</text>
<rect x="32" y="183" width="576" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="32" y="183" width="378.7" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="396.7,188.0 398.7,193.3 404.3,193.5 399.9,197.0 401.4,202.5 396.7,199.4 392.0,202.5 393.5,197.0 389.1,193.5 394.7,193.3" fill="currentColor"></polygon>
<text x="32" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Hexaeon</text>
<text x="608" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">490 $</text>
<rect x="32" y="245" width="576" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="32" y="245" width="386.6" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="404.6,250.0 406.6,255.3 412.2,255.5 407.8,259.0 409.3,264.5 404.6,261.4 399.9,264.5 401.4,259.0 397.0,255.5 402.6,255.3" fill="currentColor"></polygon>
<text x="32" y="298" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sacripants !</text>
<text x="608" y="298" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">730 $</text>
<rect x="32" y="307" width="576" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="32" y="307" width="576.0" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="594.0,312.0 596.0,317.3 601.6,317.5 597.2,321.0 598.7,326.5 594.0,323.4 589.3,326.5 590.8,321.0 586.4,317.5 592.0,317.3" fill="currentColor"></polygon>
<text x="32" y="378" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">Estimation au tarif public de l'API.</text>
</svg>
<svg viewBox="0 0 320 422" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les quatre jeux auraient coûté environ 1 800 dollars au tarif public : 130 pour Filou, 480 pour Petit Peuple, 490 pour Hexaeon et 730 pour Sacripants, le plus cher." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.1em">COÛT DE PRODUCTION</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Environ 1 800 $</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">pour quatre jeux.</text>
<text x="16" y="140" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Filou</text>
<text x="304" y="140" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">130 $</text>
<rect x="16" y="149" width="288" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="16" y="149" width="51.3" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="53.3,154.0 55.3,159.3 60.9,159.5 56.5,163.0 58.0,168.5 53.3,165.4 48.6,168.5 50.1,163.0 45.7,159.5 51.3,159.3" fill="currentColor"></polygon>
<text x="16" y="202" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Petit Peuple</text>
<text x="304" y="202" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">480 $</text>
<rect x="16" y="211" width="288" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="16" y="211" width="189.4" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="191.4,216.0 193.4,221.3 199.0,221.5 194.6,225.0 196.1,230.5 191.4,227.4 186.7,230.5 188.2,225.0 183.8,221.5 189.4,221.3" fill="currentColor"></polygon>
<text x="16" y="264" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Hexaeon</text>
<text x="304" y="264" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">490 $</text>
<rect x="16" y="273" width="288" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="16" y="273" width="193.3" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="195.3,278.0 197.3,283.3 202.9,283.5 198.5,287.0 200.0,292.5 195.3,289.4 190.6,292.5 192.1,287.0 187.7,283.5 193.3,283.3" fill="currentColor"></polygon>
<text x="16" y="326" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sacripants !</text>
<text x="304" y="326" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="end">730 $</text>
<rect x="16" y="335" width="288" height="26" rx="8" fill="currentColor" fill-opacity="0.05"></rect>
<rect x="16" y="335" width="288.0" height="26" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<polygon points="290.0,340.0 292.0,345.3 297.6,345.5 293.2,349.0 294.7,354.5 290.0,351.4 285.3,354.5 286.8,349.0 282.4,345.5 288.0,345.3" fill="currentColor"></polygon>
<text x="16" y="406" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">Estimation au tarif public de l'API.</text>
</svg>
<p>J'ai compté les <abbr title="Jeton : petit morceau de texte, l'unité que l'IA lit, écrit et facture">jetons</abbr> consommés par chaque jeu, puis appliqué le tarif public de l'<abbr title="API : l'accès direct à un service pour les programmes, facturé ici à la consommation">API</abbr>. Le vrai total dépasse sans doute ce compte d'environ 5 %. L'essentiel vient d'Opus 5.6. Grâce à l'abonnement, je n'ai pas reçu cette facture. Mes heures, elles, ne sont pas comptées.</p>
<p>Une première version reste une ébauche. Celle de Hexaeon n'était qu'un socle. La suite est arrivée par petites mises à jour.</p>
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
<p>Un feu, une clairière et deux petits êtres qui ne savent encore rien. À vous de leur donner un coup de pouce.</p>
<figure class="game-shot"><img src="/visuals/four-games/petit-peuple-couverture.webp" alt="Un village aux toits rouges et aux arbres d'automne, ses habitants alignés au premier plan" width="1280" height="640" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Veille sur eux, regarde-les vivre.</figcaption></figure>
<p>On veille sur des villageois dont on connaît chaque visage. Un <abbr title="Grand modèle de langage, ou LLM : le type de programme derrière Claude ou ChatGPT, qui lit et écrit du texte">modèle de langage</abbr> leur prête son esprit : ils choisissent quoi apprendre et quoi inventer. Il faut donc un assistant sur sa machine pour jouer.</p>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/petit-peuple-veillee-still.webp"><img src="/visuals/four-games/petit-peuple-veillee.webp" alt="Les villageois écoutent et dansent autour du feu, le soir" width="800" height="400" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Le soir, tout le monde se retrouve autour du feu.</figcaption></figure>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/four-games/petit-peuple-marche-still.webp"><img src="/visuals/four-games/petit-peuple-marche.webp" alt="Cinq habitants marchent dans la neige et y laissent leurs traces" width="800" height="304" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Chacun a sa démarche, et la neige garde les traces.</figcaption></figure>
<p><a href="https://github.com/Wifsimster/petit-peuple" target="_blank" rel="noopener noreferrer">Découvrir Petit Peuple sur GitHub</a></p>
<h2>Avant de déballer</h2>
<p>Les quatre s'installent sous Windows. Ils sont jeunes, et vous croiserez sûrement un bug ou deux.</p>
<p>L'IA écrit le code très vite. Elle ne sait pas si un jeu est amusant. Pour ça, il faut encore quelqu'un sur le canapé, une manette à la main.</p>
<p><strong>Bonnes fêtes, et profitez bien de l'IA !</strong></p>
<p>Amusez-vous bien avec votre IA préférée, et vivement les évolutions de 2027 !</p>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
