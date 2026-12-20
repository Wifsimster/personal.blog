import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'handoverism',
  date: '2026-12-20',
  tags: ['AI', 'Opinion', 'Analysis'],
  draft: true
}

const englishContent: PostContent = {
  title: 'Handoverism: Should We Hand AI the Keys?',
  description: 'A debate born this autumn among AI safety writers: giving political power to aligned AIs. Scott Alexander\'s five visions, the rebuttal from Goldstein and Salib, the cold water from Semafor, and the one number worth ignoring.',
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Handoverism is not an organized movement. It is a position, defended in October 2026 by <abbr title="Scott Alexander: psychiatrist and essayist, author of the Astral Codex Ten blog">Scott Alexander</abbr>: human interests might be better served if aligned AIs held the controls. He lays out five versions, from an AI army loyal to the ballot box up to an AI "God". His critics answer that nobody can check whether an AI is aligned, and that no single future is best for everyone. The debate is serious. Its timeline has no evidence behind it.</p></div>
<hr>
<p>A few weeks ago, I had never seen the word. Then came an essay, a rebuttal and a newspaper column, all within two months.</p>
<p>The word sounds like handing your work to an AI. It means something else: handing it power.</p>
<p>And it is not a movement. There is no organization and no manifesto. There is a position, and the argument it started.</p>

<h2>Where the word comes from</h2>
<p>On 20 October 2026, Scott Alexander publishes "Against Against Handover" on <abbr title="Astral Codex Ten: Scott Alexander's newsletter, widely read in the AI safety community">Astral Codex Ten</abbr>. He is answering a fear that circulates in <abbr title="AI safety: the research field that tries to keep AI systems from causing harm">AI safety</abbr> circles: <abbr title="AI successionism: the view that AIs may replace humanity, with no particular concern for human interests">successionism</abbr>.</p>
<p>Successionism accepts that AIs may replace us. Handoverism rejects that. In Alexander's words, humans should put their own interests first, "but those interests may be well-served by having aligned AIs in positions of control."</p>
<p>The human stays the goal. Only the hand on the wheel changes.</p>
<p>He writes that some people in AI safety, himself included, find the position plausible. He does not claim to have invented the word. None of the sources I read says who did.</p>
<p>The word also changes meaning depending on who uses it:</p>
<ul>
<li><strong>For Alexander</strong>, it is a position: aligned AIs in charge, for our benefit.</li>
<li><strong>For <abbr title="Reed Albergotti: technology editor at Semafor">Reed Albergotti</abbr></strong> at <abbr title="Semafor: American news outlet founded in 2022">Semafor</abbr>, it is a period: the moment when it no longer makes sense for humans to make decisions.</li>
<li><strong>For <abbr title="Simon Goldstein: philosopher at the University of Hong Kong">Simon Goldstein</abbr> and <abbr title="Peter N. Salib: law professor at the University of Houston">Peter Salib</abbr></strong>, it is an act: "the permanent or irrevocable delegation of power to AIs to decide most or all important societal questions."</li>
</ul>
<p>The third definition adds the word the others leave out: irrevocable. Much of the dispute hangs on it.</p>

<h2>The five visions</h2>
<p>Alexander starts from a simple premise. We already accept automating the people who provide us a service. The state is one of those services. So why should the person at its head be spared?</p>
<blockquote><p>If every service provider can be automated, the head of state has no special claim to be the exception.</p></blockquote>
<p>From there, he lays out five visions, weakest first. The diagram carries them.</p>
<svg viewBox="0 0 640 490" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A ladder of delegation to AI. At the bottom, everyday delegation such as calendars or shopping stays reversible. Above a line, Scott Alexander's five visions hand over more and more power: Kemalist AI, President Claude, Parliament of Angels, Night Watchman, then God. Goldstein and Salib draw the border where delegation becomes irrevocable." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">FIVE VISIONS AND ONE LINE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Where handover begins.</text>
<text x="32" y="122" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">God</text>
<text x="32" y="140" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">“arrange the universe as you see fit”</text>
<rect x="340" y="110" width="268" height="28" rx="6" fill="currentColor" fill-opacity="0.42" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="168" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Night Watchman</text>
<text x="32" y="186" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">guards everyone’s right to leave</text>
<rect x="340" y="156" width="210" height="28" rx="6" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="214" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Parliament of Angels</text>
<text x="32" y="232" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">your AI votes on your behalf</text>
<rect x="340" y="202" width="160" height="28" rx="6" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="260" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">President Claude</text>
<text x="32" y="278" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">an AI elected head of state</text>
<rect x="340" y="248" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="306" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Kemalist AI</text>
<text x="32" y="324" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">an AI army loyal to democracy</text>
<rect x="340" y="294" width="70" height="28" rx="6" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="32" y1="344" x2="608" y2="344" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="5 5" stroke-linecap="round"></line>
<text x="32" y="366" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8">Above: handing over power. Below: delegating.</text>
<text x="32" y="398" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Everyday delegation</text>
<text x="32" y="416" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">calendar, shopping: reversible</text>
<rect x="340" y="386" width="30" height="28" rx="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="446" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Bar length: share of decisions given away, illustrative only.</text>
<text x="32" y="466" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Visions: Alexander, Oct 2026. Line: Goldstein and Salib, Dec 2026.</text>
</svg>
<svg viewBox="0 0 320 664" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A ladder of delegation to AI. At the bottom, everyday delegation such as calendars or shopping stays reversible. Above a line, Scott Alexander's five visions hand over more and more power: Kemalist AI, President Claude, Parliament of Angels, Night Watchman, then God. Goldstein and Salib draw the border where delegation becomes irrevocable." class="diagram-svg diagram-narrow">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">FIVE VISIONS</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Where handover</text>
<text x="32" y="106" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">begins.</text>
<text x="32" y="152" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">God</text>
<text x="32" y="170" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">“arrange the universe as you see fit”</text>
<rect x="32" y="178" width="256" height="14" rx="6" fill="currentColor" fill-opacity="0.42" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="214" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Night Watchman</text>
<text x="32" y="232" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">guards everyone’s right to leave</text>
<rect x="32" y="240" width="201" height="14" rx="6" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="276" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Parliament of Angels</text>
<text x="32" y="294" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">your AI votes on your behalf</text>
<rect x="32" y="302" width="153" height="14" rx="6" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="338" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">President Claude</text>
<text x="32" y="356" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">an AI elected head of state</text>
<rect x="32" y="364" width="105" height="14" rx="6" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="400" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Kemalist AI</text>
<text x="32" y="418" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">an AI army loyal to democracy</text>
<rect x="32" y="426" width="67" height="14" rx="6" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="32" y1="462" x2="288" y2="462" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="5 5" stroke-linecap="round"></line>
<text x="32" y="484" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8">Above: handing over power.</text>
<text x="32" y="502" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8">Below: delegating.</text>
<text x="32" y="536" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Everyday delegation</text>
<text x="32" y="554" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">calendar, shopping: reversible</text>
<rect x="32" y="562" width="28" height="14" rx="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="606" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Bar length: illustrative,</text>
<text x="32" y="624" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">not a measurement.</text>
<text x="32" y="642" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Alexander; Goldstein and Salib.</text>
</svg>
<p>The <abbr title="Kemalism: the founding doctrine of modern Turkey under Mustafa Kemal Atatürk, where the army stood guard over the republic">Kemalist</abbr> AI changes the least. AI soldiers and workers serve democracy rather than any one person. The <abbr title="Night-watchman state: the minimal state of libertarian thought, limited to protecting rights">Night Watchman</abbr> is a minimal superintelligence. It protects each community's sovereignty and everyone's right to leave.</p>
<p>The last vision closes the loop. If one of the first four were better, he argues, a godlike AI would easily figure that out.</p>
<p>Two things are easy to miss in summaries. He ranks the visions, he does not endorse them all. And the whole structure rests on one word: aligned.</p>

<h2>The rebuttal</h2>
<p>The cold water comes first, from the press. On 20 November, Albergotti calls the handover a bad talking point for the industry. His core line: "There's no evidence we're on the verge of a handover or anything remotely like it."</p>
<p>According to Semafor, <abbr title="Sam Altman: CEO of OpenAI">Sam Altman</abbr> thinks AI companies should do everything they can to avoid it. In his good scenario, humans would end up a little like pets.</p>
<p>In December, in <abbr title="Asterisk: American magazine of essays on science and policy">Asterisk</abbr>, Goldstein and Salib reply point by point. Their opening is blunt: "We are against handing off."</p>
<p>They take apart three arguments from the other side: the risk of an AI coup, the moral superiority of a future AI, and humanity's record of atrocities. Then they raise three objections:</p>
<ul>
<li><strong>Politics is compromise.</strong> There may be no single best future to optimize.</li>
<li><strong>Alignment cannot be checked.</strong> Nobody can verify that an AI is fully aligned.</li>
<li><strong>The Night Watchman is already a handover.</strong> A partial one, which replaces the institutions democracy uses to decide its own rules.</li>
</ul>
<p>Their alternative is cooperation. Liberal democracy stays. AIs get legal rights and duties. Their share of the vote is capped.</p>
<p>They also grant one thing. Humans already hand AIs many everyday decisions, like a meeting time or a pair of earbuds. In their view, that modest delegation is good in most cases. Their line falls further up, where the handover can no longer be undone.</p>
<blockquote><p>What they fear is a citizen whose only role left is to assume the machine got the math right.</p></blockquote>

<h2>The number going around</h2>
<p>On 11 November, <abbr title="Ruxandra Teslo: geneticist and essayist">Ruxandra Teslo</abbr> publishes "Handing over humanity". On X, she describes handoverism as a vision of permanent disempowerment that is "surprisingly common".</p>
<p>A French blog, syskb, attributes a figure to her: 30 to 40 % of AI safety people outside the labs would hold some version of it, more inside. I could not read her essay. Its method is unknown, and she reportedly calls the estimate uncertain herself.</p>
<p>Forget the percentage. Keep the observation: someone who knows the field finds the position more widespread than it looks.</p>

<h2>What the debate does not settle</h2>
<p>Both camps agree on more than it seems. They still leave several questions open.</p>
<ul>
<li><strong>How to check alignment.</strong> Alexander's case assumes it. His critics say it cannot be verified. No one has a test.</li>
<li><strong>Aligned with whom.</strong> Democracy, the individual, a constitution? Each vision gives a different answer, and none says who arbitrates.</li>
<li><strong>The way back.</strong> A delegation stays a delegation as long as it can be revoked. Nobody explains how to take back power from an AI that governs better than we do.</li>
<li><strong>The slide.</strong> syskb proposes the idea of a "creeping handover": power transferred one convenience at a time, with no single decision to point to. That is one blog's hypothesis, not a finding.</li>
<li><strong>The timeline.</strong> Every essay discusses a superintelligence that does not exist. Albergotti is right on this point at least.</li>
</ul>
<p>What stays with humans, in every camp, is the same thing: deciding what counts as a good future, and accepting to share it with people who disagree.</p>

<h2>To follow the debate yourself</h2>
<ol>
<li>Read Alexander in full, not the summaries. The visions are graded, and the strawman is easy.</li>
<li>Read Goldstein and Salib right after. They answer him directly.</li>
<li>Read Albergotti for distance. His piece is short.</li>
<li>Faced with any handover proposal, ask three questions. What is being handed over? Can it be taken back? Who checks the alignment?</li>
<li>Ignore any percentage that comes without its method.</li>
</ol>

<hr>
<h2>Sources</h2>
<ul>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.astralcodexten.com/p/against-against-handover">Scott Alexander, "Against Against Handover", Astral Codex Ten (20 October 2026)</a>: the definition and the five visions. An essay of ideas, with no data, and that is how it presents itself.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://asteriskmag.com/issues/16/against-against-against-handover">Simon Goldstein and Peter N. Salib, "Against 'Against Handover'", Asterisk (December 2026)</a>: the strictest definition and the main counter-arguments. Two academics, a philosopher and a lawyer. The figures they relay from other authors have no stated basis.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.semafor.com/article/11/20/2026/silicon-valley-should-ditch-the-handover-talking-point">Reed Albergotti, "Silicon Valley should ditch the 'handover' talking point", Semafor (20 November 2026)</a>: the press view, with no figures. Sam Altman's position is reported there, not quoted from him directly.</li>
<li>Ruxandra Teslo, "Handing over humanity" (11 November 2026): not read, the page would not load. Only her post on X and the figure relayed by syskb are cited, with their caveats.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://syskb.com/handoverism-ia-passation-rampante/">Ozanne Cadet, "Handoverism", syskb (19 December 2026)</a>: a French write-up and the source of the "creeping handover". Useful as a map. Its attributions must be checked against the originals: some do not hold up.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: 'Handoverisme : faut-il confier les clés à l\'IA ?',
  description: 'Un débat né cet automne chez les chercheurs en sûreté de l\'IA : remettre le pouvoir politique à des IA alignées. Les cinq visions de Scott Alexander, la réponse de Goldstein et Salib, le recul de Semafor et le chiffre à laisser de côté.',
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Le handoverisme n'est pas un mouvement organisé. C'est une position, défendue en octobre 2026 par <abbr title="Scott Alexander : psychiatre et essayiste, auteur du blog Astral Codex Ten">Scott Alexander</abbr> : nos intérêts pourraient être mieux servis si des IA alignées tenaient les commandes. Il la décline en cinq visions, d'une armée d'IA loyale aux urnes jusqu'à une IA « Dieu ». Ses contradicteurs répondent qu'on ne sait pas vérifier qu'une IA est alignée. Ils ajoutent qu'aucun avenir n'est le meilleur pour tout le monde. Le débat est sérieux. Son calendrier, lui, ne repose sur aucune preuve.</p></div>
<hr>
<p>Il y a quelques semaines, je ne connaissais pas le mot. Puis sont venus un essai, une réponse et une chronique de presse, en deux mois.</p>
<p>Le mot fait penser à confier son travail à l'IA. Il parle d'autre chose : lui confier le pouvoir.</p>
<p>Et ce n'est pas un mouvement. Il n'y a ni organisation ni manifeste. Il y a une position, et la dispute qu'elle a lancée.</p>

<h2>D'où vient le mot</h2>
<p>Le 20 octobre 2026, Scott Alexander publie « Against Against Handover » sur <abbr title="Astral Codex Ten : la newsletter de Scott Alexander, très lue dans le milieu de la sûreté de l'IA">Astral Codex Ten</abbr>. Il répond à une crainte qui circule chez les chercheurs en <abbr title="Sûreté de l'IA (AI safety) : le champ de recherche qui cherche à empêcher les systèmes d'IA de causer des dommages">sûreté de l'IA</abbr> : le <abbr title="Successionnisme : l'idée que les IA pourraient remplacer l'humanité, sans souci particulier pour les intérêts humains">successionnisme</abbr>.</p>
<p>Le successionnisme accepte que les IA nous remplacent. Le handoverisme refuse cela. Selon Alexander, les humains doivent faire passer leurs intérêts d'abord. Mais ces intérêts pourraient être bien servis par des IA alignées aux postes de commande.</p>
<p>L'humain reste le but. Seule la main sur le volant change.</p>
<p>Il écrit que certains chercheurs en sûreté, lui compris, jugent cette position plausible. Il ne revendique pas le mot. Aucune des sources que j'ai lues ne dit qui l'a inventé.</p>
<p>Le mot change aussi de sens selon qui l'emploie :</p>
<ul>
<li><strong>Pour Alexander</strong>, c'est une position : des IA alignées aux commandes, à notre service.</li>
<li><strong>Pour <abbr title="Reed Albergotti : rédacteur technologie chez Semafor">Reed Albergotti</abbr></strong>, chez <abbr title="Semafor : média d'information américain fondé en 2022">Semafor</abbr>, c'est une période : le moment où il n'a plus de sens que les humains décident.</li>
<li><strong>Pour <abbr title="Simon Goldstein : philosophe à l'université de Hong Kong">Simon Goldstein</abbr> et <abbr title="Peter N. Salib : professeur de droit à l'université de Houston">Peter Salib</abbr></strong>, c'est un acte : la délégation « permanente ou irrévocable » aux IA du pouvoir de trancher la plupart des grandes questions de société.</li>
</ul>
<p>La troisième définition ajoute le mot que les autres oublient : irrévocable. Une bonne part de la dispute tient à lui.</p>

<h2>Les cinq visions</h2>
<p>Alexander part d'une prémisse simple. Nous acceptons déjà d'automatiser ceux qui nous rendent un service. L'État est l'un de ces services. Pourquoi épargner la personne qui le dirige ?</p>
<blockquote><p>Si l'on peut automatiser tous les prestataires, le chef de l'État n'a aucune raison d'être l'exception.</p></blockquote>
<p>De là, il déroule cinq visions, de la plus faible à la plus forte. Le schéma les porte.</p>
<svg viewBox="0 0 640 490" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Échelle de la délégation à l'IA. En bas, la délégation ordinaire, comme l'agenda ou les achats, reste réversible. Au-dessus d'une ligne, les cinq visions de Scott Alexander confient de plus en plus de pouvoir : IA kémaliste, Président Claude, Parlement des anges, Veilleur de nuit, puis Dieu. Goldstein et Salib placent la frontière là où la délégation devient irrévocable." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">CINQ VISIONS ET UNE LIGNE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Où commence le handover.</text>
<text x="32" y="122" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Dieu</text>
<text x="32" y="140" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">« arrange l’univers à ta guise »</text>
<rect x="340" y="110" width="268" height="28" rx="6" fill="currentColor" fill-opacity="0.42" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="168" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Veilleur de nuit</text>
<text x="32" y="186" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">protège le droit de partir</text>
<rect x="340" y="156" width="210" height="28" rx="6" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="214" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Parlement des anges</text>
<text x="32" y="232" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">votre IA vote à votre place</text>
<rect x="340" y="202" width="160" height="28" rx="6" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="260" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Président Claude</text>
<text x="32" y="278" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">une IA élue chef d’État</text>
<rect x="340" y="248" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="306" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">IA kémaliste</text>
<text x="32" y="324" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">armée IA loyale à la démocratie</text>
<rect x="340" y="294" width="70" height="28" rx="6" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="32" y1="344" x2="608" y2="344" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="5 5" stroke-linecap="round"></line>
<text x="32" y="366" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8">Au-dessus : remettre le pouvoir. En dessous : déléguer.</text>
<text x="32" y="398" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Délégation ordinaire</text>
<text x="32" y="416" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">agenda, achats : réversible</text>
<rect x="340" y="386" width="30" height="28" rx="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="446" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Barres : part des décisions confiées, ordre de grandeur illustratif.</text>
<text x="32" y="466" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Visions : Alexander, oct. 2026. Ligne : Goldstein et Salib, déc. 2026.</text>
</svg>
<svg viewBox="0 0 320 664" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Échelle de la délégation à l'IA. En bas, la délégation ordinaire, comme l'agenda ou les achats, reste réversible. Au-dessus d'une ligne, les cinq visions de Scott Alexander confient de plus en plus de pouvoir : IA kémaliste, Président Claude, Parlement des anges, Veilleur de nuit, puis Dieu. Goldstein et Salib placent la frontière là où la délégation devient irrévocable." class="diagram-svg diagram-narrow">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">CINQ VISIONS</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Où commence</text>
<text x="32" y="106" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">le handover.</text>
<text x="32" y="152" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Dieu</text>
<text x="32" y="170" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">« arrange l’univers à ta guise »</text>
<rect x="32" y="178" width="256" height="14" rx="6" fill="currentColor" fill-opacity="0.42" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="214" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Veilleur de nuit</text>
<text x="32" y="232" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">protège le droit de partir</text>
<rect x="32" y="240" width="201" height="14" rx="6" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="276" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Parlement des anges</text>
<text x="32" y="294" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">votre IA vote à votre place</text>
<rect x="32" y="302" width="153" height="14" rx="6" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="338" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Président Claude</text>
<text x="32" y="356" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">une IA élue chef d’État</text>
<rect x="32" y="364" width="105" height="14" rx="6" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="400" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">IA kémaliste</text>
<text x="32" y="418" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">armée IA loyale à la démocratie</text>
<rect x="32" y="426" width="67" height="14" rx="6" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<line x1="32" y1="462" x2="288" y2="462" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="5 5" stroke-linecap="round"></line>
<text x="32" y="484" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8">Au-dessus : remettre le pouvoir.</text>
<text x="32" y="502" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8">En dessous : déléguer.</text>
<text x="32" y="536" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" font-weight="600">Délégation ordinaire</text>
<text x="32" y="554" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">agenda, achats : réversible</text>
<rect x="32" y="562" width="28" height="14" rx="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="32" y="606" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Barres : ordre de grandeur</text>
<text x="32" y="624" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">illustratif, pas une mesure.</text>
<text x="32" y="642" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Alexander ; Goldstein et Salib.</text>
</svg>
<p>L'IA <abbr title="Kémalisme : doctrine fondatrice de la Turquie moderne sous Mustafa Kemal Atatürk, où l'armée se posait en gardienne de la république">kémaliste</abbr> change le moins de choses. Des soldats et des ouvriers IA servent la démocratie, pas une personne. Le <abbr title="État veilleur de nuit : l'État minimal de la pensée libertarienne, limité à la protection des droits">Veilleur de nuit</abbr> est une superintelligence minimale. Elle protège la souveraineté de chaque communauté et le droit de chacun à partir.</p>
<p>La dernière vision boucle le raisonnement. Si l'une des quatre premières était meilleure, une IA divine le verrait sans peine.</p>
<p>Deux choses échappent souvent aux résumés. Il classe les visions, il ne les endosse pas toutes. Et tout l'édifice repose sur un mot : alignée.</p>

<h2>La réponse</h2>
<p>La douche froide vient d'abord de la presse. Le 20 novembre, Albergotti juge le handover mauvais pour l'image du secteur. Sa phrase clé : rien n'indique que nous soyons à la veille d'un handover, ni de quoi que ce soit d'approchant.</p>
<p>Selon Semafor, <abbr title="Sam Altman : PDG d'OpenAI">Sam Altman</abbr> estime que les entreprises d'IA doivent tout faire pour l'éviter. Dans son scénario favorable, les humains finiraient un peu comme des animaux de compagnie.</p>
<p>En décembre, dans <abbr title="Asterisk : magazine américain d'essais sur la science et les politiques publiques">Asterisk</abbr>, Goldstein et Salib répondent point par point. Leur entrée en matière est nette : ils sont contre la remise du pouvoir.</p>
<p>Ils démontent trois arguments du camp d'en face : le risque d'un coup d'État des IA, la supériorité morale d'une IA future et le bilan des atrocités humaines. Puis ils posent trois objections :</p>
<ul>
<li><strong>La politique est un compromis.</strong> Il n'existe peut-être pas un meilleur avenir unique à optimiser.</li>
<li><strong>L'alignement ne se vérifie pas.</strong> Personne ne peut garantir qu'une IA est entièrement alignée.</li>
<li><strong>Le Veilleur de nuit est déjà un handover.</strong> Partiel, il remplace les institutions par lesquelles une démocratie fixe ses propres règles.</li>
</ul>
<p>Leur alternative est la coopération. La démocratie libérale reste. Les IA reçoivent des droits et des devoirs. Leur part des voix est plafonnée.</p>
<p>Ils concèdent aussi un point. Les humains confient déjà aux IA beaucoup de décisions ordinaires, comme l'heure d'une réunion ou le choix d'écouteurs. Selon eux, cette délégation modeste est bonne dans la plupart des cas. Leur ligne passe plus haut, là où la remise ne peut plus être annulée.</p>
<blockquote><p>Ce qu'ils redoutent, c'est un citoyen dont le seul rôle serait de supposer que la machine a bien fait ses calculs.</p></blockquote>

<h2>Le chiffre qui circule</h2>
<p>Le 11 novembre, <abbr title="Ruxandra Teslo : généticienne et essayiste">Ruxandra Teslo</abbr> publie « Handing over humanity ». Sur X, elle présente le handoverisme comme une vision de dépossession permanente, « étonnamment répandue ».</p>
<p>Un blog français, syskb, lui attribue un chiffre : 30 à 40 % des chercheurs en sûreté hors des laboratoires en défendraient une variante, davantage à l'intérieur. Je n'ai pas pu lire son essai. La méthode est inconnue, et elle jugerait elle-même l'estimation incertaine.</p>
<p>Oubliez le pourcentage. Retenez le constat : une personne qui connaît le milieu trouve la position plus répandue qu'il n'y paraît.</p>

<h2>Ce que le débat ne tranche pas</h2>
<p>Les deux camps s'accordent sur plus de choses qu'il n'y paraît. Ils laissent pourtant plusieurs questions ouvertes.</p>
<ul>
<li><strong>Comment vérifier l'alignement.</strong> Alexander le suppose. Ses contradicteurs le disent invérifiable. Personne n'a de test.</li>
<li><strong>Alignée sur qui.</strong> La démocratie, l'individu, une constitution ? Chaque vision répond autrement, et aucune ne dit qui arbitre.</li>
<li><strong>Le retour en arrière.</strong> Une délégation reste une délégation tant qu'on peut la révoquer. Personne n'explique comment reprendre le pouvoir à une IA qui gouverne mieux que nous.</li>
<li><strong>La pente.</strong> syskb propose l'idée d'un « handover rampant » : un pouvoir transféré une commodité après l'autre, sans décision unique à pointer. C'est l'hypothèse d'un blog, pas un constat.</li>
<li><strong>Le calendrier.</strong> Tous ces essais discutent d'une superintelligence qui n'existe pas. Sur ce point au moins, Albergotti a raison.</li>
</ul>
<p>Ce qui reste aux humains, dans tous les camps, est la même chose : décider de ce qu'est un bon avenir, et accepter de le partager avec ceux qui ne sont pas d'accord.</p>

<h2>Pour suivre le débat soi-même</h2>
<ol>
<li>Lire Alexander en entier, pas les résumés. Les visions sont graduées, et la caricature est facile.</li>
<li>Lire Goldstein et Salib juste après. Ils lui répondent directement.</li>
<li>Lire Albergotti pour prendre du recul. Son texte est court.</li>
<li>Devant toute proposition de handover, poser trois questions. Qu'est-ce qui est confié ? Peut-on le reprendre ? Qui vérifie l'alignement ?</li>
<li>Ignorer tout pourcentage livré sans sa méthode.</li>
</ol>

<hr>
<h2>Sources</h2>
<ul>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.astralcodexten.com/p/against-against-handover">Scott Alexander, « Against Against Handover », Astral Codex Ten (20 octobre 2026)</a> : la définition et les cinq visions. Un essai d'idées, sans données, et il se présente comme tel.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://asteriskmag.com/issues/16/against-against-against-handover">Simon Goldstein et Peter N. Salib, « Against "Against Handover" », Asterisk (décembre 2026)</a> : la définition la plus stricte et les principaux contre-arguments. Deux universitaires, un philosophe et un juriste. Les chiffres qu'ils relaient d'autres auteurs n'ont pas de base indiquée.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.semafor.com/article/11/20/2026/silicon-valley-should-ditch-the-handover-talking-point">Reed Albergotti, « Silicon Valley should ditch the 'handover' talking point », Semafor (20 novembre 2026)</a> : le regard de la presse, sans chiffres. La position de Sam Altman y est rapportée, pas citée de sa bouche.</li>
<li>Ruxandra Teslo, « Handing over humanity » (11 novembre 2026) : non lu, la page ne s'est pas chargée. Seuls son message sur X et le chiffre relayé par syskb sont cités, avec leurs réserves.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://syskb.com/handoverism-ia-passation-rampante/">Ozanne Cadet, « Handoverism », syskb (19 décembre 2026)</a> : une synthèse en français et l'origine du « handover rampant ». Utile comme carte. Ses attributions sont à vérifier sur les originaux : certaines ne tiennent pas.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
