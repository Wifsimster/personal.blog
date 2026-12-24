import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-05-ci',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "CI Measures. The Agent Must Not Make Up the Results",
  description: "An agent can write a very credible test report without having run anything. On our chain, the numbers come from a program, and the slowest checks have moved.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> The <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> writes, programs count. <abbr title="Continuous Integration: the automatic checks that run on every code change.">CI</abbr> picks its checks from the files that changed, which makes it fast and sometimes blind. So we spread verification over three stages, from the most targeted to the most complete.</p></div>
<hr>
<p>“The tests pass.” Which ones? How many were skipped? On which version of the code?</p>
<p>A language model answers these questions very well, including when it has no idea. It is not lying. It is filling in.</p>
<h2>No number written by the agent</h2>
<p>On <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, the review rule fits in one sentence: the agent writes the substance and never writes a number. A program reads the tested version, the outcome and the count of passed, skipped and failed tests straight from CI.</p>
<p>If a fact is missing, the program declines to approve. It does not turn an absence into a zero.</p>
<p>That improves on <a href="/posts/software-factory">what I described in November</a>, when test counts were still typed by hand. The progress is partial. When a human publishes the proof, their counts are still a statement.</p>
<blockquote><p>An unknown result has to stay unknown.</p></blockquote>
<h2>Green depends on the question</h2>
<p>Replaying everything on each change would take too long. CI looks at the files touched and picks the matching checks.</p>
<p>It can pick wrong. A pull request that is green on its own scope can break a rule checked elsewhere, and block every one that follows. It has happened to us.</p>
<p>So a file the selector does not recognise is an error. If it were quietly ignored, green could mean “nothing ran”.</p>
<h2>Three stages</h2>
<p>In early December we moved the slow checks. Browser journeys and image builds no longer run on every change. They run in the queue, just before the merge.</p>
<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Checks run in three stages: rules and targeted tests on the proposal, browser journeys and image builds in the merge queue, the full stack after the merge." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">WHERE THE CHECKS RUN</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Green comes in stages.</text>
<rect x="32" y="192" width="184" height="110" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="46" y="220" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">On the proposal</text>
<text x="46" y="246" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">repository rules</text>
<text x="46" y="266" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">tests of touched services</text>
<rect x="228" y="148" width="184" height="154" rx="8" fill="currentColor" fill-opacity="0.12000000000000001" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="242" y="176" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">In the queue</text>
<text x="242" y="202" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ browser journeys</text>
<text x="242" y="222" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ image builds</text>
<rect x="424" y="104" width="184" height="198" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="438" y="132" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">After the merge</text>
<text x="438" y="158" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ full stack</text>
<text x="32" y="330" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Each stage keeps the previous checks, on code closer to reality.</text>
</svg>
<svg viewBox="0 0 320 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Checks run in three stages: rules and targeted tests on the proposal, browser journeys and image builds in the merge queue, the full stack after the merge." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">WHERE THEY RUN</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Green comes</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">in stages.</text>
<rect x="16" y="120" width="224" height="90" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="148" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">On the proposal</text>
<text x="30" y="172" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">repository rules</text>
<text x="30" y="192" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">tests of touched services</text>
<rect x="16" y="220" width="256" height="90" rx="8" fill="currentColor" fill-opacity="0.12000000000000001" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="248" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">In the queue</text>
<text x="30" y="272" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ browser journeys</text>
<text x="30" y="292" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ image builds</text>
<rect x="16" y="320" width="288" height="90" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="348" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">After the merge</text>
<text x="30" y="372" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ full stack</text>
<text x="16" y="442" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Each stage keeps the previous ones.</text>
</svg>
<p>We gain faster feedback during development. We lose something too: a browser failure shows up later, once the author has moved on. For the most sensitive journeys, we put the check back on the first stage a week later.</p>
<h2>Re-running repairs nothing</h2>
<p>A red test needs a cause: the change, the main branch or the environment. Re-running until it turns green hides all three.</p>
<p>The opposite excess exists. Until 23 December, a purely advisory check was enough to block a review. It is now reported without blocking. A light with no authority to stop the line should not stop it by accident.</p>
<h2>What still belongs to humans</h2>
<p>Choosing what blocks and what informs. Granting an exception in writing, without lowering the bar for everyone.</p>
<p>And remembering that CI does not know the business. It establishes that the code does what its tests describe.</p>
<hr>
<p><strong>The series, step 5 of 11.</strong> Previous: <a href="/posts/sdlc-chain-04-proposal">An Open Pull Request Is Not a Delivery</a> · Next: <a href="/posts/sdlc-chain-06-review">An Independent Review Must Be Able to Say No</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "La CI mesure. L'agent ne doit pas inventer ses résultats",
  description: "Un agent sait rédiger un compte rendu de tests très crédible sans avoir rien lancé. Chez nous, les chiffres viennent d'un programme, et les contrôles les plus lents ont changé de place.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> L'<abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> rédige, les programmes comptent. La <abbr title="Continuous Integration, intégration continue : les contrôles automatiques lancés à chaque modification du code.">CI</abbr> choisit ses contrôles selon les fichiers modifiés, ce qui la rend rapide et parfois aveugle. Nous avons donc réparti les vérifications en trois étages, du plus ciblé au plus complet.</p></div>
<hr>
<p>« Les tests passent. » Lesquels ? Combien ont été sautés ? Sur quelle version du code ?</p>
<p>Un modèle de langage répond très bien à ces questions, y compris quand il n'en sait rien. Il ne ment pas : il complète.</p>
<h2>Aucun chiffre écrit par l'agent</h2>
<p>Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, la règle de la revue tient en une phrase : l'agent écrit le fond, il n'écrit aucun chiffre. Un programme lit dans la CI la version testée, le résultat et le nombre de tests réussis, sautés ou échoués.</p>
<p>Si un fait manque, le programme refuse d'approuver. Il ne remplace pas une absence par un zéro.</p>
<p>C'est un progrès par rapport à <a href="/posts/software-factory">ce que je décrivais en novembre</a>, où les nombres de tests étaient encore saisis à la main. Il est partiel. Quand un humain publie la preuve lui-même, ses décomptes restent une déclaration.</p>
<blockquote><p>Un résultat inconnu doit rester inconnu.</p></blockquote>
<h2>Le vert dépend de la question</h2>
<p>Tout rejouer à chaque modification prendrait trop de temps. La CI regarde donc les fichiers touchés et choisit les contrôles correspondants.</p>
<p>Ce choix peut se tromper. Une proposition verte sur son périmètre peut casser une règle vérifiée ailleurs, et bloquer toutes les suivantes. Cela nous est arrivé.</p>
<p>Un fichier que le sélecteur ne connaît pas est donc une erreur. S'il était simplement ignoré, un vert pourrait vouloir dire « rien n'a tourné ».</p>
<h2>Trois étages</h2>
<p>Début décembre, nous avons déplacé les contrôles lents. Les parcours dans un navigateur et la construction des images ne tournent plus à chaque modification. Ils tournent dans la file d'attente, juste avant la fusion.</p>
<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les contrôles se répartissent en trois étages : les règles et les tests ciblés sur la proposition, les parcours navigateur et les images dans la file de fusion, la pile complète après la fusion." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">OÙ TOURNENT LES CONTRÔLES</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Le vert monte par étages.</text>
<rect x="32" y="192" width="184" height="110" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="46" y="220" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sur la proposition</text>
<text x="46" y="246" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">règles du dépôt</text>
<text x="46" y="266" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">tests ciblés</text>
<rect x="228" y="148" width="184" height="154" rx="8" fill="currentColor" fill-opacity="0.12000000000000001" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="242" y="176" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Dans la file</text>
<text x="242" y="202" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ parcours navigateur</text>
<text x="242" y="222" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ images construites</text>
<rect x="424" y="104" width="184" height="198" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="438" y="132" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Après la fusion</text>
<text x="438" y="158" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ pile complète</text>
<text x="32" y="330" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Chaque étage garde les contrôles du précédent, sur un code plus proche de la réalité.</text>
</svg>
<svg viewBox="0 0 320 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les contrôles se répartissent en trois étages : les règles et les tests ciblés sur la proposition, les parcours navigateur et les images dans la file de fusion, la pile complète après la fusion." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">OÙ ÇA TOURNE</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Le vert monte</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">par étages.</text>
<rect x="16" y="120" width="224" height="90" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="148" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Sur la proposition</text>
<text x="30" y="172" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">règles du dépôt</text>
<text x="30" y="192" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">tests ciblés</text>
<rect x="16" y="220" width="256" height="90" rx="8" fill="currentColor" fill-opacity="0.12000000000000001" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="248" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Dans la file</text>
<text x="30" y="272" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ parcours navigateur</text>
<text x="30" y="292" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ images construites</text>
<rect x="16" y="320" width="288" height="90" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="348" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Après la fusion</text>
<text x="30" y="372" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">+ pile complète</text>
<text x="16" y="442" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Chaque étage garde les précédents.</text>
</svg>
<p>On y gagne des retours plus rapides pendant le développement. On y perd aussi : une panne de navigateur apparaît plus tard, quand l'auteur est déjà passé à autre chose. Pour les parcours les plus sensibles, nous avons remis le contrôle au premier étage une semaine après.</p>
<h2>Relancer ne répare pas</h2>
<p>Un test rouge demande une cause : la modification, la branche principale ou l'environnement. Relancer jusqu'au vert masque les trois.</p>
<p>L'excès inverse existe. Jusqu'au 23 décembre, un contrôle purement consultatif suffisait à bloquer une revue. Il est maintenant signalé sans bloquer. Un voyant qui n'a pas le droit d'arrêter la chaîne ne doit pas l'arrêter par accident.</p>
<h2>Ce qui reste aux humains</h2>
<p>Choisir ce qui bloque et ce qui informe. Accepter une exception, par écrit, sans baisser le seuil pour tout le monde.</p>
<p>Et se souvenir que la CI ne connaît pas le métier. Elle établit qu'un code fait ce que ses tests décrivent.</p>
<hr>
<p><strong>La série, étape 5 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-04-proposal">Une proposition ouverte n'est pas une livraison</a> · Suivant : <a href="/posts/sdlc-chain-06-review">La revue indépendante doit pouvoir dire non</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
