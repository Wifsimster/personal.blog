import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-06-review',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "An Independent Review Must Be Able to Say No",
  description: "A review that approves everything is useless. So is one that refuses everything: ours was blocking work over near-impossible cases. How we moved the slider.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Our reviewer is an <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> that never saw the code being written. It can refuse, and it refused too much: in December, nearly one pull request in two was still not approved after three rounds. A defect must now meet three conditions to block, and another model checks the refusals.</p></div>
<hr>
<p>If the agent that wrote the code reviews it in the same conversation, it meets its own reasoning again. It concludes that all is well.</p>
<p>So on <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, the reviewer starts from a fresh session. It gets the request, the complete code, the repository rules and the <abbr title="Continuous Integration: the automatic checks that run on every code change.">CI</abbr> results. It knows nothing of what the author tried or gave up on.</p>
<h2>The one who judges does not publish</h2>
<p>The reviewer writes its findings to a file. It has no network access and cannot publish anything. A separate program checks the facts, computes the decision and publishes it.</p>
<p>An instruction hidden in the reviewed code can therefore fool the model. It does not hand it control of the merge.</p>
<p>A fresh context does not guarantee a different eye. Two sessions of the same model can miss the same thing.</p>
<h2>Too many refusals</h2>
<p>We had built a review that could say no. It no longer knew how to stop.</p>
<p>Over one week in December, we looked at a little over 300 reviewed pull requests. Nearly one in two was still not approved after three rounds. By the third, the defects were often real and almost harmless: a collision of a few milliseconds on a counter, an address nobody uses any more.</p>
<p>The worst part is what this does to people. Many of those pull requests ended up going through without approval.</p>
<blockquote><p>An alarm that rings for everything teaches everyone to ignore it.</p></blockquote>
<h2>The evening question</h2>
<p>Since 22 December, the reviewer has to ask: if we merged tonight, would we have to revert tomorrow morning? If a ticket is enough, the defect does not block.</p>
<svg viewBox="0 0 640 292" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A finding blocks only if the proposal caused it, if normal use reaches it and if the consequence is serious. A single no turns it into a ticket." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE BAR FOR REFUSAL</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Three yeses to block.</text>
<rect x="32" y="104" width="136" height="74" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="44" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Did this proposal</text>
<text x="44" y="156" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">cause it?</text>
<path d="M170 141 H180 M174 135 L180 141 L174 147" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M100 182 V222 M94 216 L100 222 L106 216" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="182" y="104" width="136" height="74" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="194" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Do you reach it</text>
<text x="194" y="156" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">in normal use?</text>
<path d="M320 141 H330 M324 135 L330 141 L324 147" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M250 182 V222 M244 216 L250 222 L256 216" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="332" y="104" width="136" height="74" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="344" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Is the impact</text>
<text x="344" y="156" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">serious?</text>
<path d="M470 141 H480 M474 135 L480 141 L474 147" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M400 182 V222 M394 216 L400 222 L406 216" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="484" y="104" width="124" height="74" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.6" stroke-width="1"></rect>
<text x="546" y="146" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700" text-anchor="middle">Refusal</text>
<rect x="32" y="226" width="436" height="44" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.3" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="250" y="253" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" text-anchor="middle" opacity="0.75">a single “no”: a ticket, and the proposal moves on</text>
</svg>
<svg viewBox="0 0 320 416" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A finding blocks only if the proposal caused it, if normal use reaches it and if the consequence is serious. A single no turns it into a ticket." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE BAR FOR REFUSAL</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Three yeses</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">to block.</text>
<rect x="16" y="120" width="180" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="28" y="143" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Did this proposal</text>
<text x="28" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">cause it?</text>
<path d="M200 147 H222 M216 141 L222 147 L216 153" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="230" y="152" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">no: ticket</text>
<path d="M106 177 V193 M100 187 L106 193 L112 187" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="196" width="180" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="28" y="219" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Do you reach it</text>
<text x="28" y="238" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">in normal use?</text>
<path d="M200 223 H222 M216 217 L222 223 L216 229" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="230" y="228" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">no: ticket</text>
<path d="M106 253 V269 M100 263 L106 269 L112 263" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="272" width="180" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="28" y="295" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Is the impact</text>
<text x="28" y="314" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">serious?</text>
<path d="M200 299 H222 M216 293 L222 299 L216 305" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="230" y="304" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">no: ticket</text>
<path d="M106 329 V345 M100 339 L106 345 L112 339" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="350" width="180" height="48" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.6" stroke-width="1"></rect>
<text x="106" y="379" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700" text-anchor="middle">Refusal</text>
</svg>
<p>Some cases keep their veto: an exploitable flaw, an error swallowed in silence, a gap between what is announced and what is done.</p>
<p>From the second round on, the reviewer starts by checking the fixes it asked for. It no longer reopens unchanged code, unless the defect is serious.</p>
<h2>A second opinion on refusals</h2>
<p>Before a refusal is published, it goes to another model from another vendor. If that model rejects the defect, it becomes a plain remark. If the two disagree, a human gets the question.</p>
<p>On high-risk changes, authors can no longer publish their own proof. It comes from the automated review or from someone else.</p>
<p>As I write, these settings are two days old. I do not know yet whether they let through defects the old version would have stopped. <a href="/posts/sdlc-chain-11-measure">Measurement</a> will have to tell.</p>
<h2>What still belongs to humans</h2>
<p>Setting the bar. Three conditions is a choice about responsibility, and no model will make it for us.</p>
<p>Settling it when two models contradict each other, too, or when the business rule does not exist.</p>
<hr>
<p><strong>The series, step 6 of 11.</strong> Previous: <a href="/posts/sdlc-chain-05-ci">CI Measures. The Agent Must Not Make Up the Results</a> · Next: <a href="/posts/sdlc-chain-07-retry">Retrying Is Not a Design Strategy</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "La revue indépendante doit pouvoir dire non",
  description: "Une revue qui approuve tout ne sert à rien. Une revue qui refuse tout non plus : la nôtre bloquait des propositions pour des cas presque impossibles. Comment nous avons réglé le curseur.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Notre relecteur est un <abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> qui n'a pas vu le code s'écrire. Il sait refuser, et il a trop refusé : en décembre, près d'une proposition sur deux n'était pas approuvée après trois tours. Un défaut doit maintenant remplir trois conditions pour bloquer, et un autre modèle vérifie les refus.</p></div>
<hr>
<p>Si l'agent qui a écrit le code se relit dans la même conversation, il retrouve son propre raisonnement. Il conclut que tout va bien.</p>
<p>Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, le relecteur part donc d'une session neuve. Il reçoit la demande, le code complet, les règles du dépôt et les résultats de la <abbr title="Continuous Integration, intégration continue : les contrôles automatiques lancés à chaque modification du code.">CI</abbr>. Il ignore ce que l'auteur a tenté ou abandonné.</p>
<h2>Celui qui juge ne publie pas</h2>
<p>Le relecteur écrit ses constats dans un fichier. Il n'a pas accès au réseau et ne peut rien publier. Un programme séparé vérifie les faits, calcule la décision et la publie.</p>
<p>Une consigne cachée dans le code relu peut donc tromper le modèle. Elle ne lui donne pas la main sur la fusion.</p>
<p>Ce contexte neuf ne garantit pas un regard différent. Deux sessions du même modèle peuvent rater la même chose.</p>
<h2>Trop de refus</h2>
<p>Nous avions bâti une revue capable de dire non. Elle ne savait plus s'arrêter.</p>
<p>Sur une semaine de décembre, nous avons regardé un peu plus de 300 propositions relues. Près d'une sur deux n'était toujours pas approuvée après trois tours. Au troisième, les défauts relevés étaient souvent réels et presque sans effet : une collision de quelques millisecondes sur un compteur, une adresse que plus personne n'utilise.</p>
<p>Le pire est ce que cela produit chez les humains. Beaucoup de propositions ont fini par passer sans approbation.</p>
<blockquote><p>Une alarme qui sonne pour tout apprend à tout le monde à l'ignorer.</p></blockquote>
<h2>La question du soir</h2>
<p>Depuis le 22 décembre, le relecteur doit se demander : si on fusionnait ce soir, faudrait-il annuler demain matin ? Si un ticket suffit, le défaut ne bloque pas.</p>
<svg viewBox="0 0 640 292" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un constat bloque seulement si la proposition en est la cause, si on y arrive en usage normal et si la conséquence est grave. Un seul non en fait un ticket." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LA BARRE DU REFUS</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Trois oui pour bloquer.</text>
<rect x="32" y="104" width="136" height="74" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="44" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Vient-il de la</text>
<text x="44" y="156" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">proposition ?</text>
<path d="M170 141 H180 M174 135 L180 141 L174 147" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M100 182 V222 M94 216 L100 222 L106 216" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="182" y="104" width="136" height="74" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="194" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">On y arrive en</text>
<text x="194" y="156" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">usage normal ?</text>
<path d="M320 141 H330 M324 135 L330 141 L324 147" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M250 182 V222 M244 216 L250 222 L256 216" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="332" y="104" width="136" height="74" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="344" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">La conséquence</text>
<text x="344" y="156" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">est grave ?</text>
<path d="M470 141 H480 M474 135 L480 141 L474 147" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M400 182 V222 M394 216 L400 222 L406 216" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="484" y="104" width="124" height="74" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.6" stroke-width="1"></rect>
<text x="546" y="146" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700" text-anchor="middle">Refus</text>
<rect x="32" y="226" width="436" height="44" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.3" stroke-width="1" stroke-dasharray="5 5"></rect>
<text x="250" y="253" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" text-anchor="middle" opacity="0.75">un seul « non » : un ticket, et la proposition avance</text>
</svg>
<svg viewBox="0 0 320 416" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un constat bloque seulement si la proposition en est la cause, si on y arrive en usage normal et si la conséquence est grave. Un seul non en fait un ticket." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LA BARRE DU REFUS</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Trois oui</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">pour bloquer.</text>
<rect x="16" y="120" width="180" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="28" y="143" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Vient-il de la</text>
<text x="28" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">proposition ?</text>
<path d="M200 147 H222 M216 141 L222 147 L216 153" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="230" y="152" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">non : ticket</text>
<path d="M106 177 V193 M100 187 L106 193 L112 187" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="196" width="180" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="28" y="219" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">On y arrive en</text>
<text x="28" y="238" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">usage normal ?</text>
<path d="M200 223 H222 M216 217 L222 223 L216 229" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="230" y="228" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">non : ticket</text>
<path d="M106 253 V269 M100 263 L106 269 L112 263" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="272" width="180" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="28" y="295" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">La conséquence</text>
<text x="28" y="314" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">est grave ?</text>
<path d="M200 299 H222 M216 293 L222 299 L216 305" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="230" y="304" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">non : ticket</text>
<path d="M106 329 V345 M100 339 L106 345 L112 339" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="350" width="180" height="48" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.6" stroke-width="1"></rect>
<text x="106" y="379" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700" text-anchor="middle">Refus</text>
</svg>
<p>Certains cas gardent leur veto : une faille exploitable, une erreur avalée en silence, un écart entre ce qui est annoncé et ce qui est fait.</p>
<p>Dès le deuxième tour, le relecteur vérifie d'abord les corrections demandées. Il ne rouvre plus le code inchangé, sauf pour un défaut grave.</p>
<h2>Un second avis sur les refus</h2>
<p>Avant d'être publié, un refus passe devant un autre modèle, d'un autre éditeur. S'il écarte le défaut, celui-ci devient une simple remarque. Si les deux ne sont pas d'accord, la question va à un humain.</p>
<p>Sur les changements à risque élevé, l'auteur ne peut plus publier sa propre preuve. Elle vient de la revue automatique ou d'une autre personne.</p>
<p>Au moment où j'écris, ces réglages ont deux jours. Je ne sais pas encore s'ils laissent passer des défauts que l'ancienne version arrêtait. <a href="/posts/sdlc-chain-11-measure">La mesure</a> devra le dire.</p>
<h2>Ce qui reste aux humains</h2>
<p>Placer la barre. Trois conditions, c'est un choix de responsabilité, et aucun modèle ne le fera pour nous.</p>
<p>Trancher aussi quand deux modèles se contredisent, ou quand la règle métier n'existe pas.</p>
<hr>
<p><strong>La série, étape 6 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-05-ci">La CI mesure. L'agent ne doit pas inventer ses résultats</a> · Suivant : <a href="/posts/sdlc-chain-07-retry">Relancer n'est pas une stratégie de conception</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
