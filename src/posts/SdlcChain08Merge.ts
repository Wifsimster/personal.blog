import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-08-merge',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "Merging Without Mistaking Waiting for Giving Up",
  description: "Two green pull requests can break the main branch once combined. A queue tests the combination before merging, and an agent repairs the branch when it breaks anyway.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> A green pull request was tested alone. The day it joins the others, nobody has tested the whole. A <abbr title="A waiting line that tests changes together before adding them to the shared code.">merge queue</abbr> now does that. When the main branch breaks all the same, an <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> takes ownership at once.</p></div>
<hr>
<p>On <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, nobody clicks “merge”. A pull request that is ready, with green checks and a valid proof, merges by itself.</p>
<p>That does not release the author. The work is finished once the merge has happened, and the author has to go and check. “Auto-merge enabled” describes an intention.</p>
<h2>The arrival problem</h2>
<p>For a long time, a pull request had to be up to date with the main branch to merge. So every merge put all the others behind. They updated and re-ran their checks, then the next one went through and it all began again.</p>
<p>In early November, more than half of our <abbr title="Continuous Integration: the automatic checks that run on every code change.">CI</abbr> runs came from those updates. The machines were mostly busy catching up with the machines.</p>
<h2>Test what will exist</h2>
<p>The queue tackles it from the other end. It builds the code as it will be after the merge and tests that before accepting it. Up to five pull requests can move together.</p>
<svg viewBox="0 0 640 324" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The queue tests each proposal together with those ahead of it. B, green on its own, breaks with A and leaves. C is replayed without B, then enters." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE MERGE QUEUE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">B was green. On its own.</text>
<rect x="32" y="104" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="70" y="131" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="116" y="104" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="138" y="131" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<path d="M228 126 H262 M256 120 L262 126 L256 132" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M278 126 L283 131 L291 120" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="306" y="131" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">A passes and enters main</text>
<rect x="32" y="164" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="70" y="191" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="116" y="164" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="138" y="191" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<rect x="168" y="164" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="190" y="191" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">B</text>
<path d="M228 186 H262 M256 180 L262 186 L256 192" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M279 181 L289 191 M289 181 L279 191" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="306" y="191" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">B breaks with A: B leaves the queue</text>
<rect x="32" y="224" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="70" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="116" y="224" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="138" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<rect x="168" y="224" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="190" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">C</text>
<path d="M228 246 H262 M256 240 L262 246 L256 252" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M278 246 L283 251 L291 240" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="306" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">C is replayed without B, then enters</text>
<text x="32" y="306" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">The tested code is the code that will exist after the merge.</text>
</svg>
<svg viewBox="0 0 320 428" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The queue tests each proposal together with those ahead of it. B, green on its own, breaks with A and leaves. C is replayed without B, then enters." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">THE MERGE QUEUE</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">B was green.</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">On its own.</text>
<rect x="16" y="124" width="68" height="42" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="50" y="150" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="90" y="124" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="110" y="150" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<path d="M204 145 L209 150 L217 139" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="16" y="186" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">A passes and enters main</text>
<rect x="16" y="210" width="68" height="42" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="50" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="90" y="210" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="110" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<rect x="136" y="210" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="156" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">B</text>
<path d="M205 226 L215 236 M215 226 L205 236" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="16" y="272" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">B breaks with A: B leaves the queue</text>
<rect x="16" y="296" width="68" height="42" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="50" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="90" y="296" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="110" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<rect x="136" y="296" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="156" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">C</text>
<path d="M204 317 L209 322 L217 311" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="16" y="358" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">C is replayed without B, then enters</text>
<text x="16" y="392" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">The tested code is the code</text>
<text x="16" y="410" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">that will exist after the merge.</text>
</svg>
<p>Being behind is no longer a defect. A pull request does not have to chase the main branch any more.</p>
<h2>Proof has an expiry date</h2>
<p>The review proof covers one precise state of the code. A new <abbr title="Commit: a recorded state of the code, dated and identified in the history.">commit</abbr> cancels it, even one that fixes a typo. New checks and a new review are needed.</p>
<p>One exception keeps things sane: pulling in the main branch cleanly, without conflict, expires nothing. The author's work has not changed.</p>
<blockquote><p>Yesterday's valid proof may describe code that no longer exists.</p></blockquote>
<h2>Waiting is a normal state</h2>
<p>Between the end of the checks and the review, the proof light stays red. Nothing is broken. A hurried agent sees a problem to solve and does damage: back to draft, an empty commit, a second identical pull request.</p>
<p>So we wrote the difference down. The proof has not arrived yet: wait. Checks fail, the proof is invalid or review refuses: act. The report has to say which one it is.</p>
<h2>When the main branch breaks</h2>
<p>It still does. On the night of 9 to 10 December, it stayed red for thirteen hours. Pull requests were blocked by a defect that was not theirs, and nobody was named to repair it.</p>
<p>Now, turning red triggers a repair agent. It reproduces the failure, finds the cause and opens a separate fix. It may not skip a test or lower a threshold. Each incident has one owner, which avoids three competing repairs.</p>
<h2>What still belongs to humans</h2>
<p>Lifting the stop on critical areas. When an approved pull request touches access rights or the data structure, the chain suspends the merge. A person reads the summary and decides.</p>
<p>Overriding a check, too. Agents never may. We may, and we keep a record of it. I would rather count those overrides than claim they do not exist.</p>
<hr>
<p><strong>The series, step 8 of 11.</strong> Previous: <a href="/posts/sdlc-chain-07-retry">Retrying Is Not a Design Strategy</a> · Next: <a href="/posts/sdlc-chain-09-delivery">Merged Code Is Not in Service Yet</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Fusionner sans confondre attente et abandon",
  description: "Deux propositions vertes peuvent casser la branche principale une fois réunies. Une file d'attente teste la combinaison avant de fusionner, et un agent répare quand la branche casse quand même.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Une proposition verte a été testée seule. Le jour où elle rejoint les autres, plus personne n'a testé l'ensemble. Une <abbr title="Merge queue : file d'attente qui teste les modifications ensemble avant de les ajouter au code commun.">file de fusion</abbr> s'en charge désormais. Quand la branche principale casse malgré tout, un <abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> en devient aussitôt responsable.</p></div>
<hr>
<p>Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, personne ne clique sur « fusionner ». Une proposition prête, aux contrôles verts et à la preuve valide, fusionne seule.</p>
<p>L'auteur n'est pas libéré pour autant. Son travail est terminé quand la fusion a eu lieu, et il doit aller le vérifier. « Fusion automatique activée » décrit une intention.</p>
<h2>Le problème de l'arrivée</h2>
<p>Pendant longtemps, une proposition devait être à jour avec la branche principale pour fusionner. Chaque fusion mettait donc toutes les autres en retard. Elles se mettaient à jour et relançaient leurs contrôles, puis la suivante passait et tout recommençait.</p>
<p>Début novembre, plus de la moitié de nos exécutions de <abbr title="Continuous Integration, intégration continue : les contrôles automatiques lancés à chaque modification du code.">CI</abbr> venaient de ces mises à jour. Les machines travaillaient surtout à rattraper les machines.</p>
<h2>Tester ce qui va exister</h2>
<p>La file prend le problème dans l'autre sens. Elle fabrique le code tel qu'il sera après la fusion et le teste avant de l'accepter. Jusqu'à cinq propositions peuvent avancer ensemble.</p>
<svg viewBox="0 0 640 324" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La file teste chaque proposition avec celles qui la précèdent. B, verte seule, casse avec A et sort de la file. C est rejouée sans B, puis entre." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LA FILE DE FUSION</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">B était verte. Toute seule.</text>
<rect x="32" y="104" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="70" y="131" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="116" y="104" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="138" y="131" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<path d="M228 126 H262 M256 120 L262 126 L256 132" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M278 126 L283 131 L291 120" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="306" y="131" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">A passe et entre dans main</text>
<rect x="32" y="164" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="70" y="191" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="116" y="164" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="138" y="191" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<rect x="168" y="164" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="190" y="191" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">B</text>
<path d="M228 186 H262 M256 180 L262 186 L256 192" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M279 181 L289 191 M289 181 L279 191" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="306" y="191" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">B casse avec A : B sort de la file</text>
<rect x="32" y="224" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="70" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="116" y="224" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="138" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<rect x="168" y="224" width="44" height="44" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="190" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">C</text>
<path d="M228 246 H262 M256 240 L262 246 L256 252" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M278 246 L283 251 L291 240" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="306" y="251" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.8">C est rejouée sans B, puis entre</text>
<text x="32" y="306" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Le code testé est celui qui existera après la fusion.</text>
</svg>
<svg viewBox="0 0 320 428" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La file teste chaque proposition avec celles qui la précèdent. B, verte seule, casse avec A et sort de la file. C est rejouée sans B, puis entre." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">LA FILE DE FUSION</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">B était verte.</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Toute seule.</text>
<rect x="16" y="124" width="68" height="42" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="50" y="150" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="90" y="124" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="110" y="150" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<path d="M204 145 L209 150 L217 139" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="16" y="186" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">A passe et entre dans main</text>
<rect x="16" y="210" width="68" height="42" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="50" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="90" y="210" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="110" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<rect x="136" y="210" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="156" y="236" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">B</text>
<path d="M205 226 L215 236 M215 226 L205 236" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="16" y="272" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">B casse avec A : B sort de la file</text>
<rect x="16" y="296" width="68" height="42" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="50" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">main</text>
<rect x="90" y="296" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.16999999999999998" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="110" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A</text>
<rect x="136" y="296" width="40" height="42" rx="8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="156" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">C</text>
<path d="M204 317 L209 322 L217 311" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="16" y="358" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">C est rejouée sans B, puis entre</text>
<text x="16" y="392" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Le code testé est celui qui</text>
<text x="16" y="410" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">existera après la fusion.</text>
</svg>
<p>Être en retard n'est plus un défaut. Une proposition n'a plus besoin de courir après la branche principale.</p>
<h2>Une preuve a une date de péremption</h2>
<p>La preuve de revue porte sur un état précis du code. Un nouveau <abbr title="Commit : un état du code enregistré, daté et identifié dans l'historique.">commit</abbr> l'annule, même s'il corrige une faute de frappe. Il faut de nouveaux contrôles et une nouvelle revue.</p>
<p>Une exception évite l'absurde : reprendre proprement la branche principale, sans conflit, ne périme rien. L'auteur n'a pas changé son travail.</p>
<blockquote><p>Une preuve valide hier peut parler d'un code qui n'existe plus.</p></blockquote>
<h2>Attendre est un état normal</h2>
<p>Entre la fin des contrôles et la revue, le voyant de la preuve reste rouge. Rien n'est cassé. Un agent pressé y voit un problème à résoudre et fait des dégâts : retour en brouillon, commit vide, seconde proposition identique.</p>
<p>Nous avons donc écrit la différence. La preuve n'est pas encore là : on attend. Les contrôles échouent, la preuve est invalide ou la revue refuse : on agit. Le compte rendu doit dire lequel des deux.</p>
<h2>Quand la branche principale casse</h2>
<p>Elle casse encore. Dans la nuit du 9 au 10 décembre, elle est restée rouge treize heures. Les propositions étaient bloquées par un défaut qui n'était pas le leur, et personne n'était désigné pour le réparer.</p>
<p>Depuis, le passage au rouge déclenche un agent de réparation. Il reproduit la panne, retrouve la cause et ouvre une correction séparée. Il n'a pas le droit de sauter un test ni de baisser un seuil. Un incident a un seul responsable, pour éviter trois réparations concurrentes.</p>
<h2>Ce qui reste aux humains</h2>
<p>Lever l'arrêt sur les zones critiques. Quand une proposition approuvée touche aux droits d'accès ou à la structure des données, la chaîne suspend la fusion. Une personne lit le résumé et décide.</p>
<p>Passer outre un contrôle, aussi. Les agents n'en ont jamais le droit. Nous, si, et nous en gardons la trace. Je préfère compter ces passages que prétendre qu'ils n'existent pas.</p>
<hr>
<p><strong>La série, étape 8 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-07-retry">Relancer n'est pas une stratégie de conception</a> · Suivant : <a href="/posts/sdlc-chain-09-delivery">Le code fusionné n'est pas encore en service</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
