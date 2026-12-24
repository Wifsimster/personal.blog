import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-01-need',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "A Vague Need Costs More Than the Code",
  description: "An agent fills the gaps in a request without telling you. On our chain, a request that still holds an open question no longer goes into development. First of eleven parts.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> An <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> does not wait for the need to be clear. It picks for you and moves on. On <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, the brief of a sensitive request is therefore reviewed before the first line of code. If a question is still open, it goes back to a human.</p></div>
<hr>
<p>Ask an agent for “a patient search”. It will ship one. Exact or fuzzy? Over which records? With whose access rights? Nobody said, so it chose.</p>
<p>A developer would have asked you by the coffee machine. The agent turns every silence into an assumption. It does so quickly, and the result looks finished.</p>
<h2>The series in one picture</h2>
<p>This series walks through the chain that produces Solstice*, a hospital product. One step per article: what runs, what changed, what is still fragile. The background is in <a href="/posts/software-factory">the software factory post</a>.</p>
<svg viewBox="0 0 640 332" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The chain has eleven steps, from need to measurement. A human decides when framing, on stuck rework, at delivery, at acceptance and on measurement. In between, agents and programs are enough." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE CHAIN IN ELEVEN STEPS</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Humans hold both ends.</text>
<rect x="32" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="44" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Frame</text>
<circle cx="46" cy="156" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="57" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">need</text>
<circle cx="46" cy="196" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="57" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">mandate</text>
<rect x="149" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="161" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Build</text>
<circle cx="163" cy="156" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="174" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">code</text>
<circle cx="163" cy="196" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="174" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">proposal</text>
<rect x="266" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="278" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Check</text>
<circle cx="280" cy="156" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="291" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">checks</text>
<circle cx="280" cy="196" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="291" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">review</text>
<circle cx="280" cy="236" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="291" y="241" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">rework</text>
<rect x="383" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="395" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Ship</text>
<circle cx="397" cy="156" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="408" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">merge</text>
<circle cx="397" cy="196" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="408" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">delivery</text>
<circle cx="397" cy="236" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="408" y="241" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">acceptance</text>
<rect x="500" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="512" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Learn</text>
<circle cx="514" cy="156" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="525" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">measure</text>
<circle cx="38" cy="306" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="52" y="311" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">a human decides</text>
<circle cx="230" cy="306" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="244" y="311" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">agents and programs are enough</text>
</svg>
<svg viewBox="0 0 320 732" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The chain has eleven steps, from need to measurement. A human decides when framing, on stuck rework, at delivery, at acceptance and on measurement. In between, agents and programs are enough." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">ELEVEN STEPS</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Humans hold</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">both ends.</text>
<rect x="16" y="120" width="288" height="96" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="146" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Frame</text>
<circle cx="150" cy="142" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="147" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">need</text>
<circle cx="150" cy="170" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="175" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">mandate</text>
<rect x="16" y="224" width="288" height="96" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="250" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Build</text>
<circle cx="150" cy="246" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">code</text>
<circle cx="150" cy="274" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="279" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">proposal</text>
<rect x="16" y="328" width="288" height="124" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="354" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Check</text>
<circle cx="150" cy="350" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="355" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">checks</text>
<circle cx="150" cy="378" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="383" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">review</text>
<circle cx="150" cy="406" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="411" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">rework</text>
<rect x="16" y="460" width="288" height="124" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="486" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Ship</text>
<circle cx="150" cy="482" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="487" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">merge</text>
<circle cx="150" cy="510" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="515" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">delivery</text>
<circle cx="150" cy="538" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="543" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">acceptance</text>
<rect x="16" y="592" width="288" height="68" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="618" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Learn</text>
<circle cx="150" cy="614" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="619" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">measure</text>
<circle cx="22" cy="686" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="36" y="691" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">a human decides</text>
<circle cx="22" cy="710" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="36" y="715" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">agents and programs are enough</text>
</svg>
<h2>What framing has to produce</h2>
<p>The input can be messy: a bug report, meeting notes, one sentence said in passing. The output must let someone else notice a failure.</p>
<p>“Improve the experience” allows nothing. “Typed text stays visible while loading” allows a test.</p>
<table><thead><tr><th>What comes in</th><th>What must go out</th></tr></thead><tbody><tr><td>A complaint about a screen</td><td>A scenario anyone can replay</td></tr><tr><td>A meeting</td><td>Decisions on one side, open questions on the other</td></tr><tr><td>An idea</td><td>An observable result, and what we will not do</td></tr></tbody></table>
<h2>The brief gets reviewed too</h2>
<p>Since mid-December, a complex or risky request follows a written rule. An agent that took no part in writing the brief reviews it. A small program then checks three things:</p>
<ul>
<li><strong>Acceptance criteria</strong> are concrete and testable.</li>
<li><strong>Open questions</strong> number exactly zero.</li>
<li><strong>Risks</strong> are declared with a yes or a no: data, new dependency, security, conflict with an <abbr title="Architecture Decision Record (ADR): a short note that records a technical choice and its reasons.">architecture decision</abbr>.</li>
</ul>
<p>After two rounds without agreement, the brief goes up to a human. Framing that goes in circles points to a need nobody has understood yet. A third rewording will not fix that.</p>
<blockquote><p>An open question costs one sentence before the code, and several review rounds after it.</p></blockquote>
<p>The check has a limit: someone has to launch it. The automated chain verifies that the tool works. It does not verify that every brief went through it.</p>
<h2>A question worth answering</h2>
<p>When the agent stops, it always fills in the same form. Here is an invented example:</p>
<pre><code>Rule: open question in the brief
Question: should searching "Lefevre" find "Lefèvre"?
Recommendation: yes, ignore accents
If yes: add the criterion and start development
If no: exact search, written into the non-goals</code></pre>
<p>The answer comes quickly, because the recommendation and the consequences are already there. “Could you clarify the need?” hands all the work back to the reader.</p>
<h2>What still belongs to humans</h2>
<p>Deciding what is worth building. Settling a business rule nobody wrote down. Saying no.</p>
<p>The agent can spot a contradiction between two rules. It may not edit one of them so that its request goes through.</p>
<hr>
<p><strong>The series, step 1 of 11.</strong> Next: <a href="/posts/sdlc-chain-02-mandate">An Agent Needs a Mandate, Not a Vacant Lot</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Le besoin flou coûte plus cher que le code",
  description: "Un agent comble les silences d'une demande sans prévenir. Sur notre chaîne, une demande qui contient encore une question ouverte ne part plus en développement. Premier volet d'une série de onze.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Un <abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> n'attend pas que le besoin soit clair. Il choisit à votre place et continue. Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, la fiche d'une demande sensible passe donc une relecture avant la première ligne de code. S'il reste une question ouverte, elle revient à un humain.</p></div>
<hr>
<p>Demandez à un agent « une recherche de patients ». Il va la livrer. Exacte ou approchée ? Sur quel périmètre ? Avec quels droits ? Personne ne l'a dit, alors il a choisi.</p>
<p>Un développeur aurait posé la question à la machine à café. L'agent transforme chaque silence en hypothèse. Il le fait vite, et le résultat a l'air fini.</p>
<h2>La série, en une image</h2>
<p>Cette série décrit la chaîne qui produit Solstice*, un logiciel hospitalier. Une étape par article, avec ce qui tourne, ce qui a changé et ce qui reste fragile. Le contexte est dans <a href="/posts/software-factory">le billet sur la software factory</a>.</p>
<svg viewBox="0 0 640 332" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La chaîne compte onze étapes, du besoin à la mesure. Un humain décide au cadrage, sur les reprises bloquées, à la livraison, à la qualification et à la mesure. Entre les deux, des agents et des programmes suffisent." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LA CHAÎNE EN ONZE ÉTAPES</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">L’humain tient les deux bouts.</text>
<rect x="32" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="44" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Cadrer</text>
<circle cx="46" cy="156" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="57" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">besoin</text>
<circle cx="46" cy="196" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="57" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">mandat</text>
<rect x="149" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="161" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Produire</text>
<circle cx="163" cy="156" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="174" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">code</text>
<circle cx="163" cy="196" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="174" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">proposition</text>
<rect x="266" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="278" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Vérifier</text>
<circle cx="280" cy="156" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="291" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">contrôles</text>
<circle cx="280" cy="196" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="291" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">revue</text>
<circle cx="280" cy="236" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="291" y="241" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">reprise</text>
<rect x="383" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="395" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Livrer</text>
<circle cx="397" cy="156" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="408" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">fusion</text>
<circle cx="397" cy="196" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="408" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">livraison</text>
<circle cx="397" cy="236" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="408" y="241" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">qualification</text>
<rect x="500" y="100" width="112" height="176" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="512" y="126" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Apprendre</text>
<circle cx="514" cy="156" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="525" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">mesure</text>
<circle cx="38" cy="306" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="52" y="311" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">un humain décide</text>
<circle cx="230" cy="306" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="244" y="311" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">des agents et des programmes suffisent</text>
</svg>
<svg viewBox="0 0 320 732" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La chaîne compte onze étapes, du besoin à la mesure. Un humain décide au cadrage, sur les reprises bloquées, à la livraison, à la qualification et à la mesure. Entre les deux, des agents et des programmes suffisent." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">ONZE ÉTAPES</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">L’humain tient</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">les deux bouts.</text>
<rect x="16" y="120" width="288" height="96" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="146" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Cadrer</text>
<circle cx="150" cy="142" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="147" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">besoin</text>
<circle cx="150" cy="170" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="175" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">mandat</text>
<rect x="16" y="224" width="288" height="96" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="250" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Produire</text>
<circle cx="150" cy="246" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">code</text>
<circle cx="150" cy="274" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="279" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">proposition</text>
<rect x="16" y="328" width="288" height="124" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="354" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Vérifier</text>
<circle cx="150" cy="350" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="355" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">contrôles</text>
<circle cx="150" cy="378" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="383" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">revue</text>
<circle cx="150" cy="406" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="411" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">reprise</text>
<rect x="16" y="460" width="288" height="124" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="486" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Livrer</text>
<circle cx="150" cy="482" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="487" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">fusion</text>
<circle cx="150" cy="510" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="515" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">livraison</text>
<circle cx="150" cy="538" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="543" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">qualification</text>
<rect x="16" y="592" width="288" height="68" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="618" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Apprendre</text>
<circle cx="150" cy="614" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="166" y="619" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">mesure</text>
<circle cx="22" cy="686" r="6" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="36" y="691" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">un humain décide</text>
<circle cx="22" cy="710" r="6" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="36" y="715" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">agents et programmes suffisent</text>
</svg>
<h2>Ce qui doit sortir du cadrage</h2>
<p>L'entrée peut être brouillonne : un signalement, un compte rendu, une phrase dans une réunion. La sortie doit permettre à quelqu'un d'autre de constater un échec.</p>
<p>« Améliorer l'expérience » ne permet rien. « Le texte saisi reste visible pendant le chargement » permet un test.</p>
<table><thead><tr><th>Ce qui arrive</th><th>Ce qui doit repartir</th></tr></thead><tbody><tr><td>Une plainte sur un écran</td><td>Un scénario que l'on peut rejouer</td></tr><tr><td>Une réunion</td><td>Les décisions d'un côté, les questions ouvertes de l'autre</td></tr><tr><td>Une idée</td><td>Un résultat observable, et ce qu'on ne fera pas</td></tr></tbody></table>
<h2>La fiche passe une relecture, elle aussi</h2>
<p>Depuis la mi-décembre, une demande complexe ou risquée suit une règle écrite. Un agent qui n'a pas participé à la rédaction relit la fiche. Un petit programme contrôle ensuite trois points :</p>
<ul>
<li><strong>Les critères d'acceptation</strong> sont concrets et testables.</li>
<li><strong>Les questions ouvertes</strong> sont au nombre de zéro.</li>
<li><strong>Les risques</strong> sont déclarés par oui ou par non : données, nouvelle dépendance, sécurité, conflit avec une <abbr title="Architecture Decision Record (ADR) : note courte qui consigne un choix technique et ses raisons.">décision d'architecture</abbr>.</li>
</ul>
<p>Après deux allers-retours sans accord, la fiche remonte à un humain. Un cadrage qui tourne en rond signale un besoin mal compris. Une troisième reformulation n'y changera rien.</p>
<blockquote><p>Une question ouverte coûte une phrase avant le code, et plusieurs tours de revue après.</p></blockquote>
<p>Ce contrôle a une limite : il se lance à la main. La chaîne automatique vérifie que l'outil fonctionne. Elle ne vérifie pas que chaque fiche y est passée.</p>
<h2>Une question bien posée</h2>
<p>Quand l'agent s'arrête, il remplit toujours le même formulaire. Voici un exemple inventé :</p>
<pre><code>Règle : question ouverte dans la fiche
Question : la recherche doit-elle trouver « Lefevre » pour « Lefèvre » ?
Recommandation : oui, sans tenir compte des accents
Si oui : ajouter le critère et lancer le développement
Si non : recherche exacte, à écrire dans les exclusions</code></pre>
<p>La réponse vient vite, parce que la recommandation et les conséquences sont déjà là. « Peux-tu préciser le besoin ? » renvoie tout le travail à celui qui lit.</p>
<h2>Ce qui reste aux humains</h2>
<p>Décider ce qui vaut la peine d'être construit. Trancher une règle métier que personne n'a écrite. Dire non.</p>
<p>L'agent sait trouver une contradiction entre deux règles. Il n'a pas le droit de modifier l'une des deux pour que sa demande passe.</p>
<hr>
<p><strong>La série, étape 1 sur 11.</strong> Suivant : <a href="/posts/sdlc-chain-02-mandate">L'agent a besoin d'un mandat, pas d'un terrain vague</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
