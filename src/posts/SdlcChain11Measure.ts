import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-11-measure',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "Measure What Is Missing Too",
  description: "We now have a dashboard for the chain. What it teaches me best is where we cannot answer. Last part of the series.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Merging more does not prove we work better. Our dashboard tracks delays, blockages and overrides. Above all it has an answer few tools are willing to give: “I don't know”.</p></div>
<hr>
<p>A chain run by <abbr title="Agents: programs built on a language model that read, write and run commands to complete a task.">agents</abbr> produces a lot. That is easy to count, and it says almost nothing.</p>
<p>On <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, we have published an internal dashboard since 11 December. It shows where a pull request waits: checks, review, merge queue. It also shows the merges that went around the rules.</p>
<h2>Look at the waiting</h2>
<p>Writing code is no longer what holds us back. The time worth measuring is the time a pull request spends waiting for someone or something.</p>
<p>The dashboard gives the median, then the slow cases. The median describes an ordinary day. The slow cases show where the chain jams.</p>
<p>Measurements like these have changed rules. The size limit, the merge queue and the new review bar all come from an unflattering measurement.</p>
<h2>Accept not knowing</h2>
<p>Did a change cause an incident? Our data cannot always tell. It takes hindsight, complete data and a clear link between the failure and its cause.</p>
<svg viewBox="0 0 640 258" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Looking back at a change gives four possible answers: too early, unknown, no signal, signal. The first two do not mean zero incidents." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">A CHANGE, LOOKING BACK</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Four answers, two are “don’t know”.</text>
<rect x="32" y="104" width="135" height="106" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="44" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Too early</text>
<text x="44" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">less than 14 days</text>
<text x="44" y="181" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">of hindsight</text>
<rect x="179" y="104" width="135" height="106" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="191" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Unknown</text>
<text x="191" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">incomplete data</text>
<text x="191" y="181" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">or missing source</text>
<rect x="326" y="104" width="135" height="106" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="338" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">No signal</text>
<text x="338" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">complete data,</text>
<text x="338" y="181" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">nothing observed</text>
<rect x="473" y="104" width="135" height="106" rx="8" fill="currentColor" fill-opacity="0.22000000000000003" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="485" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Signal</text>
<text x="485" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">a revert or</text>
<text x="485" y="181" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">a fix was seen</text>
<text x="32" y="240" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">The two dashed boxes do not mean zero incidents.</text>
</svg>
<svg viewBox="0 0 320 448" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Looking back at a change gives four possible answers: too early, unknown, no signal, signal. The first two do not mean zero incidents." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LOOKING BACK</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Four answers,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">two unknowns.</text>
<rect x="16" y="120" width="288" height="62" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="30" y="145" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Too early</text>
<text x="30" y="167" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">less than 14 days of hindsight</text>
<rect x="16" y="192" width="288" height="62" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="30" y="217" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Unknown</text>
<text x="30" y="239" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">incomplete data or missing source</text>
<rect x="16" y="264" width="288" height="62" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="289" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">No signal</text>
<text x="30" y="311" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">complete data, nothing observed</text>
<rect x="16" y="336" width="288" height="62" rx="8" fill="currentColor" fill-opacity="0.22000000000000003" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="361" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Signal</text>
<text x="30" y="383" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">a revert or a fix was seen</text>
<text x="16" y="430" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Dashed: not “zero incidents”.</text>
</svg>
<p>A failure that follows a merge was not necessarily caused by it. Until the link is established, the tool writes “unknown”. It never shows a zero instead.</p>
<blockquote><p>A dashboard with no gaps makes me suspicious.</p></blockquote>
<h2>Test the tester</h2>
<p>The automated review decides what gets in. So it needs checking as well. Two exercises serve that purpose:</p>
<ul>
<li><strong>The monthly replay.</strong> We put old defects back into the code and see whether the checks catch them. The first scheduled run took place on 1 December.</li>
<li><strong>The review bench.</strong> Some twenty real defects, taken from our history and confirmed one by one. We submit them to the reviewer and count what it finds.</li>
</ul>
<p>That bench was confirmed only on 24 December. It will tell us whether the higher bar in <a href="/posts/sdlc-chain-06-review">review</a> lets serious defects through. I do not have the answer yet.</p>
<p>It has a known bias: it holds the defects we eventually found. The ones nobody saw are not in it.</p>
<h2>Maintain without getting carried away</h2>
<p>Agents regularly look for dead code and for duplicates that have drifted apart. They propose, a human decides. A closed proposal counts as a no, and the agent does not bring it back.</p>
<p>When it is not sure that code is dead, the agent plants a marker and waits. If the log cannot be read, it deletes nothing.</p>
<h2>What these numbers do not say</h2>
<p>They do not say who works well. We rank nobody. Nor do they say how much money the chain saves, and I will not make that up.</p>
<p>They say nothing about value. A feature shipped in an hour that nobody uses improves every curve.</p>
<h2>What still belongs to humans</h2>
<p>Choosing what to measure, and accepting that the number proves us wrong. The four-refusal cap seemed reasonable. The data showed that nobody used it as intended.</p>
<p>And going back to the start. What we learn here has to flow into <a href="/posts/sdlc-chain-01-need">the need</a>: a better criterion, a question asked sooner. Otherwise the chain gets faster and learns nothing.</p>
<hr>
<p><strong>The series, step 11 of 11.</strong> Previous: <a href="/posts/sdlc-chain-10-qualification">A Video Is Not an Acceptance Test</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Mesurer ce qui manque aussi",
  description: "Nous avons maintenant un tableau de bord de la chaîne. Ce qu'il m'apprend le mieux, ce sont les endroits où nous ne savons pas répondre. Dernier volet de la série.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Fusionner davantage ne prouve pas que l'on travaille mieux. Notre tableau de bord suit les délais, les blocages et les contournements. Il a surtout une réponse que peu d'outils acceptent de donner : « je ne sais pas ».</p></div>
<hr>
<p>Une chaîne tenue par des <abbr title="Agents : programmes bâtis sur un modèle de langage, qui lisent, écrivent et exécutent des commandes pour accomplir une tâche.">agents</abbr> produit beaucoup. C'est facile à compter, et cela ne dit presque rien.</p>
<p>Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, nous publions depuis le 11 décembre un tableau de bord interne. Il montre où une proposition attend : contrôles, revue, file de fusion. Il montre aussi les fusions passées en dehors des règles.</p>
<h2>Regarder l'attente</h2>
<p>Le temps d'écriture du code ne nous limite plus. Le temps utile à mesurer est celui que la proposition passe à attendre quelqu'un ou quelque chose.</p>
<p>Le tableau donne la médiane, puis les cas lents. La médiane décrit une journée ordinaire. Les cas lents montrent où la chaîne se coince.</p>
<p>De telles mesures ont changé des règles. La limite de taille, la file de fusion et la nouvelle barre de la revue viennent toutes d'une mesure défavorable.</p>
<h2>Accepter de ne pas savoir</h2>
<p>Un changement a-t-il causé un incident ? Nos données ne permettent pas toujours de le dire. Il faut du recul, une collecte complète et un lien clair entre la panne et sa cause.</p>
<svg viewBox="0 0 640 258" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le bilan d’un changement a quatre réponses possibles : trop tôt, inconnu, aucun signal, signal. Les deux premières ne valent pas zéro incident." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LE BILAN D’UN CHANGEMENT</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Quatre réponses, deux inconnues.</text>
<rect x="32" y="104" width="135" height="106" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="44" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Trop tôt</text>
<text x="44" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">moins de 14 jours</text>
<text x="44" y="181" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">de recul</text>
<rect x="179" y="104" width="135" height="106" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="191" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Inconnu</text>
<text x="191" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">données absentes</text>
<text x="191" y="181" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">ou partielles</text>
<rect x="326" y="104" width="135" height="106" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="338" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Aucun signal</text>
<text x="338" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">tout est collecté,</text>
<text x="338" y="181" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">rien d’observé</text>
<rect x="473" y="104" width="135" height="106" rx="8" fill="currentColor" fill-opacity="0.22000000000000003" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="485" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Signal</text>
<text x="485" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">annulation ou</text>
<text x="485" y="181" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">correctif relevé</text>
<text x="32" y="240" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Les deux cases en pointillé ne valent pas zéro incident.</text>
</svg>
<svg viewBox="0 0 320 448" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le bilan d’un changement a quatre réponses possibles : trop tôt, inconnu, aucun signal, signal. Les deux premières ne valent pas zéro incident." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LE BILAN</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Quatre réponses,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">deux inconnues.</text>
<rect x="16" y="120" width="288" height="62" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="30" y="145" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Trop tôt</text>
<text x="30" y="167" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">moins de 14 jours de recul</text>
<rect x="16" y="192" width="288" height="62" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="30" y="217" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Inconnu</text>
<text x="30" y="239" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">données absentes ou partielles</text>
<rect x="16" y="264" width="288" height="62" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="289" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Aucun signal</text>
<text x="30" y="311" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">tout est collecté, rien d’observé</text>
<rect x="16" y="336" width="288" height="62" rx="8" fill="currentColor" fill-opacity="0.22000000000000003" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="361" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="650">Signal</text>
<text x="30" y="383" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">annulation ou correctif relevé</text>
<text x="16" y="430" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">En pointillé : pas « zéro incident ».</text>
</svg>
<p>Une panne survenue après une fusion n'a pas forcément été causée par elle. Tant que le lien n'est pas établi, l'outil écrit « inconnu ». Il n'affiche jamais zéro à la place.</p>
<blockquote><p>Un tableau sans trou me rend méfiant.</p></blockquote>
<h2>Tester celui qui teste</h2>
<p>La revue automatique décide de ce qui entre. Il faut donc la vérifier, elle aussi. Deux exercices y servent :</p>
<ul>
<li><strong>Le rejeu mensuel.</strong> On remet d'anciens défauts dans le code et on regarde si les contrôles les voient. Le premier passage planifié a eu lieu le 1er décembre.</li>
<li><strong>Le banc d'essai de la revue.</strong> Une vingtaine de défauts réels, tirés de notre historique et confirmés un par un. On les soumet au relecteur, et on compte ce qu'il trouve.</li>
</ul>
<p>Ce banc vient d'être confirmé, le 24 décembre. Il dira si la barre plus haute de <a href="/posts/sdlc-chain-06-review">la revue</a> laisse passer des défauts graves. Je n'ai pas encore la réponse.</p>
<p>Il a un biais connu : il contient les défauts que nous avons fini par trouver. Ceux que personne n'a vus n'y sont pas.</p>
<h2>Entretenir sans s'emballer</h2>
<p>Des agents passent régulièrement chercher le code mort et les doublons qui ont divergé. Ils proposent, un humain décide. Une proposition fermée vaut refus, et l'agent ne la représente pas.</p>
<p>Quand il n'est pas sûr qu'un code soit mort, l'agent pose un témoin et attend. Si le journal n'est pas consultable, il ne supprime rien.</p>
<h2>Ce que ces chiffres ne disent pas</h2>
<p>Ils ne disent pas qui travaille bien. Nous ne classons personne. Ils ne disent pas non plus combien d'argent la chaîne fait gagner, et je me garderai de l'inventer.</p>
<p>Ils ne disent rien de la valeur. Une fonction livrée en une heure et dont personne ne se sert améliore toutes les courbes.</p>
<h2>Ce qui reste aux humains</h2>
<p>Choisir ce qu'on mesure, et accepter que le chiffre nous donne tort. Le plafond de quatre refus semblait raisonnable. Les données ont montré que personne ne s'en servait comme prévu.</p>
<p>Et recommencer au début. Ce que l'on apprend ici doit revenir dans <a href="/posts/sdlc-chain-01-need">le besoin</a> : un critère mieux écrit, une question posée plus tôt. Sinon, la chaîne va plus vite sans apprendre.</p>
<hr>
<p><strong>La série, étape 11 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-10-qualification">Une vidéo ne remplace pas une qualification</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
