import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-02-mandate',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "An Agent Needs a Mandate, Not a Vacant Lot",
  description: "Goal, deliverable, constraints, non-goals, criteria: five lines are enough to frame an agent. You still have to write the fourth one, and cap the size of what comes back.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> A mandate fits in five fields. An automatic check refuses any <abbr title="Pull request: a request to add a change to the shared code, with its description and its review.">pull request</abbr> that lacks one. It checks that the field is filled in and cannot tell whether it is any good. We added a size limit, because large proposals had stopped making it out of review.</p></div>
<hr>
<p>“Take care of it” lets the <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> decide what “it” covers. It usually thinks big.</p>
<p>So on <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, all delegated work starts with the same short form. It applies to an agent and to a colleague alike.</p>
<svg viewBox="0 0 640 364" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The mandate fits in five fields: goal, deliverable, constraints, non-goals, acceptance criteria. Non-goals are the field the agent cannot guess." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE MANDATE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Five fields, one says no.</text>
<rect x="32" y="100" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="123" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Goal</text>
<text x="222" y="123" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">keep typed text visible while loading</text>
<rect x="32" y="144" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="167" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Deliverable</text>
<text x="222" y="167" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">one fix and its test</text>
<rect x="32" y="188" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="211" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Constraints</text>
<text x="222" y="211" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">same access rights</text>
<rect x="32" y="232" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="255" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Non-goals</text>
<text x="222" y="255" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">redesigning the form</text>
<rect x="32" y="276" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="299" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Acceptance criteria</text>
<text x="222" y="299" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">text stays until the response</text>
<text x="32" y="346" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">The fourth line is the one the agent cannot guess.</text>
</svg>
<svg viewBox="0 0 320 486" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The mandate fits in five fields: goal, deliverable, constraints, non-goals, acceptance criteria. Non-goals are the field the agent cannot guess." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE MANDATE</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Five fields,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">one says no.</text>
<rect x="16" y="120" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="142" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Goal</text>
<text x="30" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">keep typed text visible while loading</text>
<rect x="16" y="182" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="204" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Deliverable</text>
<text x="30" y="224" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">one fix and its test</text>
<rect x="16" y="244" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="266" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Constraints</text>
<text x="30" y="286" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">same access rights</text>
<rect x="16" y="306" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="328" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Non-goals</text>
<text x="30" y="348" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">redesigning the form</text>
<rect x="16" y="368" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="390" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Acceptance criteria</text>
<text x="30" y="410" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">text stays until the response</text>
<text x="16" y="450" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">The fourth line: the one</text>
<text x="16" y="468" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">the agent cannot guess.</text>
</svg>
<h2>The field that earns its keep</h2>
<p>An agent guesses the goal fairly well. It reads the code and finds the constraints. It cannot invent the non-goals: they come from a decision nobody wrote down.</p>
<p>Leave them out, and a fix to one input field comes back with the whole form rebuilt. Each line can be defended. The whole cannot be reviewed.</p>
<h2>The machine checks the form</h2>
<p>The five fields sit in the pull request description. A program checks them: present, filled in, no “TBD”. The description ends with a status, done, partial or blocked, and a confidence level. Anything short of “done” with high confidence needs an explanation.</p>
<p>An absurd but complete mandate passes. Spotting the absurdity is the reviewer's job.</p>
<blockquote><p>A completed form shows that someone typed. It does not show that someone thought.</p></blockquote>
<h2>A limit on size</h2>
<p>In late November we compared merged pull requests with the ones still open. The open ones were more than four times larger. Review could not finish them: every fix added code, and the new code drew new remarks.</p>
<p>Two rules came out of it:</p>
<ul>
<li><strong>800 changed lines at most</strong>, tests and generated files excluded. Beyond that, split into a sequence, each part valid on its own.</li>
<li><strong>Scope freezes after the first review.</strong> From then on you fix what was found. Anything else becomes another request.</li>
</ul>
<p>There is no science behind 800. It suits our repository, and we accept exceptions when they are written down.</p>
<h2>One workshop per developer</h2>
<p>Each developer has their own agent environment, tied to their own account. The agent writes under that person's name, and that person answers for what it publishes.</p>
<p>It works in an isolated copy of the repository, one per request, so two agents never trip over each other. If it lacks a permission, it stops and says so. Borrowing a neighbour's account is forbidden, even when that account is within reach.</p>
<h2>What still belongs to humans</h2>
<p>Writing the non-goals. Accepting that a request ends up smaller than planned. Granting an access right, or refusing it.</p>
<p>One question helps before launching an agent: if I dislike the result, which line of the mandate can I point to? If there is none, the mandate is not finished.</p>
<hr>
<p><strong>The series, step 2 of 11.</strong> Previous: <a href="/posts/sdlc-chain-01-need">A Vague Need Costs More Than the Code</a> · Next: <a href="/posts/sdlc-chain-03-code">Write the Code, and What Contradicts It</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "L'agent a besoin d'un mandat, pas d'un terrain vague",
  description: "Objectif, livrable, contraintes, exclusions, critères : cinq lignes suffisent à cadrer un agent. Encore faut-il écrire la quatrième, et limiter la taille de ce qu'il rend.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Un mandat tient en cinq champs. Un contrôle automatique refuse une <abbr title="Pull request : demande d'ajouter une modification au code commun, avec sa description et sa relecture.">proposition</abbr> où il en manque un. Il vérifie que le champ est rempli, sans juger s'il est bon. Nous y avons ajouté une limite de taille, parce que les grosses propositions ne sortaient plus de la revue.</p></div>
<hr>
<p>« Occupe-toi de ça » laisse l'<abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> décider ce que « ça » contient. En général, il voit large.</p>
<p>Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, tout travail confié commence donc par le même petit formulaire. Il vaut pour un agent comme pour un collègue.</p>
<svg viewBox="0 0 640 364" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le mandat tient en cinq champs : objectif, livrable, contraintes, exclusions, critères d’acceptation. Les exclusions sont le champ que l’agent ne peut pas deviner." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LE MANDAT</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Cinq champs, dont un qui dit non.</text>
<rect x="32" y="100" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="123" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Goal</text>
<text x="222" y="123" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">garder la saisie visible au chargement</text>
<rect x="32" y="144" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="167" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Deliverable</text>
<text x="222" y="167" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">un correctif et son test</text>
<rect x="32" y="188" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="211" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Constraints</text>
<text x="222" y="211" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">mêmes droits d’accès</text>
<rect x="32" y="232" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="255" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Non-goals</text>
<text x="222" y="255" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">refaire le formulaire</text>
<rect x="32" y="276" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="299" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Acceptance criteria</text>
<text x="222" y="299" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">le texte reste jusqu’à la réponse</text>
<text x="32" y="346" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">La quatrième ligne est celle que l’agent ne peut pas deviner.</text>
</svg>
<svg viewBox="0 0 320 486" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le mandat tient en cinq champs : objectif, livrable, contraintes, exclusions, critères d’acceptation. Les exclusions sont le champ que l’agent ne peut pas deviner." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LE MANDAT</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Cinq champs,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">dont un « non ».</text>
<rect x="16" y="120" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="142" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Goal</text>
<text x="30" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">garder la saisie visible au chargement</text>
<rect x="16" y="182" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="204" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Deliverable</text>
<text x="30" y="224" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">un correctif et son test</text>
<rect x="16" y="244" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="266" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Constraints</text>
<text x="30" y="286" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">mêmes droits d’accès</text>
<rect x="16" y="306" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.17" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="328" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Non-goals</text>
<text x="30" y="348" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">refaire le formulaire</text>
<rect x="16" y="368" width="288" height="54" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="390" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Acceptance criteria</text>
<text x="30" y="410" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">le texte reste jusqu’à la réponse</text>
<text x="16" y="450" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">La quatrième ligne : celle que</text>
<text x="16" y="468" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">l’agent ne peut pas deviner.</text>
</svg>
<h2>Le champ qui sert le plus</h2>
<p>Un agent devine assez bien l'objectif. Il lit le code et retrouve les contraintes. Les exclusions, il ne peut pas les inventer : elles viennent d'une décision qui n'est écrite nulle part.</p>
<p>Sans elles, un correctif sur un champ de saisie revient avec le formulaire refait. Chaque ligne se défend. L'ensemble devient impossible à relire.</p>
<h2>La machine vérifie la forme</h2>
<p>Ces cinq champs figurent dans le texte de la proposition de code. Un programme les contrôle : présents, remplis, sans « à compléter ». La proposition finit par un état, terminé, partiel ou bloqué, et un niveau de confiance. Tout ce qui n'est pas « terminé » avec une confiance haute doit être expliqué.</p>
<p>Un mandat absurde mais complet passe ce contrôle. C'est au relecteur de voir qu'il est absurde.</p>
<blockquote><p>Un formulaire rempli prouve que quelqu'un a écrit. Il ne prouve pas que quelqu'un a réfléchi.</p></blockquote>
<h2>Une limite de taille</h2>
<p>Fin novembre, nous avons comparé les propositions fusionnées à celles qui restaient ouvertes. Les secondes étaient plus de quatre fois plus grosses. La revue n'en venait pas à bout : chaque correction ajoutait du code, donc de nouvelles remarques.</p>
<p>Deux règles en sont sorties :</p>
<ul>
<li><strong>800 lignes modifiées au plus</strong>, sans compter les tests ni les fichiers générés. Au-delà, on découpe en propositions qui se suivent, chacune valable seule.</li>
<li><strong>Le périmètre est gelé après la première revue.</strong> Ensuite, on corrige ce qui a été relevé. Le reste part dans une autre demande.</li>
</ul>
<p>Le chiffre de 800 n'a rien de scientifique. Il convient à notre dépôt, et nous acceptons une exception quand elle est écrite.</p>
<h2>Un atelier par développeur</h2>
<p>Chaque développeur a son propre environnement d'agents, avec son compte. L'agent écrit sous le nom de cette personne, qui répond de ce qu'il publie.</p>
<p>Il travaille dans une copie isolée du dépôt, une par demande. Deux agents ne se marchent donc pas dessus. S'il lui manque un droit, il s'arrête et le dit. Emprunter le compte du voisin est interdit, même quand ce compte est accessible.</p>
<h2>Ce qui reste aux humains</h2>
<p>Écrire les exclusions. Accepter qu'une demande soit plus petite que prévu. Donner un accès, ou le refuser.</p>
<p>Une question aide avant de lancer un agent : si le résultat me déplaît, quelle ligne du mandat pourrai-je lui opposer ? S'il n'y en a aucune, le mandat n'est pas fini.</p>
<hr>
<p><strong>La série, étape 2 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-01-need">Le besoin flou coûte plus cher que le code</a> · Suivant : <a href="/posts/sdlc-chain-03-code">Écrire le code et sa contradiction</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
