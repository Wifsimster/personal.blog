import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-10-qualification',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "A Video Is Not an Acceptance Test",
  description: "A smooth demo can run entirely on made-up answers. What a film establishes, what it does not, and why business acceptance keeps a human signature.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> We can produce a demo video with a single command. It shows the real screen, wired to invented responses. That is useful, provided we say so. <abbr title="Checking, on a precise version, that software suits its intended use before it goes into service.">Acceptance</abbr> takes a frozen version, real services and someone who accepts the result.</p></div>
<hr>
<p>A smooth video is appealing. The screen responds, the steps follow one another, no errors. You forget to ask what is behind it.</p>
<p>On <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, one command regenerates the film of the setup assistant, subtitles included. The screen is real. The services are simulated.</p>
<h2>What the film establishes</h2>
<p>It establishes that the journey exists and can be replayed identically. That is already a lot for training someone or presenting a feature.</p>
<p>It also carries its own checks. If the screen has changed too much for the film to stay accurate, recording fails. So we do not unknowingly show an outdated demo.</p>
<svg viewBox="0 0 640 368" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A film on simulated services only establishes the on-screen journey. Acceptance must also cover real services, access rights, migrated data and the closed state." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">WHAT EACH ONE ESTABLISHES</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">The film covers one line in five.</text>
<text x="400" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" text-anchor="middle" opacity="0.55">THE FILM</text>
<text x="536" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" text-anchor="middle" opacity="0.55">ACCEPTANCE</text>
<rect x="32" y="128" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="151" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">The on-screen journey</text>
<path d="M394 146 L399 151 L407 140" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 146 L535 151 L543 140" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="172" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="195" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">The real services</text>
<path d="M395 185 L405 195 M405 185 L395 195" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 190 L535 195 L543 184" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="216" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="239" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Each person’s access rights</text>
<path d="M395 229 L405 239 M405 229 L395 239" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 234 L535 239 L543 228" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="260" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="283" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">The migrated data</text>
<path d="M395 273 L405 283 M405 273 L395 283" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 278 L535 283 L543 272" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="304" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="327" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">The closed state</text>
<path d="M395 317 L405 327 M405 317 L395 327" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 322 L535 327 L543 316" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
<svg viewBox="0 0 320 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A film on simulated services only establishes the on-screen journey. Acceptance must also cover real services, access rights, migrated data and the closed state." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">WHAT IT SHOWS</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">The film covers</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">one line in five.</text>
<text x="204" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" text-anchor="middle" opacity="0.55">FILM</text>
<text x="270" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" text-anchor="middle" opacity="0.55">ACCEPT.</text>
<rect x="16" y="148" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="171" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">The on-screen journey</text>
<path d="M204 166 L209 171 L217 160" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 166 L271 171 L279 160" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="192" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="215" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">The real services</text>
<path d="M205 205 L215 215 M215 205 L205 215" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 210 L271 215 L279 204" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="236" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="259" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Each person’s access rights</text>
<path d="M205 249 L215 259 M215 249 L205 259" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 254 L271 259 L279 248" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="280" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="303" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">The migrated data</text>
<path d="M205 293 L215 303 M215 293 L205 303" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 298 L271 303 L279 292" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="324" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="347" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">The closed state</text>
<path d="M205 337 L215 347 M215 337 L205 347" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 342 L271 347 L279 336" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
<p>The danger lies in the label. “Demo” is accurate. “Validated” would be false.</p>
<blockquote><p>A demo shows we can tell the story. Acceptance shows someone can rely on it.</p></blockquote>
<h2>What acceptance requires</h2>
<ol>
<li><strong>A frozen version.</strong> You cannot accept a moving target.</li>
<li><strong>The state of the <abbr title="Feature flag: a setting that opens or closes a feature already present in the installed software.">switches</abbr>.</strong> Open a feature afterwards and you accepted something else.</li>
<li><strong>Both states tested.</strong> Closed, the feature must change nothing that worked.</li>
<li><strong>Awkward data.</strong> Made up, but with the namesakes, the impossible dates and the incomplete files.</li>
<li><strong>A name.</strong> Someone accepts the result and its limits.</li>
</ol>
<h2>Who does what</h2>
<p>Repeatable scenarios go to machines. Having a human click a hundred times in the same place mostly produces fatigue.</p>
<p>Judgement does not delegate as easily. An <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> can compare a result with a written rule. It knows nothing of the habits of an admissions desk, if nobody wrote them down.</p>
<p>Approving a merge does not settle the matter either. It says the code is acceptable. It says nothing about use.</p>
<h2>Where we stand</h2>
<p>This is the least advanced step of the chain. The automated journeys exist, and so do the environments. Going from “everything is green” to “a hospital uses it” is still largely manual.</p>
<p>The first tests at a hospital will tell which scenarios deserve automation. Deciding before that would be guessing.</p>
<h2>What still belongs to humans</h2>
<p>Accepting. It is a decision, with consequences for care staff and patients. The person who made it must be able to explain it.</p>
<p>And naming honestly what is in front of us. If all I have is a film, I write “film”.</p>
<hr>
<p><strong>The series, step 10 of 11.</strong> Previous: <a href="/posts/sdlc-chain-09-delivery">Merged Code Is Not in Service Yet</a> · Next: <a href="/posts/sdlc-chain-11-measure">Measure What Is Missing Too</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Une vidéo ne remplace pas une qualification",
  description: "Une démonstration fluide peut tourner entièrement sur de fausses réponses. Ce qu'un film établit, ce qu'il n'établit pas, et pourquoi la validation métier garde une signature humaine.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Nous savons produire une vidéo de démonstration d'une seule commande. Elle montre le vrai écran, branché sur des réponses inventées. C'est utile, à condition de l'écrire. <abbr title="Vérifier, sur une version précise, qu'un logiciel convient à l'usage prévu avant de le mettre en service.">Qualifier</abbr> demande une version figée, des services réels et quelqu'un qui accepte le résultat.</p></div>
<hr>
<p>Une vidéo fluide donne envie. L'écran répond, les étapes s'enchaînent, aucune erreur. On en oublie de demander ce qu'il y a derrière.</p>
<p>Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, une commande régénère le film de l'assistant de mise en service, sous-titres compris. L'écran est le vrai. Les services, eux, sont simulés.</p>
<h2>Ce que le film établit</h2>
<p>Il établit que le parcours existe et qu'on peut le rejouer à l'identique. C'est déjà beaucoup pour former quelqu'un ou présenter une fonction.</p>
<p>Il contient aussi des vérifications. Si l'écran a trop changé pour que le film reste juste, l'enregistrement échoue. On ne diffuse donc pas une démonstration périmée sans le savoir.</p>
<svg viewBox="0 0 640 368" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un film sur services simulés établit seulement le parcours à l’écran. La qualification doit aussi couvrir les services réels, les droits, les données reprises et l’état fermé." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">CE QUE CHACUN ÉTABLIT</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Le film couvre une ligne sur cinq.</text>
<text x="400" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" text-anchor="middle" opacity="0.55">LE FILM</text>
<text x="536" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" text-anchor="middle" opacity="0.55">LA QUALIFICATION</text>
<rect x="32" y="128" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="151" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Le parcours à l’écran</text>
<path d="M394 146 L399 151 L407 140" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 146 L535 151 L543 140" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="172" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="195" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Les services réels</text>
<path d="M395 185 L405 195 M405 185 L395 195" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 190 L535 195 L543 184" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="216" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="239" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Les droits de chacun</text>
<path d="M395 229 L405 239 M405 229 L395 239" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 234 L535 239 L543 228" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="260" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="283" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">Les données reprises</text>
<path d="M395 273 L405 283 M405 273 L395 283" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 278 L535 283 L543 272" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="304" width="576" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="48" y="327" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">L’état fermé</text>
<path d="M395 317 L405 327 M405 317 L395 327" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M530 322 L535 327 L543 316" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
<svg viewBox="0 0 320 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un film sur services simulés établit seulement le parcours à l’écran. La qualification doit aussi couvrir les services réels, les droits, les données reprises et l’état fermé." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">CE QUE ÇA ÉTABLIT</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Le film couvre</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">une ligne sur 5.</text>
<text x="204" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" text-anchor="middle" opacity="0.55">FILM</text>
<text x="270" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" text-anchor="middle" opacity="0.55">QUALIF.</text>
<rect x="16" y="148" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="171" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Le parcours à l’écran</text>
<path d="M204 166 L209 171 L217 160" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 166 L271 171 L279 160" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="192" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="215" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Les services réels</text>
<path d="M205 205 L215 215 M215 205 L205 215" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 210 L271 215 L279 204" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="236" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="259" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Les droits de chacun</text>
<path d="M205 249 L215 259 M215 249 L205 259" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 254 L271 259 L279 248" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="280" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="303" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">Les données reprises</text>
<path d="M205 293 L215 303 M215 293 L205 303" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 298 L271 303 L279 292" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="16" y="324" width="288" height="36" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="26" y="347" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13">L’état fermé</text>
<path d="M205 337 L215 347 M215 337 L205 347" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
<path d="M266 342 L271 347 L279 336" fill="none" stroke="currentColor" stroke-opacity="0.9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
<p>Le danger vient du mot qu'on met dessus. « Démonstration » est exact. « Validé » serait faux.</p>
<blockquote><p>Une démonstration montre que l'on sait raconter le parcours. Une qualification montre que l'on peut s'y fier.</p></blockquote>
<h2>Ce qu'une qualification demande</h2>
<ol>
<li><strong>Une version figée.</strong> On ne qualifie pas une cible mobile.</li>
<li><strong>L'état des <abbr title="Feature flag : réglage qui ouvre ou ferme une fonction déjà présente dans le logiciel installé.">interrupteurs</abbr>.</strong> Ouvrir une fonction après coup, c'est qualifier autre chose.</li>
<li><strong>Les deux états testés.</strong> Fermée, la fonction ne doit rien changer à ce qui marchait.</li>
<li><strong>Des données qui dérangent.</strong> Inventées, mais avec les homonymes, les dates impossibles et les dossiers incomplets.</li>
<li><strong>Un nom.</strong> Quelqu'un accepte le résultat et ses limites.</li>
</ol>
<h2>Qui fait quoi</h2>
<p>Les scénarios répétables reviennent aux machines. Faire cliquer un humain cent fois au même endroit produit surtout de la fatigue.</p>
<p>Le jugement ne se délègue pas aussi facilement. Un <abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> peut comparer un résultat à une règle écrite. Il ignore les habitudes d'un bureau des admissions, si personne ne les a notées.</p>
<p>L'approbation d'une fusion ne règle pas non plus la question. Elle dit que le code est acceptable. Elle ne dit rien de l'usage.</p>
<h2>Où nous en sommes</h2>
<p>C'est l'étape la moins avancée de la chaîne. Les parcours automatisés existent, les environnements aussi. Le passage entre « tout est vert » et « un établissement s'en sert » reste largement manuel.</p>
<p>Les premiers tests chez un établissement diront quels scénarios méritent d'être automatisés. Le décider avant serait deviner.</p>
<h2>Ce qui reste aux humains</h2>
<p>Accepter. C'est une décision, avec des conséquences pour des soignants et des patients. Elle doit pouvoir être expliquée par la personne qui l'a prise.</p>
<p>Et nommer honnêtement ce que l'on a sous les yeux. Si je n'ai qu'un film, j'écris « film ».</p>
<hr>
<p><strong>La série, étape 10 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-09-delivery">Le code fusionné n'est pas encore en service</a> · Suivant : <a href="/posts/sdlc-chain-11-measure">Mesurer ce qui manque aussi</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
