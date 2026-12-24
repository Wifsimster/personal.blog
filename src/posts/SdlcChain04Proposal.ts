import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-04-proposal',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "An Open Pull Request Is Not a Delivery",
  description: "A pull request exists to convince someone who was not there. The story of a visual proof we made mandatory, then dropped, then banned.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Opening a <abbr title="Pull request: a request to add a change to the shared code, with its description and its review.">pull request</abbr> finishes nothing: it still has to convince a reviewer who followed none of it. We thought an image of the changed pixels would help. Two weeks later, a check was refusing it. Annotated before and after screenshots work better.</p></div>
<hr>
<p>For a long time I counted an open pull request as a result. Today I look at what it lets someone verify.</p>
<p>It may be waiting for its checks, its review or a decision. Meanwhile the user has received nothing.</p>
<h2>Draft or ready</h2>
<p>A draft is unfinished work. Nobody reviews it and it does not merge. A ready pull request goes to review, then merges by itself if everything is in order.</p>
<p>The classic mistake is to go back to draft to silence a red light. The light was only waiting for the review. Going back to draft cancels that review, and nothing moves any more.</p>
<p>The opposite failure exists too. An <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> that forgets to take its work out of draft leaves it invisible. So it must do that as soon as the code is finished, then check that the state really changed.</p>
<h2>The story of a useless proof</h2>
<p>When a screen changes, you have to show it. On <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, we first asked for three images: before, after, and a map of the pixels that differ.</p>
<p>The third one looked rigorous. In practice, a list shifted by one row coloured almost all of it. The reviewer still did not know where to look.</p>
<svg viewBox="0 0 640 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The pixel-difference image was added on 20 November, dropped on 2 December and refused by an automatic check on 4 December." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LIFE OF A USELESS PROOF</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Fourteen days, then out.</text>
<path d="M40 124 H600" fill="none" stroke="currentColor" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="40" cy="124" r="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="32" y="160" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">20 November</text>
<text x="32" y="188" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Added</text>
<text x="32" y="212" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">the image of</text>
<text x="32" y="230" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">differing pixels</text>
<circle cx="240" cy="124" r="8" fill="currentColor" fill-opacity="0.4" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="232" y="160" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">2 December</text>
<text x="232" y="188" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Dropped</text>
<text x="232" y="212" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">it does not help</text>
<text x="232" y="230" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">the reviewer</text>
<circle cx="440" cy="124" r="8" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="432" y="160" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">4 December</text>
<text x="432" y="188" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Refused</text>
<text x="432" y="212" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">by an automatic</text>
<text x="432" y="230" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">check</text>
</svg>
<svg viewBox="0 0 320 386" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The pixel-difference image was added on 20 November, dropped on 2 December and refused by an automatic check on 4 December." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">A USELESS PROOF</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Fourteen days,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">then out.</text>
<path d="M24 124 V332" fill="none" stroke="currentColor" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="24" cy="128" r="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="48" y="130" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">20 November</text>
<text x="48" y="154" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Added</text>
<text x="48" y="175" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">the image of differing pixels</text>
<circle cx="24" cy="224" r="8" fill="currentColor" fill-opacity="0.4" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="48" y="226" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">2 December</text>
<text x="48" y="250" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Dropped</text>
<text x="48" y="271" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">it does not help the reviewer</text>
<circle cx="24" cy="320" r="8" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="48" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">4 December</text>
<text x="48" y="346" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Refused</text>
<text x="48" y="367" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">by an automatic check</text>
</svg>
<p>We had to go as far as banning it. The instruction had changed, yet pull requests kept arriving with the image. An agent follows the examples it finds as much as the rule it is given.</p>
<blockquote><p>Judge a proof by what the reviewer does with it.</p></blockquote>
<h2>What we ask for now</h2>
<ul>
<li><strong>The same screen before and after</strong>, in the same state and at the same size.</li>
<li><strong>Numbers</strong> on the changed elements, identical in both images.</li>
<li><strong>One sentence per number</strong>: added, changed, removed or affected indirectly, and to what effect.</li>
<li><strong>Made-up data</strong>, always. An image you send is an image you publish.</li>
</ul>
<p>A program checks that an image is attached. It cannot tell whether it shows the right screen. The reviewer therefore compares the screenshots with the code and flags whatever moved without explanation.</p>
<h2>Say what did not run</h2>
<p>The description also lists the commands that ran and what they returned. “Checks are green” is not enough.</p>
<p>The most useful line is often about what is missing: “the full stack was not started here”. It keeps the reviewer from believing in a check that never happened.</p>
<h2>What still belongs to humans</h2>
<p>Looking at the screen and saying whether it got better. None of the three images answered that.</p>
<p>And removing a rule that serves no purpose. This one lasted twelve days, and deleting it did more good than writing it.</p>
<hr>
<p><strong>The series, step 4 of 11.</strong> Previous: <a href="/posts/sdlc-chain-03-code">Write the Code, and What Contradicts It</a> · Next: <a href="/posts/sdlc-chain-05-ci">CI Measures. The Agent Must Not Make Up the Results</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Une proposition ouverte n'est pas une livraison",
  description: "Une proposition de code sert à convaincre quelqu'un qui n'était pas là. Retour sur une preuve visuelle que nous avons rendue obligatoire, puis retirée, puis interdite.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Ouvrir une <abbr title="Pull request : demande d'ajouter une modification au code commun, avec sa description et sa relecture.">proposition</abbr> ne termine rien : elle doit encore convaincre un relecteur qui n'a rien suivi. Nous avons cru l'aider avec une image des pixels modifiés. Deux semaines plus tard, un contrôle la refusait. Des captures avant et après, annotées, font mieux.</p></div>
<hr>
<p>J'ai longtemps compté une proposition ouverte comme un résultat. Aujourd'hui, je regarde ce qu'elle permet de vérifier.</p>
<p>Elle peut attendre ses contrôles, sa revue ou une décision. Pendant ce temps, l'utilisateur n'a rien reçu.</p>
<h2>Brouillon ou prête</h2>
<p>Un brouillon est un travail inachevé. Personne ne le relit et il ne fusionne pas. Une proposition prête part en revue, puis fusionne seule si tout est en ordre.</p>
<p>L'erreur classique est de repasser en brouillon pour calmer un voyant rouge. Le voyant attendait seulement la revue. Le retour en brouillon annule cette revue, et la proposition ne bouge plus.</p>
<p>L'oubli inverse existe aussi. Un <abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> qui oublie de sortir son travail du brouillon le laisse invisible. Il doit donc le faire dès que le code est fini, puis vérifier que l'état a changé.</p>
<h2>L'histoire d'une preuve inutile</h2>
<p>Quand un écran change, il faut le montrer. Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, nous avons d'abord demandé trois images : avant, après, et la carte des pixels qui diffèrent.</p>
<p>La troisième avait l'air rigoureuse. En pratique, une liste décalée d'une ligne la colorait presque entièrement. Le relecteur ne savait toujours pas quoi regarder.</p>
<svg viewBox="0 0 640 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="L’image des pixels différents a été ajoutée le 20 novembre, retirée le 2 décembre et refusée par un contrôle automatique le 4 décembre." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">VIE D’UNE PREUVE INUTILE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Quatorze jours, puis la porte.</text>
<path d="M40 124 H600" fill="none" stroke="currentColor" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="40" cy="124" r="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="32" y="160" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">20 novembre</text>
<text x="32" y="188" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Ajoutée</text>
<text x="32" y="212" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">l’image des pixels</text>
<text x="32" y="230" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">qui diffèrent</text>
<circle cx="240" cy="124" r="8" fill="currentColor" fill-opacity="0.4" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="232" y="160" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">2 décembre</text>
<text x="232" y="188" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Retirée</text>
<text x="232" y="212" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">elle n’aide pas</text>
<text x="232" y="230" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">le relecteur</text>
<circle cx="440" cy="124" r="8" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="432" y="160" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">4 décembre</text>
<text x="432" y="188" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Refusée</text>
<text x="432" y="212" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">par un contrôle</text>
<text x="432" y="230" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">automatique</text>
</svg>
<svg viewBox="0 0 320 386" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="L’image des pixels différents a été ajoutée le 20 novembre, retirée le 2 décembre et refusée par un contrôle automatique le 4 décembre." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">UNE PREUVE INUTILE</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Quatorze jours,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">puis la porte.</text>
<path d="M24 124 V332" fill="none" stroke="currentColor" stroke-opacity="0.3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="24" cy="128" r="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="48" y="130" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">20 novembre</text>
<text x="48" y="154" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Ajoutée</text>
<text x="48" y="175" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">l’image des pixels qui diffèrent</text>
<circle cx="24" cy="224" r="8" fill="currentColor" fill-opacity="0.4" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="48" y="226" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">2 décembre</text>
<text x="48" y="250" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Retirée</text>
<text x="48" y="271" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">elle n’aide pas le relecteur</text>
<circle cx="24" cy="320" r="8" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="48" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">4 décembre</text>
<text x="48" y="346" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="19" font-weight="650">Refusée</text>
<text x="48" y="367" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">par un contrôle automatique</text>
</svg>
<p>Il a fallu aller jusqu'à l'interdiction. La consigne avait changé, mais des propositions continuaient d'arriver avec l'image. Un agent suit les exemples qu'il trouve autant que la règle qu'on lui donne.</p>
<blockquote><p>Une preuve se juge à ce que le relecteur en fait.</p></blockquote>
<h2>Ce que nous demandons maintenant</h2>
<ul>
<li><strong>Le même écran avant et après</strong>, dans le même état et à la même taille.</li>
<li><strong>Des numéros</strong> sur les éléments modifiés, identiques sur les deux images.</li>
<li><strong>Une phrase par numéro</strong> : ajouté, modifié, retiré ou touché par ricochet, et avec quel effet.</li>
<li><strong>Des données inventées</strong>, toujours. Une image envoyée est une image publiée.</li>
</ul>
<p>Un programme vérifie qu'une image est jointe. Il ne sait pas si elle montre le bon écran. Le relecteur compare donc les captures au code et relève ce qui a bougé sans explication.</p>
<h2>Dire ce qui n'a pas tourné</h2>
<p>Le texte de la proposition contient aussi les commandes lancées et leur résultat. « Contrôles verts » ne suffit pas.</p>
<p>La ligne la plus utile est souvent celle des absents : « la pile complète n'a pas été lancée ici ». Elle évite au relecteur de croire à une vérification qui n'a pas eu lieu.</p>
<h2>Ce qui reste aux humains</h2>
<p>Regarder l'écran et dire s'il est meilleur. Aucune des trois images ne répondait à cette question.</p>
<p>Et retirer une règle qui ne sert à rien. Celle-ci n'a tenu que douze jours, et la supprimer a été plus utile que l'écrire.</p>
<hr>
<p><strong>La série, étape 4 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-03-code">Écrire le code et sa contradiction</a> · Suivant : <a href="/posts/sdlc-chain-05-ci">La CI mesure. L'agent ne doit pas inventer ses résultats</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
