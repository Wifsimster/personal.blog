import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-07-retry',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "Retrying Is Not a Design Strategy",
  description: "Our agents now pick up a refused, red or conflicting pull request on their own. The first cap we set never did its job. Here is why, and what replaced it.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> A refused pull request now goes back to its author's <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> by itself. So we needed to know when to stop. Our first cap blocked the merge after four refusals, and nobody ever lifted it the intended way. The new one counts only confirmed refusals, then asks a human a question with three answers.</p></div>
<hr>
<p>An agent fixes a defect. Review finds the same one a file further on. The agent fixes it. Review finds it somewhere else.</p>
<p>Every round looks productive. Yet the design has not changed, and the design is what keeps producing the defect.</p>
<h2>Fix the family</h2>
<p>The instruction to agents on <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr> is simple: a finding points at a family. Before fixing the quoted line, look for every other line with the same problem.</p>
<p>The cause matters as well. A defect that comes from the main branch gets its own repair. A missing permission has to be requested. In both cases, touching up the pull request only makes it bigger.</p>
<h2>Agents now wake up</h2>
<p>Until late November, an agent stopped once its code was published. If review refused overnight, the pull request waited for someone to reopen the session.</p>
<p>Since 2 December, a program makes a pass roughly every ten minutes. It wakes the author's agent in three cases: review refused, checks are red, or a conflict appeared. The agent fixes, the program verifies the result and publishes it.</p>
<p>There are limits: one attempt per problem, three a day per pull request. The program also stays away if someone has just been working on it.</p>
<h2>The cap nobody lifted</h2>
<p>In November <a href="/posts/software-factory">I explained</a> that four refusals blocked the merge until a developer decided. On paper, it was the ideal human stop.</p>
<p>In a month, about twenty pull requests hit that cap. Not one left it the intended way. People found another path.</p>
<p>The block told them to “rethink the approach” without saying what to decide. It also counted unjustified refusals. We removed it on 1 December.</p>
<blockquote><p>A stop that everyone walks around is a design flaw, even when the flawed design is the rule itself.</p></blockquote>
<h2>One question, three answers</h2>
<p>The new cap counts only refusals that a second model has confirmed. At the sixth, the machine stops and lays out the points to settle.</p>
<svg viewBox="0 0 640 312" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="After six confirmed refusals, the machine stops and a human picks: merge with a signed reason, relaunch, or split into smaller batches." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE CAP</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Six refusals, then a decision.</text>
<circle cx="48" cy="196" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="90" cy="196" r="12" fill="currentColor" fill-opacity="0.23" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="132" cy="196" r="12" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="174" cy="196" r="12" fill="currentColor" fill-opacity="0.49" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="216" cy="196" r="12" fill="currentColor" fill-opacity="0.62" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="258" cy="196" r="12" fill="currentColor" fill-opacity="0.75" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="32" y="152" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">six confirmed refusals</text>
<path d="M284 196 H322 M316 190 L322 196 L316 202" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="330" y="166" width="86" height="60" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="373" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">Human</text>
<path d="M418 196 C434 196 428 128 442 128" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="446" y="100" width="162" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="458" y="124" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Merge</text>
<text x="458" y="143" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">with a signed reason</text>
<path d="M418 196 C434 196 428 196 442 196" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="446" y="168" width="162" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="458" y="192" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Relaunch</text>
<text x="458" y="211" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">the counter restarts</text>
<path d="M418 196 C434 196 428 264 442 264" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="446" y="236" width="162" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="458" y="260" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Split</text>
<text x="458" y="279" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">smaller batches</text>
</svg>
<svg viewBox="0 0 320 476" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="After six confirmed refusals, the machine stops and a human picks: merge with a signed reason, relaunch, or split into smaller batches." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE CAP</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Six refusals,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">then a decision.</text>
<circle cx="30" cy="146" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="72" cy="146" r="12" fill="currentColor" fill-opacity="0.23" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="114" cy="146" r="12" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="156" cy="146" r="12" fill="currentColor" fill-opacity="0.49" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="198" cy="146" r="12" fill="currentColor" fill-opacity="0.62" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="240" cy="146" r="12" fill="currentColor" fill-opacity="0.75" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<rect x="16" y="268" width="288" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="292" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Merge</text>
<text x="30" y="311" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">with a signed reason</text>
<rect x="16" y="334" width="288" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="358" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Relaunch</text>
<text x="30" y="377" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">the counter restarts</text>
<rect x="16" y="400" width="288" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="424" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Split</text>
<text x="30" y="443" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">smaller batches</text>
<text x="16" y="184" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">six confirmed refusals</text>
<path d="M160 190 V210 M154 204 L160 210 L166 204" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="100" y="216" width="120" height="36" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="160" y="239" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">Human</text>
</svg>
<p>These answers are reserved for humans. An agent may not give them, even if its developer asks it to. It explains the situation in plain words, gives its opinion and waits.</p>
<p>We had also tried a fourth way: at the cap, a fresh agent cut the scope down itself. We chose to give that decision back to a person. Cutting scope means giving up something somebody asked for.</p>
<h2>What still belongs to humans</h2>
<p>Saying “merge it anyway” and putting a name to it. Saying “split it” when the work looked nearly done.</p>
<p>And picking the number. We went from four to six while changing what gets counted. It will probably change again.</p>
<hr>
<p><strong>The series, step 7 of 11.</strong> Previous: <a href="/posts/sdlc-chain-06-review">An Independent Review Must Be Able to Say No</a> · Next: <a href="/posts/sdlc-chain-08-merge">Merging Without Mistaking Waiting for Giving Up</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Relancer n'est pas une stratégie de conception",
  description: "Nos agents reprennent seuls une proposition refusée, rouge ou en conflit. Le premier plafond que nous avions posé n'a jamais servi. Voici pourquoi, et par quoi nous l'avons remplacé.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Une proposition refusée repart désormais toute seule vers l'<abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> de son auteur. Il fallait donc savoir s'arrêter. Notre premier plafond bloquait la fusion après quatre refus, et personne ne l'a jamais levé comme prévu. Le nouveau compte seulement les refus confirmés, puis pose à un humain une question à trois réponses.</p></div>
<hr>
<p>Un agent corrige un défaut. La revue trouve le même, un fichier plus loin. L'agent corrige. La revue le retrouve ailleurs.</p>
<p>Chaque tour a l'air productif. Pourtant, la conception n'a pas changé, et c'est elle qui fabrique le défaut.</p>
<h2>Corriger la famille</h2>
<p>La consigne donnée aux agents sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr> est simple : un constat désigne une famille. Avant de corriger la ligne citée, il faut chercher toutes les autres qui ont le même problème.</p>
<p>La cause compte aussi. Un défaut venu de la branche principale se répare à part. Un droit manquant se demande. Dans les deux cas, retoucher la proposition ne fait que la grossir.</p>
<h2>Les agents se réveillent maintenant</h2>
<p>Jusqu'à fin novembre, un agent s'arrêtait après avoir publié son code. Si la revue refusait pendant la nuit, la proposition attendait que quelqu'un rouvre la session.</p>
<p>Depuis le 2 décembre, un programme passe toutes les dix minutes environ. Il relance l'agent de l'auteur dans trois cas : la revue a refusé, les contrôles sont rouges, ou un conflit est apparu. L'agent corrige, le programme vérifie le résultat et le publie.</p>
<p>Il y a des limites : une tentative par problème, trois par jour et par proposition. Le programme n'intervient pas non plus si quelqu'un vient d'y travailler.</p>
<h2>Le plafond que personne ne levait</h2>
<p>En novembre, <a href="/posts/software-factory">j'expliquais</a> que quatre refus bloquaient la fusion jusqu'à la décision d'un développeur. Sur le papier, c'était l'arrêt humain idéal.</p>
<p>En un mois, une vingtaine de propositions ont atteint ce plafond. Aucune n'en est sortie par la voie prévue. Les gens ont trouvé un autre chemin.</p>
<p>Le blocage demandait de « revoir l'approche » sans dire quoi décider. Il comptait aussi des refus injustifiés. Nous l'avons retiré le 1er décembre.</p>
<blockquote><p>Un arrêt que tout le monde contourne est un défaut de conception, y compris quand c'est la règle qui est mal conçue.</p></blockquote>
<h2>Une question, trois réponses</h2>
<p>Le nouveau plafond compte seulement les refus qu'un second modèle a confirmés. Au sixième, la machine s'arrête et présente les points à trancher.</p>
<svg viewBox="0 0 640 312" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Après six refus confirmés, la machine s’arrête et un humain choisit : fusionner avec une raison signée, relancer, ou redécouper en lots plus petits." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LE PLAFOND</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Après six refus, une décision.</text>
<circle cx="48" cy="196" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="90" cy="196" r="12" fill="currentColor" fill-opacity="0.23" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="132" cy="196" r="12" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="174" cy="196" r="12" fill="currentColor" fill-opacity="0.49" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="216" cy="196" r="12" fill="currentColor" fill-opacity="0.62" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="258" cy="196" r="12" fill="currentColor" fill-opacity="0.75" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="32" y="152" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">six refus confirmés</text>
<path d="M284 196 H322 M316 190 L322 196 L316 202" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="330" y="166" width="86" height="60" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="373" y="201" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">Humain</text>
<path d="M418 196 C434 196 428 128 442 128" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="446" y="100" width="162" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="458" y="124" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Fusionner</text>
<text x="458" y="143" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">avec un motif signé</text>
<path d="M418 196 C434 196 428 196 442 196" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="446" y="168" width="162" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="458" y="192" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Relancer</text>
<text x="458" y="211" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">compteur à zéro</text>
<path d="M418 196 C434 196 428 264 442 264" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="446" y="236" width="162" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="458" y="260" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Redécouper</text>
<text x="458" y="279" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">des lots plus petits</text>
</svg>
<svg viewBox="0 0 320 476" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Après six refus confirmés, la machine s’arrête et un humain choisit : fusionner avec une raison signée, relancer, ou redécouper en lots plus petits." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LE PLAFOND</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Après six refus,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">une décision.</text>
<circle cx="30" cy="146" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="72" cy="146" r="12" fill="currentColor" fill-opacity="0.23" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="114" cy="146" r="12" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="156" cy="146" r="12" fill="currentColor" fill-opacity="0.49" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="198" cy="146" r="12" fill="currentColor" fill-opacity="0.62" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<circle cx="240" cy="146" r="12" fill="currentColor" fill-opacity="0.75" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<rect x="16" y="268" width="288" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="292" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Fusionner</text>
<text x="30" y="311" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">avec un motif signé</text>
<rect x="16" y="334" width="288" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="358" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Relancer</text>
<text x="30" y="377" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">compteur à zéro</text>
<rect x="16" y="400" width="288" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="424" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Redécouper</text>
<text x="30" y="443" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">des lots plus petits</text>
<text x="16" y="184" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">six refus confirmés</text>
<path d="M160 190 V210 M154 204 L160 210 L166 204" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="100" y="216" width="120" height="36" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="160" y="239" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">Humain</text>
</svg>
<p>Ces réponses sont réservées aux humains. Un agent n'a pas le droit de les donner, même si son développeur le lui demande. Il explique la situation avec des mots simples, donne son avis et attend.</p>
<p>Nous avions aussi essayé une quatrième voie : au plafond, un agent neuf réduisait lui-même le périmètre. Nous avons préféré rendre cette décision à une personne. Réduire un périmètre, c'est renoncer à quelque chose que quelqu'un avait demandé.</p>
<h2>Ce qui reste aux humains</h2>
<p>Dire « on fusionne quand même » et y mettre son nom. Dire « on découpe » alors que le travail semblait presque fini.</p>
<p>Fixer le chiffre, enfin. Nous sommes passés de quatre à six en changeant ce que l'on compte. Il changera sans doute encore.</p>
<hr>
<p><strong>La série, étape 7 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-06-review">La revue indépendante doit pouvoir dire non</a> · Suivant : <a href="/posts/sdlc-chain-08-merge">Fusionner sans confondre attente et abandon</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
