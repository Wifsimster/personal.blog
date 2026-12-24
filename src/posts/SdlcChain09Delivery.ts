import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-09-delivery',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "Merged Code Is Not in Service Yet",
  description: "Merge, install, open: three decisions we often make in a single gesture. Separating them lets us merge fast without imposing anything on users.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Our <abbr title="Agents: programs built on a language model that read, write and run commands to complete a task.">agents</abbr> merge faster than the business can validate. So I separated three gestures: merge, install, open. A feature that is not validated yet enters the code behind a closed <abbr title="Feature flag: a setting that opens or closes a feature already present in the installed software.">switch</abbr>. As long as it stays closed, nothing changes for the user.</p></div>
<hr>
<p>When “merged” means “in service”, only two bad choices are left. Hold the code back until it is validated, and pile up conflicts. Or expose it unfinished.</p>
<p>On <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, a rule accepted in mid-November separates the gestures.</p>
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Merging, installing and opening are three separate decisions. Each has its own decision-maker and its own way back." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THREE VERBS</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Merge, install, open.</text>
<text x="172" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.08em">WHO DECIDES</text>
<text x="408" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.08em">HOW TO UNDO</text>
<rect x="32" y="130" width="576" height="52" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Merge</text>
<text x="172" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">the machine, on proof</text>
<text x="408" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">revert the change</text>
<rect x="32" y="192" width="576" height="52" rx="8" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="224" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Install</text>
<text x="172" y="223" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">a human, beyond development</text>
<text x="408" y="223" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">reinstall the previous version</text>
<rect x="32" y="254" width="576" height="52" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="286" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Open</text>
<text x="172" y="285" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">a human, with a switch</text>
<text x="408" y="285" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">close the switch</text>
</svg>
<svg viewBox="0 0 320 414" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Merging, installing and opening are three separate decisions. Each has its own decision-maker and its own way back." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THREE VERBS</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Merge,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">install, open.</text>
<rect x="16" y="120" width="288" height="84" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="147" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Merge</text>
<text x="30" y="170" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">the machine, on proof</text>
<text x="30" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">↩ revert the change</text>
<rect x="16" y="214" width="288" height="84" rx="8" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="241" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Install</text>
<text x="30" y="264" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">a human, beyond development</text>
<text x="30" y="284" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">↩ reinstall the previous version</text>
<rect x="16" y="308" width="288" height="84" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="335" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Open</text>
<text x="30" y="358" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">a human, with a switch</text>
<text x="30" y="378" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">↩ close the switch</text>
</svg>
<h2>Closed means identical</h2>
<p>Any visible change the business has not validated arrives behind a closed switch. The question is always the same: with the switch closed, can anyone see a difference?</p>
<p>Both states are tested. The closed one first, since that is what we ship. The check happens on the server.</p>
<blockquote><p>Hiding the button does not lock the door.</p></blockquote>
<p>A hospital cannot open a feature we have not validated. The vendor answers for it.</p>
<h2>What the switch does not protect</h2>
<ul>
<li><strong>Data.</strong> A database change runs whether the feature is open or not. It has to stay compatible with the old code.</li>
<li><strong>Technical documentation.</strong> A closed feature shows up there as soon as it is merged. Someone has to write that it is not active.</li>
<li><strong>Complexity.</strong> Every switch adds a second path through the code. So it is born with a removal ticket.</li>
</ul>
<p>A check verifies that the ticket is filled in. It cannot say when to act on it. That is the weak spot: a forgotten switch bothers nobody for months, then it bothers everybody.</p>
<h2>Install without rebuilding</h2>
<p>Each merge produces a numbered <abbr title="Container image: the software and everything it needs to run, packaged together.">image</abbr>. If it passes the full-stack tests, it installs itself on the development environment. To go further, someone has to start the installation.</p>
<p>That installs the same image, without rebuilding it. A rebuilt image is a different image, even if the code has not moved.</p>
<p>Each image is signed too, to establish where it came from. Signing is one step. Refusing a badly signed image is another, and I keep them apart: a warning in a log stops nothing.</p>
<h2>Knowing the way back</h2>
<p>Closing a switch takes seconds. Reinstalling the previous version takes longer and needs its original configuration. Data that was transformed badly does not come back on its own.</p>
<p>So upgrades have their own test bench. We install an earlier release candidate, upgrade it and watch what breaks. Software that installs cleanly from scratch can upgrade very badly.</p>
<h2>What still belongs to humans</h2>
<p>Installing anywhere past development. Opening a feature. Choosing the moment, too: an admissions desk does not learn a new screen on a Monday morning.</p>
<p>I distrust the word “deployed”. I ask what is installed, which features are open and how we go back. It takes all three answers.</p>
<hr>
<p><strong>The series, step 9 of 11.</strong> Previous: <a href="/posts/sdlc-chain-08-merge">Merging Without Mistaking Waiting for Giving Up</a> · Next: <a href="/posts/sdlc-chain-10-qualification">A Video Is Not an Acceptance Test</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Le code fusionné n'est pas encore en service",
  description: "Fusionner, installer, ouvrir : trois décisions que l'on prend souvent d'un seul geste. Les séparer nous permet de fusionner vite sans rien imposer aux utilisateurs.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Nos <abbr title="Agents : programmes bâtis sur un modèle de langage, qui lisent, écrivent et exécutent des commandes pour accomplir une tâche.">agents</abbr> fusionnent plus vite que le métier ne peut valider. J'ai donc séparé trois gestes : fusionner, installer, ouvrir. Une fonction pas encore validée entre dans le code derrière un <abbr title="Feature flag : réglage qui ouvre ou ferme une fonction déjà présente dans le logiciel installé.">interrupteur</abbr> fermé. Tant qu'il est fermé, rien ne change pour l'utilisateur.</p></div>
<hr>
<p>Quand « fusionné » veut dire « en service », il ne reste que deux mauvais choix. Retenir le code jusqu'à la validation, et accumuler les conflits. Ou l'exposer inachevé.</p>
<p>Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, une règle acceptée mi-novembre sépare les gestes.</p>
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fusionner, installer et ouvrir sont trois décisions distinctes. Chacune a son décideur et sa manière de revenir en arrière." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">TROIS VERBES</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Fusionner, installer, ouvrir.</text>
<text x="172" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.08em">QUI DÉCIDE</text>
<text x="408" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.08em">COMMENT REVENIR</text>
<rect x="32" y="130" width="576" height="52" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="162" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Fusionner</text>
<text x="172" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">la machine, sur preuve</text>
<text x="408" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">annuler le changement</text>
<rect x="32" y="192" width="576" height="52" rx="8" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="224" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Installer</text>
<text x="172" y="223" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">un humain, hors développement</text>
<text x="408" y="223" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">réinstaller la version d’avant</text>
<rect x="32" y="254" width="576" height="52" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="286" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Ouvrir</text>
<text x="172" y="285" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">un humain, par interrupteur</text>
<text x="408" y="285" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">refermer l’interrupteur</text>
</svg>
<svg viewBox="0 0 320 414" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fusionner, installer et ouvrir sont trois décisions distinctes. Chacune a son décideur et sa manière de revenir en arrière." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">TROIS VERBES</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Fusionner,</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">installer, ouvrir.</text>
<rect x="16" y="120" width="288" height="84" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="147" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Fusionner</text>
<text x="30" y="170" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">la machine, sur preuve</text>
<text x="30" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">↩ annuler le changement</text>
<rect x="16" y="214" width="288" height="84" rx="8" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="241" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Installer</text>
<text x="30" y="264" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">un humain, hors développement</text>
<text x="30" y="284" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">↩ réinstaller la version d’avant</text>
<rect x="16" y="308" width="288" height="84" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="335" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="17" font-weight="650">Ouvrir</text>
<text x="30" y="358" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">un humain, par interrupteur</text>
<text x="30" y="378" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">↩ refermer l’interrupteur</text>
</svg>
<h2>Fermé veut dire identique</h2>
<p>Tout changement visible que le métier n'a pas validé arrive derrière un interrupteur fermé. La question à se poser est toujours la même : interrupteur fermé, quelqu'un peut-il voir une différence ?</p>
<p>Les deux états sont testés. L'état fermé d'abord, puisque c'est lui qu'on livre. La vérification se fait sur le serveur.</p>
<blockquote><p>Cacher le bouton ne ferme pas la porte.</p></blockquote>
<p>L'établissement ne peut pas ouvrir lui-même une fonction que nous n'avons pas validée. C'est l'éditeur qui en répond.</p>
<h2>Ce que l'interrupteur ne protège pas</h2>
<ul>
<li><strong>Les données.</strong> Une évolution de la base s'exécute, que la fonction soit ouverte ou non. Elle doit rester compatible avec l'ancien code.</li>
<li><strong>La documentation technique.</strong> Une fonction fermée y apparaît dès la fusion. Il faut écrire qu'elle n'est pas active.</li>
<li><strong>La complexité.</strong> Chaque interrupteur ajoute un second chemin dans le code. Il naît donc avec une demande de retrait.</li>
</ul>
<p>Un contrôle vérifie que cette demande est renseignée. Il ne sait pas dire quand la traiter. C'est le point faible : un interrupteur oublié ne gêne personne pendant des mois, puis il gêne tout le monde.</p>
<h2>Installer sans reconstruire</h2>
<p>Chaque fusion produit une <abbr title="Image de conteneur : le logiciel et tout ce qu'il lui faut pour tourner, empaquetés ensemble.">image</abbr> numérotée. Si elle passe les tests de la pile complète, elle s'installe seule sur l'environnement de développement. Pour aller plus loin, quelqu'un doit lancer l'installation.</p>
<p>On installe alors la même image, sans la reconstruire. Une image reconstruite est une autre image, même si le code n'a pas bougé.</p>
<p>Chaque image est aussi signée, pour établir d'où elle vient. Signer est une étape. Refuser une image mal signée en est une autre, et je ne les confonds pas : un avertissement dans un journal n'arrête rien.</p>
<h2>Savoir revenir</h2>
<p>Refermer un interrupteur prend quelques secondes. Réinstaller la version d'avant prend plus de temps et demande sa configuration d'origine. Une donnée mal transformée, elle, ne revient pas toute seule.</p>
<p>Les mises à jour ont donc leur propre banc d'essai. On installe une version candidate précédente, on la met à jour, et on regarde ce qui casse. Un logiciel qui s'installe bien à neuf peut très mal se mettre à jour.</p>
<h2>Ce qui reste aux humains</h2>
<p>Installer au-delà du développement. Ouvrir une fonction. Choisir le moment, aussi : un service d'admission n'apprend pas un nouvel écran un lundi matin.</p>
<p>Je me méfie du mot « déployé ». Je demande quel contenu est installé, quelles fonctions sont ouvertes et comment on revient. Il faut les trois réponses.</p>
<hr>
<p><strong>La série, étape 9 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-08-merge">Fusionner sans confondre attente et abandon</a> · Suivant : <a href="/posts/sdlc-chain-10-qualification">Une vidéo ne remplace pas une qualification</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
