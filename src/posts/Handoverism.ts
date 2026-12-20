import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'handoverism',
  date: '2026-12-20',
  tags: ['AI', 'Opinion', 'Work']
}

const englishContent: PostContent = {
  title: "Handoverism: The Handover Nobody Decides",
  description: "Handoverism was coined in an AI safety debate about giving power to aligned AIs. I can't settle 2040. I can show how a team already hands work over without ever deciding to, one comfort at a time. And the four tests I use to keep delegation from turning into a handover.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Handoverism is a position that surfaced this autumn among AI safety writers: human interests might be better served if aligned AIs held the controls. Its critics draw the line where delegation can no longer be undone. The whole debate is about a superintelligence that does not exist yet. The mechanism it describes already exists, at a much smaller scale. A team never hands anything over in one go. It stops reading, then stops understanding, then forgets how to do the work. I delegate a great deal to agents. To keep it delegation, I hold myself to four tests. Someone decided it. The scope is written down. We can take it back. A name answers for it.</p></div>
<hr>
<p>Have you heard of handoverism?</p>
<p>Neither had I, until this morning. I came across it in a podcast today. Behind it sit an essay, a rebuttal and a newspaper column, all from the past two months. The word sounds like handing your work to an AI. Where it was coined, it means something bigger: handing it power.</p>
<p>I cannot settle that debate. I do know its small-scale version, though. I work next to it every day, in a team that builds regulated healthcare software with agents.</p>

<h2>The debate, in four names</h2>
<p>On 20 October 2026, <abbr title="Scott Alexander: psychiatrist and essayist, author of the Astral Codex Ten blog">Scott Alexander</abbr> publishes "Against Against Handover". His claim: humans should put their own interests first, but those interests may be well served by aligned AIs in positions of control.</p>
<p>The human stays the goal. Only the hand on the wheel changes.</p>
<p>He lays out five visions, from an AI army loyal to the ballot box up to an AI "God".</p>
<p>In December, in <abbr title="Asterisk: American magazine of essays on science and policy">Asterisk</abbr>, <abbr title="Simon Goldstein: philosopher at the University of Hong Kong">Simon Goldstein</abbr> and <abbr title="Peter N. Salib: law professor at the University of Houston">Peter Salib</abbr> push back. To them, a handover is "the permanent or irrevocable delegation of power" over society's big questions. Their main objection: nobody can verify that an AI is aligned.</p>
<p>They grant one point: letting an AI schedule a meeting is fine in most cases. Their red line sits higher, where there is no way back.</p>
<p>In between, <abbr title="Reed Albergotti: technology editor at Semafor">Reed Albergotti</abbr> poured cold water on the whole thing in <abbr title="Semafor: American news outlet founded in 2022">Semafor</abbr>: "There's no evidence we're on the verge of a handover or anything remotely like it." On timing, he is right.</p>
<p>That leaves one number. A blog attributes to <abbr title="Ruxandra Teslo: geneticist and essayist">Ruxandra Teslo</abbr> an estimate that 30 to 40 % of AI safety researchers outside the labs hold some version of the view. The method is unknown, and I could not read her essay. Forget the percentage.</p>

<h2>The handover nobody decides</h2>
<p>One idea in this debate stopped me more than the five visions did. A French blog, syskb, calls it the "creeping handover": power transferred one convenience at a time, with no single decision anyone can point to.</p>
<p>For a civilization, that is a hypothesis. For a software team, it is a mechanism I can watch at work.</p>
<p>I delegate a lot. On my team, code review is overwhelmingly agents reviewing agents. I no longer read diffs line by line. I am not nostalgic for the old job.</p>
<p>But I know the slope. It goes in three stages, and none of them is ever put to a vote.</p>
<svg viewBox="0 0 640 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The creeping handover happens in three steps, none of them decided: we stop reading, then we stop understanding, then we can no longer redo the work. It starts as delegation and ends as a handover." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">THE CREEPING HANDOVER</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Three slips, no vote.</text>
<path d="M32 210 H224 V280 H416 V350 H608 V380 H32 Z" fill="currentColor" fill-opacity="0.07"></path>
<path d="M32 210 H224 V280 H416 V350 H608" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="110" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M40 130 Q52 120 64 130 Q52 140 40 130 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="52" cy="130" r="3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></circle><line x1="41" y1="141" x2="63" y2="119" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="32" y="176" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">We stop reading</text>
<text x="32" y="196" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">the output looks clean</text>
<rect x="238" y="180" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M254 205 C254 201 249 199 249 194 A9 9 0 0 1 267 194 C267 199 262 201 262 205 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="254" y1="209" x2="262" y2="209" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="247" y1="211" x2="269" y2="189" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="238" y="246" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">We stop understanding</text>
<text x="238" y="266" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">nobody can say why</text>
<rect x="430" y="250" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M459 265 A10 10 0 1 0 460 273" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M460 259 L460 266 L453 266" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="439" y1="281" x2="461" y2="259" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="430" y="316" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">We can’t redo it</text>
<text x="430" y="336" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">nobody sees the error</text>
<text x="46" y="238" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.7">delegation</text>
<text x="594" y="372" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700" text-anchor="end">handover</text>
<text x="32" y="412" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">None of these steps is ever decided. Each one feels comfortable.</text>
</svg>
<svg viewBox="0 0 320 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The creeping handover happens in three steps, none of them decided: we stop reading, then we stop understanding, then we can no longer redo the work. It starts as delegation and ends as a handover." class="diagram-svg diagram-narrow">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">THE CREEPING HANDOVER</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Three slips,</text>
<text x="32" y="106" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">no vote.</text>
<text x="32" y="146" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.7">delegation</text>
<rect x="32" y="162" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M40 182 Q52 172 64 182 Q52 192 40 182 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="52" cy="182" r="3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></circle><line x1="41" y1="193" x2="63" y2="171" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="84" y="178" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">We stop reading</text>
<text x="84" y="196" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">the output looks clean</text>
<path d="M52 210 V238 M46 232 L52 238 L58 232" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="246" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M48 271 C48 267 43 265 43 260 A9 9 0 0 1 61 260 C61 265 56 267 56 271 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="48" y1="275" x2="56" y2="275" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="41" y1="277" x2="63" y2="255" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="84" y="262" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">We stop understanding</text>
<text x="84" y="280" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">nobody can say why</text>
<path d="M52 294 V322 M46 316 L52 322 L58 316" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="330" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M61 345 A10 10 0 1 0 62 353" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M62 339 L62 346 L55 346" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="41" y1="361" x2="63" y2="339" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="84" y="346" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">We can’t redo it</text>
<text x="84" y="364" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">nobody sees the error</text>
<path d="M52 378 V406 M46 400 L52 406 L58 400" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="32" y="432" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700">handover</text>
<text x="32" y="466" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">No step is ever decided.</text>
<text x="32" y="484" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Each one feels comfortable.</text>
</svg>
<p>Each stage looks reasonable at the time. None of them sets off an alarm.</p>
<blockquote><p>No team votes for its own disempowerment. It slides into it, because every step feels comfortable.</p></blockquote>
<p>Two studies point the same way. A study accepted at <abbr title="Mining Software Repositories: a peer-reviewed software-engineering conference">MSR</abbr> 2026 found that reviewers rate agent-written proposals <em>more</em> favourably than human ones, even though they carry more redundant code. And in 2023, <abbr title="Neil Perry: Stanford researcher, first author of the study">Perry</abbr> and colleagues watched assisted developers write less secure code while feeling surer it was secure.</p>
<p>Plausible code lowers our guard. The more plausible it looks, the faster we slide.</p>

<h2>My view: knowledge has to move</h2>
<p>This slide is often called <abbr title="Cognitive debt: the growing gap between what a system does and what its humans understand of it">cognitive debt</abbr>. I don't see it as a fault to fix.</p>
<p>It exists because our knowledge no longer belongs where it used to be. Knowing every line of code is no longer our job. Agents are getting better fast. In my view, on that ground, they already outperform a human brain.</p>
<p>Soon, they will run without trouble on a local machine.</p>
<p>So the debt does not come from what we stopped knowing. It comes from the knowledge we have not moved yet: to the need, to the rules and their reasons, to judging the result. The risk starts when that knowledge has settled nowhere. The four tests are there to catch it.</p>

<h2>Delegating or handing over: four tests</h2>
<p>The word that matters in Goldstein and Salib's definition is "irrevocable". I bring it down to team size. A delegation stays a delegation as long as it passes four tests. Fail one, and it has already become a handover.</p>
<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four tests separate delegating from handing over: someone decided it, the scope is written, we can take it back, a name answers. Pass all four and it is a delegation. Fail just one, such as no longer being able to take it back, and it is already a handover." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">DELEGATE OR HAND OVER</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">One failure is enough.</text>
<rect x="32" y="100" width="138" height="150" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="101" cy="138" r="22" fill="currentColor" fill-opacity="0.1"></circle>
<rect x="91" y="130" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></rect><line x1="91" y1="136" x2="111" y2="136" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="96" y1="126" x2="96" y2="132" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="106" y1="126" x2="106" y2="132" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line>
<text x="101" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">Someone</text>
<text x="101" y="208" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">decided it</text>
<text x="101" y="234" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65" text-anchor="middle">who, and when?</text>
<circle cx="101" cy="290" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M96 290 L100 294 L107 286" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="101" cy="362" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M96 362 L100 366 L107 358" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="178" y="100" width="138" height="150" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="247" cy="138" r="22" fill="currentColor" fill-opacity="0.1"></circle>
<rect x="239" y="127" width="16" height="22" rx="2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></rect><line x1="243" y1="134" x2="251" y2="134" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="243" y1="139" x2="251" y2="139" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="243" y1="144" x2="248" y2="144" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line>
<text x="247" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">The scope</text>
<text x="247" y="208" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">is written</text>
<text x="247" y="234" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65" text-anchor="middle">and why?</text>
<circle cx="247" cy="290" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M242 290 L246 294 L253 286" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="247" cy="362" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M242 362 L246 366 L253 358" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="324" y="100" width="138" height="150" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="393" cy="138" r="22" fill="currentColor" fill-opacity="0.1"></circle>
<path d="M402 133 A10 10 0 1 0 403 141" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M403 127 L403 134 L396 134" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="393" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">We can</text>
<text x="393" y="208" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">take it back</text>
<text x="393" y="234" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65" text-anchor="middle">by hand?</text>
<circle cx="393" cy="290" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M388 290 L392 294 L399 286" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="393" cy="362" r="12" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.5"></circle><path d="M388.5 357.5 L397.5 366.5 M397.5 357.5 L388.5 366.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path>
<rect x="470" y="100" width="138" height="150" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="539" cy="138" r="22" fill="currentColor" fill-opacity="0.1"></circle>
<circle cx="539" cy="133" r="5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></circle><path d="M529 149 Q529 139 539 139 Q549 139 549 149" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="539" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">A name</text>
<text x="539" y="208" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">answers</text>
<text x="539" y="234" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65" text-anchor="middle">in two minutes?</text>
<circle cx="539" cy="290" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M534 290 L538 294 L545 286" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="539" cy="362" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M534 362 L538 366 L545 358" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="320" y="326" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8" text-anchor="middle">Four out of four: delegation</text>
<text x="320" y="398" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700" text-anchor="middle">Three out of four: already a handover</text>
</svg>
<svg viewBox="0 0 320 492" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four tests separate delegating from handing over: someone decided it, the scope is written, we can take it back, a name answers. Pass all four and it is a delegation. Fail just one, such as no longer being able to take it back, and it is already a handover." class="diagram-svg diagram-narrow">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">DELEGATE OR HAND OVER</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">One failure</text>
<text x="32" y="106" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">is enough.</text>
<rect x="32" y="132" width="256" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="48" y="148" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></rect><line x1="48" y1="154" x2="68" y2="154" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="53" y1="144" x2="53" y2="150" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="63" y1="144" x2="63" y2="150" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line>
<text x="86" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">Someone decided it</text>
<rect x="32" y="190" width="256" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="50" y="203" width="16" height="22" rx="2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></rect><line x1="54" y1="210" x2="62" y2="210" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="54" y1="215" x2="62" y2="215" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="54" y1="220" x2="59" y2="220" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line>
<text x="86" y="219" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">The scope is written</text>
<rect x="32" y="248" width="256" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M67 267 A10 10 0 1 0 68 275" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M68 261 L68 268 L61 268" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="86" y="277" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">We can take it back</text>
<rect x="32" y="306" width="256" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="58" cy="325" r="5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></circle><path d="M48 341 Q48 331 58 331 Q68 331 68 341" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="86" y="335" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">A name answers</text>
<circle cx="44" cy="376" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M39 376 L43 380 L50 372" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="74" cy="376" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M69 376 L73 380 L80 372" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="104" cy="376" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M99 376 L103 380 L110 372" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="134" cy="376" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M129 376 L133 380 L140 372" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="32" y="406" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8">delegation</text>
<circle cx="44" cy="436" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M39 436 L43 440 L50 432" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="74" cy="436" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M69 436 L73 440 L80 432" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="104" cy="436" r="12" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.5"></circle><path d="M99.5 431.5 L108.5 440.5 M108.5 431.5 L99.5 440.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path>
<circle cx="134" cy="436" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M129 436 L133 440 L140 432" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="32" y="468" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700">already a handover</text>
</svg>
<p><strong>Someone decided it.</strong> A delegation has an author and a date. A handover is something you notice afterwards, often during an incident.</p>
<p><strong>The scope is written down.</strong> On my project, 67 architecture decisions are on record, and every agent reads them before a structural change. What they mostly carry is the <em>reason</em> behind each rule. A written reason is what lets you argue with the rule later. Without it, you are just obeying the tool.</p>
<p><strong>We can take it back.</strong> This is the treacherous one. On paper, everything stays revocable: you can always switch the agent off. In practice, if nobody can do the work anymore, switching it off achieves nothing.</p>
<blockquote><p>A delegation you can no longer undo is a handover that has not noticed yet.</p></blockquote>
<p><strong>A name answers for it.</strong> "The AI got it wrong" is the sentence that gives everything else away. A tool answers for nothing. Once nobody can explain a deliverable in two minutes, nobody can really answer for it.</p>

<h2>What I keep in human hands</h2>
<p>On my project, one perimeter, and only one, is deliberately reserved for people. It is the surface reachable from outside the hospital's information system: the entry secret and destructive deletes. Review by someone other than the author is mandatory there.</p>
<p>A script could have replaced that review. We decided that kind of mistake should cost a conversation between two people.</p>
<p>Beyond that perimeter, I keep two things: legally binding decisions, the ones that commit a person, and security trade-offs. A model can prepare them. It cannot carry them.</p>
<p>My main worry is the newcomers. My team grew over the past six months, interns and apprentices included. They are learning the job with an agent beside them. They cannot know what they delegate, because they have never done it themselves.</p>
<p>For them, the third test fails on day one. The only rule I see holding: be able to explain a change before merging it. Nobody has to rewrite it or reread every line.</p>

<h2>What I don't know</h2>
<p><strong>Whether the big handover will happen.</strong> The essays argue about a superintelligence that does not exist. I have nothing to add about 2040, and I distrust anyone who claims otherwise.</p>
<p><strong>Whether the small version predicts the big one.</strong> A team is not a democracy. The parallel is an analogy, not a proof.</p>
<p><strong>Where my own team stands.</strong> I have no measure of our ability to take work back. I can count defects and the stage that catches them. I cannot count what we no longer know how to do.</p>
<p><strong>What Teslo actually argues.</strong> I have not read her essay. I only cite what circulates about it, with caveats.</p>

<h2>What still belongs to humans</h2>
<p>Deciding what gets delegated, and saying so out loud.</p>
<p>Keeping someone who can still do the work, so that taking it back stays possible.</p>
<p>Answering for what we ship. A deliverable commits somebody, and that somebody cannot be a model.</p>
<p>Disagreeing with the machine, and occasionally being right to.</p>
<p>Teaching newcomers the job, including the parts they will go on to delegate.</p>
<p>None of this justifies smaller teams. Cutting people because agents do the work removes the only capacity you have to take it back.</p>

<h2>What to do Monday morning</h2>
<ol>
<li><strong>List what your team delegated this week.</strong> What was actually delegated, not what you planned.</li>
<li><strong>Run every line through the four tests.</strong> Decided, written, reversible, owned. Failing a single test makes it a handover.</li>
<li><strong>Write down your human perimeter.</strong> Five lines at most: what no agent merges alone, and why.</li>
<li><strong>Run a take-back drill.</strong> Once per sprint, someone redoes a delegated task by hand. If nobody manages it, you know where you stand.</li>
<li><strong>Ban "the AI did it".</strong> Every deliverable carries the name of someone who can explain it in two minutes.</li>
</ol>
<p><strong>Read the rest of the series:</strong> <a target="_blank" rel="noopener noreferrer" href="/en/posts/quality-is-executed">Quality Isn't Read. It's Executed.</a> — the system that replaced reading diffs, and its one human perimeter. <a target="_blank" rel="noopener noreferrer" href="/en/posts/doctrine-as-code">Doctrine Compounds. Models Don't.</a> — why the reason behind a rule has to be written down. <a target="_blank" rel="noopener noreferrer" href="/en/posts/po-is-dead-judgment-is-not">The Backlog Was Never the Job</a> — who decides when the rule and the judgement disagree. <a target="_blank" rel="noopener noreferrer" href="/en/posts/agentic-ai-addiction">One More Prompt</a> — why my own sense of speed is not evidence. <a target="_blank" rel="noopener noreferrer" href="/en/posts/software-factory">Software Factory: Where the Word Comes From, and What We Do With It</a> — the whole line, and what stays human on it.</p>
<hr>
<h2>Sources</h2>
<ul>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.astralcodexten.com/p/against-against-handover">Scott Alexander, "Against Against Handover", Astral Codex Ten (20 October 2026)</a>: the definition and the five visions. An essay of ideas, with no data, and that is how it presents itself.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://asteriskmag.com/issues/16/against-against-against-handover">Simon Goldstein and Peter N. Salib, "Against 'Against Handover'", Asterisk (December 2026)</a>: the strictest definition, the alignment objection and the concession on everyday delegation. The figures they relay from other authors have no stated basis.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.semafor.com/article/11/20/2026/silicon-valley-should-ditch-the-handover-talking-point">Reed Albergotti, "Silicon Valley should ditch the 'handover' talking point", Semafor (20 November 2026)</a>: the press view on timing, with no figures.</li>
<li>Ruxandra Teslo, "Handing over humanity" (11 November 2026): not read, the page would not load. The 30-40 % figure comes from syskb, with no known method.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://syskb.com/handoverism-ia-passation-rampante/">Ozanne Cadet, "Handoverism", syskb (19 December 2026)</a>: the source of the "creeping handover". Useful as a map. Its attributions must be checked against the originals: some do not hold up.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/2601.21276">More Code, Less Reuse (MSR 2026)</a>: more redundant code in agent proposals, and reviewers who liked them better. Peer-reviewed, no vendor funding. Keep the direction of the effect, not a rate.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/2211.03622">Perry et al., Do Users Write More Insecure Code with AI Assistants? (ACM CCS 2023)</a>: less security, more confidence. 47 participants, lab setting, a model three generations old. Cite it for the mechanism, never as a current rate.</li>
<li>My project: the human perimeter, the 67 recorded decisions and how review is organized are described in <a target="_blank" rel="noopener noreferrer" href="/en/posts/quality-is-executed">Quality Isn't Read</a>. Internal, no links: the real project and its vendor are anonymized.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Handoverisme : la passation que personne ne décide",
  description: "Le handoverisme vient d'un débat de chercheurs en sûreté de l'IA : remettre le pouvoir à des IA alignées. Je ne sais pas trancher 2040. Je vois en revanche comment une équipe remet déjà son travail sans jamais le décider, une facilité après l'autre, et les quatre tests qui gardent une délégation du bon côté.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Le <abbr title="Handoverisme : de l'anglais handover, la passation. Position selon laquelle confier les commandes à des IA alignées pourrait servir les intérêts humains.">handoverisme</abbr> est une position née cet automne chez des auteurs de la <abbr title="Sûreté de l'IA (AI safety) : le champ de recherche qui cherche à empêcher les systèmes d'IA de causer des dommages">sûreté de l'IA</abbr> : nos intérêts seraient peut-être mieux servis par des IA <abbr title="IA alignée : IA dont les objectifs correspondent réellement à ceux que les humains lui ont fixés">alignées</abbr> aux commandes. Ses contradicteurs tracent la limite là où la délégation devient irrévocable. Ce débat porte sur une <abbr title="Superintelligence : IA hypothétique qui dépasserait les humains dans presque tous les domaines">superintelligence</abbr> qui n'existe pas. Le mécanisme qu'il décrit, lui, existe déjà en miniature. Dans une équipe, rien n'est remis d'un coup : on cesse de relire, puis de comprendre, puis de savoir refaire. Je délègue énormément aux <abbr title="Agents : IA qui mènent une tâche de bout en bout, par exemple écrire du code puis lancer les tests, au lieu de seulement répondre à une question">agents</abbr>. Pour que cela reste une délégation, je m'impose quatre tests. Quelqu'un l'a décidé. Le périmètre est écrit. On sait reprendre la main. Un nom répond.</p></div>
<hr>
<p>Vous connaissez le handoverisme ?</p>
<p>Moi non plus, jusqu'à ce matin. Je l'ai découvert aujourd'hui dans un podcast. Derrière lui, il y a un essai, une réponse et une chronique de presse, publiés en deux mois. Le mot vient de l'anglais <em>handover</em>, la passation. Il fait penser à confier son travail à l'IA. Là où il est né, il désigne autre chose : lui confier le pouvoir.</p>
<p>Je ne sais pas trancher ce débat-là. Je connais en revanche sa version miniature. Je la vois tous les jours, dans une équipe qui écrit un logiciel de santé <abbr title="Réglementé : soumis aux règles de conformité, de traçabilité et d'audit propres au secteur de la santé">réglementé</abbr> avec des agents.</p>

<h2>Le débat, en quatre noms</h2>
<p>Le 20 octobre 2026, <abbr title="Scott Alexander : psychiatre et essayiste, auteur du blog Astral Codex Ten">Scott Alexander</abbr> publie « Against Against Handover ». Sa thèse : les humains doivent défendre d'abord leurs propres intérêts, et des IA alignées aux commandes pourraient bien les servir.</p>
<p>L'humain reste le but. Seule la main sur le volant change.</p>
<p>Il décline cinq visions, d'une armée d'IA loyale aux urnes jusqu'à une IA « Dieu ».</p>
<p>En décembre, dans <abbr title="Asterisk : magazine américain d'essais sur la science et les politiques publiques">Asterisk</abbr>, <abbr title="Simon Goldstein : philosophe à l'université de Hong Kong">Simon Goldstein</abbr> et <abbr title="Peter N. Salib : professeur de droit à l'université de Houston">Peter Salib</abbr> lui répondent. Pour eux, la passation est une délégation « permanente ou irrévocable » du pouvoir de trancher les grandes questions. Leur objection centrale : personne ne sait vérifier qu'une IA est alignée.</p>
<p>Ils concèdent un point : confier à une IA l'heure d'une réunion est, dans la plupart des cas, une bonne chose. Leur ligne rouge se situe plus haut, là où l'on ne peut plus revenir en arrière.</p>
<p>Entre-temps, <abbr title="Reed Albergotti : rédacteur technologie chez Semafor">Reed Albergotti</abbr> a douché l'enthousiasme dans <abbr title="Semafor : média d'information américain fondé en 2022">Semafor</abbr>. Rien n'indique, écrit-il, que nous soyons à la veille d'une telle passation. Sur le calendrier, il a raison.</p>
<p>Reste un chiffre. Un blog attribue à <abbr title="Ruxandra Teslo : généticienne et essayiste">Ruxandra Teslo</abbr> une estimation : 30 à 40 % des chercheurs en sûreté hors des laboratoires défendraient une variante de la position. La méthode est inconnue, et je n'ai pas pu lire son essai. Oubliez le pourcentage.</p>

<h2>La passation que personne ne décide</h2>
<p>Une idée de ce débat m'a davantage retenu que les cinq visions. Un blog français, syskb, parle de « passation rampante » : un pouvoir transféré une facilité après l'autre, sans qu'aucune décision précise puisse être désignée.</p>
<p>À l'échelle d'une civilisation, c'est une hypothèse. À l'échelle d'une équipe logicielle, c'est un mécanisme que je vois à l'œuvre.</p>
<p>Je délègue beaucoup. Chez nous, la <abbr title="Revue de code : relecture d'une modification par quelqu'un d'autre que son auteur, avant de l'intégrer">revue de code</abbr> est très majoritairement faite par des agents qui relisent des agents. Je ne relis plus les modifications ligne à ligne. Je n'ai aucune nostalgie du métier d'avant.</p>
<p>Mais je connais la pente. On la descend en trois temps, et aucun ne fait l'objet d'un vote.</p>
<svg viewBox="0 0 640 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La passation rampante se fait en trois étapes, sans qu'aucune soit décidée : on cesse de relire, puis on cesse de comprendre, puis on ne sait plus refaire le travail. On part d'une délégation et on arrive à une remise." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">LA PASSATION RAMPANTE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Trois abandons, aucun vote.</text>
<path d="M32 210 H224 V280 H416 V350 H608 V380 H32 Z" fill="currentColor" fill-opacity="0.07"></path>
<path d="M32 210 H224 V280 H416 V350 H608" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="110" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M40 130 Q52 120 64 130 Q52 140 40 130 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="52" cy="130" r="3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></circle><line x1="41" y1="141" x2="63" y2="119" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="32" y="176" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">On cesse de relire</text>
<text x="32" y="196" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">le résultat a l’air propre</text>
<rect x="238" y="180" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M254 205 C254 201 249 199 249 194 A9 9 0 0 1 267 194 C267 199 262 201 262 205 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="254" y1="209" x2="262" y2="209" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="247" y1="211" x2="269" y2="189" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="238" y="246" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">On cesse de comprendre</text>
<text x="238" y="266" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">on ne sait plus pourquoi</text>
<rect x="430" y="250" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M459 265 A10 10 0 1 0 460 273" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M460 259 L460 266 L453 266" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="439" y1="281" x2="461" y2="259" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="430" y="316" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">On ne sait plus refaire</text>
<text x="430" y="336" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">personne ne voit l’erreur</text>
<text x="46" y="238" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.7">délégation</text>
<text x="594" y="372" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700" text-anchor="end">remise</text>
<text x="32" y="412" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Aucune de ces étapes n’est décidée. Chacune est confortable.</text>
</svg>
<svg viewBox="0 0 320 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="La passation rampante se fait en trois étapes, sans qu'aucune soit décidée : on cesse de relire, puis on cesse de comprendre, puis on ne sait plus refaire le travail. On part d'une délégation et on arrive à une remise." class="diagram-svg diagram-narrow">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">LA PASSATION RAMPANTE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Trois abandons,</text>
<text x="32" y="106" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">aucun vote.</text>
<text x="32" y="146" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.7">délégation</text>
<rect x="32" y="162" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M40 182 Q52 172 64 182 Q52 192 40 182 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="52" cy="182" r="3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></circle><line x1="41" y1="193" x2="63" y2="171" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="84" y="178" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">On cesse de relire</text>
<text x="84" y="196" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">le résultat a l’air propre</text>
<path d="M52 210 V238 M46 232 L52 238 L58 232" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="246" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M48 271 C48 267 43 265 43 260 A9 9 0 0 1 61 260 C61 265 56 267 56 271 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="48" y1="275" x2="56" y2="275" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="41" y1="277" x2="63" y2="255" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="84" y="262" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">On cesse de comprendre</text>
<text x="84" y="280" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">on ne sait plus pourquoi</text>
<path d="M52 294 V322 M46 316 L52 322 L58 316" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="32" y="330" width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M61 345 A10 10 0 1 0 62 353" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M62 339 L62 346 L55 346" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><line x1="41" y1="361" x2="63" y2="339" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></line>
<text x="84" y="346" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">On ne sait plus refaire</text>
<text x="84" y="364" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">personne ne voit l’erreur</text>
<path d="M52 378 V406 M46 400 L52 406 L58 400" fill="none" stroke="currentColor" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="32" y="432" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700">remise</text>
<text x="32" y="466" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Aucune étape n’est décidée.</text>
<text x="32" y="484" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">Chacune est confortable.</text>
</svg>
<p>Chaque étape paraît raisonnable sur le moment. Aucune ne déclenche d'alarme.</p>
<blockquote><p>Aucune équipe ne vote sa propre dépossession. Elle s'y installe, par confort.</p></blockquote>
<p>Deux études vont dans le même sens. Une étude acceptée à <abbr title="Mining Software Repositories : conférence de génie logiciel à comité de lecture">MSR</abbr> 2026 montre que les relecteurs jugent les propositions écrites par des agents <em>plus</em> favorablement que celles des humains, alors qu'elles portent plus de <abbr title="Code redondant : code qui duplique une fonction existante au lieu de la réutiliser">code redondant</abbr>. Et en 2023, <abbr title="Neil Perry : chercheur à Stanford, premier auteur de l'étude">Perry</abbr> et ses collègues ont observé des développeurs assistés qui écrivaient du code moins sûr, tout en étant plus convaincus de sa sûreté.</p>
<p>Un code plausible désarme la vigilance. Plus il est plausible, plus vite on descend la pente.</p>

<h2>Mon avis : le savoir doit changer de place</h2>
<p>On appelle souvent ce glissement la <abbr title="Dette cognitive : l'écart qui se creuse entre ce qu'un système fait et ce que ses humains en comprennent">dette cognitive</abbr>. Je ne la vois pas comme une faute à corriger.</p>
<p>Elle existe parce que notre savoir ne doit plus se trouver là où il était. Connaître chaque ligne du code n'est plus notre travail. Les agents progressent vite. À mon avis, sur ce terrain, ils dépassent déjà un cerveau humain.</p>
<p>Ils tourneront bientôt sans difficulté sur une simple machine locale.</p>
<p>La dette ne vient donc pas de ce qu'on a cessé de savoir. Elle vient du savoir qu'on n'a pas encore déplacé : vers le besoin, vers les règles et leurs raisons, vers le jugement sur le résultat. Le risque commence quand ce savoir ne s'est installé nulle part. Les quatre tests servent à le repérer.</p>

<h2>Déléguer ou remettre : quatre tests</h2>
<p>Le mot qui compte chez Goldstein et Salib est « irrévocable ». Je le ramène à l'échelle d'une équipe. Une délégation reste une délégation tant qu'elle réussit quatre tests. Il suffit d'en rater un pour qu'elle devienne une remise.</p>
<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quatre tests séparent la délégation de la remise : quelqu'un l'a décidé, le périmètre est écrit, on sait reprendre la main, un nom répond. Quatre tests réussis, c'est une délégation. Un seul raté, par exemple ne plus savoir reprendre la main, et c'est déjà une remise." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">DÉLÉGUER OU REMETTRE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Un seul échec suffit.</text>
<rect x="32" y="100" width="138" height="150" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="101" cy="138" r="22" fill="currentColor" fill-opacity="0.1"></circle>
<rect x="91" y="130" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></rect><line x1="91" y1="136" x2="111" y2="136" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="96" y1="126" x2="96" y2="132" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="106" y1="126" x2="106" y2="132" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line>
<text x="101" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">Quelqu’un</text>
<text x="101" y="208" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">l’a décidé</text>
<text x="101" y="234" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65" text-anchor="middle">qui, et quand ?</text>
<circle cx="101" cy="290" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M96 290 L100 294 L107 286" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="101" cy="362" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M96 362 L100 366 L107 358" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="178" y="100" width="138" height="150" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="247" cy="138" r="22" fill="currentColor" fill-opacity="0.1"></circle>
<rect x="239" y="127" width="16" height="22" rx="2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></rect><line x1="243" y1="134" x2="251" y2="134" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="243" y1="139" x2="251" y2="139" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="243" y1="144" x2="248" y2="144" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line>
<text x="247" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">Le périmètre</text>
<text x="247" y="208" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">est écrit</text>
<text x="247" y="234" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65" text-anchor="middle">et pourquoi ?</text>
<circle cx="247" cy="290" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M242 290 L246 294 L253 286" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="247" cy="362" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M242 362 L246 366 L253 358" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="324" y="100" width="138" height="150" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="393" cy="138" r="22" fill="currentColor" fill-opacity="0.1"></circle>
<path d="M402 133 A10 10 0 1 0 403 141" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M403 127 L403 134 L396 134" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="393" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">On sait</text>
<text x="393" y="208" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">reprendre</text>
<text x="393" y="234" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65" text-anchor="middle">à la main ?</text>
<circle cx="393" cy="290" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M388 290 L392 294 L399 286" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="393" cy="362" r="12" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.5"></circle><path d="M388.5 357.5 L397.5 366.5 M397.5 357.5 L388.5 366.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path>
<rect x="470" y="100" width="138" height="150" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="539" cy="138" r="22" fill="currentColor" fill-opacity="0.1"></circle>
<circle cx="539" cy="133" r="5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></circle><path d="M529 149 Q529 139 539 139 Q549 139 549 149" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="539" y="190" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">Un nom</text>
<text x="539" y="208" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" text-anchor="middle">répond</text>
<text x="539" y="234" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65" text-anchor="middle">en deux minutes ?</text>
<circle cx="539" cy="290" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M534 290 L538 294 L545 286" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="539" cy="362" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M534 362 L538 366 L545 358" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="320" y="326" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8" text-anchor="middle">Quatre sur quatre : délégation</text>
<text x="320" y="398" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700" text-anchor="middle">Trois sur quatre : déjà une remise</text>
</svg>
<svg viewBox="0 0 320 492" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quatre tests séparent la délégation de la remise : quelqu'un l'a décidé, le périmètre est écrit, on sait reprendre la main, un nom répond. Quatre tests réussis, c'est une délégation. Un seul raté, par exemple ne plus savoir reprendre la main, et c'est déjà une remise." class="diagram-svg diagram-narrow">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">DÉLÉGUER OU REMETTRE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Un seul échec</text>
<text x="32" y="106" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">suffit.</text>
<rect x="32" y="132" width="256" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="48" y="148" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></rect><line x1="48" y1="154" x2="68" y2="154" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="53" y1="144" x2="53" y2="150" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="63" y1="144" x2="63" y2="150" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line>
<text x="86" y="161" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">Quelqu’un l’a décidé</text>
<rect x="32" y="190" width="256" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="50" y="203" width="16" height="22" rx="2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></rect><line x1="54" y1="210" x2="62" y2="210" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="54" y1="215" x2="62" y2="215" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line><line x1="54" y1="220" x2="59" y2="220" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></line>
<text x="86" y="219" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">Le périmètre est écrit</text>
<rect x="32" y="248" width="256" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<path d="M67 267 A10 10 0 1 0 68 275" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M68 261 L68 268 L61 268" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="86" y="277" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">On sait reprendre</text>
<rect x="32" y="306" width="256" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<circle cx="58" cy="325" r="5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></circle><path d="M48 341 Q48 331 58 331 Q68 331 68 341" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="86" y="335" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600">Un nom répond</text>
<circle cx="44" cy="376" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M39 376 L43 380 L50 372" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="74" cy="376" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M69 376 L73 380 L80 372" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="104" cy="376" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M99 376 L103 380 L110 372" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="134" cy="376" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M129 376 L133 380 L140 372" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="32" y="406" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.8">délégation</text>
<circle cx="44" cy="436" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M39 436 L43 440 L50 432" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="74" cy="436" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M69 436 L73 440 L80 432" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<circle cx="104" cy="436" r="12" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.5"></circle><path d="M99.5 431.5 L108.5 440.5 M108.5 431.5 L99.5 440.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path>
<circle cx="134" cy="436" r="12" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"></circle><path d="M129 436 L133 440 L140 432" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
<text x="32" y="468" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="700">déjà une remise</text>
</svg>
<p><strong>Quelqu'un l'a décidé.</strong> Une délégation a un auteur et une date. Une remise est un constat qu'on fait après coup, souvent pendant un incident.</p>
<p><strong>Le périmètre est écrit.</strong> Sur mon projet, 67 <abbr title="Décisions d'architecture (ADR, Architecture Decision Records) : fiches courtes qui consignent un choix technique, son contexte et sa raison">décisions d'architecture</abbr> sont consignées, et chaque agent les lit avant un changement structurant. Elles consignent surtout la <em>raison</em> de chaque règle. Une raison écrite permet de rediscuter la règle plus tard. Sans elle, on obéit à l'outil.</p>
<p><strong>On sait reprendre la main.</strong> C'est le test le plus traître. En théorie, tout reste révocable : on peut toujours couper l'agent. En pratique, si plus personne ne sait faire le travail, couper l'agent ne sert à rien.</p>
<blockquote><p>Une délégation qu'on ne sait plus reprendre est une remise qui s'ignore.</p></blockquote>
<p><strong>Un nom répond.</strong> La phrase « c'est l'IA qui s'est trompée » trahit tout le reste. Un outil ne répond de rien. Quand plus personne ne peut expliquer un livrable en deux minutes, plus personne ne peut vraiment en répondre.</p>

<h2>Ce que je garde à la main</h2>
<p>Sur mon projet, un seul périmètre est volontairement réservé aux humains. C'est la <abbr title="Surface exposée : tout ce qu'on peut atteindre depuis l'extérieur, donc tout ce qu'un attaquant peut viser">surface joignable</abbr> depuis l'extérieur du <abbr title="Système d'information hospitalier : l'ensemble des logiciels et des données d'un hôpital">système d'information hospitalier</abbr> : <abbr title="Secrets d'entrée : clés, jetons et identifiants qui protègent les points d'accès au système">secrets d'entrée</abbr>, <abbr title="Suppression destructive : effacement de données sans retour possible">suppressions destructives</abbr>. Une revue par quelqu'un d'autre que l'auteur y est obligatoire.</p>
<p>Un script aurait pu remplacer cette revue. Nous avons décidé que ce genre d'erreur devait coûter une conversation entre deux personnes.</p>
<p>Au-delà de ce périmètre, je garde deux choses : les <abbr title="Décision opposable : décision qu'on peut faire valoir contre quelqu'un, devant un juge ou un auditeur">décisions opposables</abbr>, celles qui engagent juridiquement quelqu'un, et les arbitrages de sécurité. Un modèle peut les préparer. Il ne peut pas en répondre.</p>
<p>Mon inquiétude principale concerne les nouveaux. Mon équipe a grandi ces six derniers mois, avec des stagiaires et des alternants. Ils apprennent le métier avec un agent à leurs côtés. Ils ne savent pas ce qu'ils délèguent, puisqu'ils ne l'ont jamais fait eux-mêmes.</p>
<p>Pour eux, le troisième test échoue dès le premier jour. La seule règle qui me paraît tenir : savoir expliquer une modification avant de la fusionner. Il ne s'agit ni de la réécrire ni de tout relire.</p>

<h2>Ce que je ne sais pas</h2>
<p><strong>Si la grande passation arrivera.</strong> Les essais discutent d'une superintelligence qui n'existe pas. Je n'ai rien à ajouter sur 2040, et je me méfie de qui prétend le contraire.</p>
<p><strong>Si la miniature prédit le grand modèle.</strong> Une équipe n'est pas une démocratie. Le rapprochement est une analogie, pas une démonstration.</p>
<p><strong>Où en est mon équipe.</strong> Je n'ai aucune mesure de notre <abbr title="Capacité de reprise : aptitude de l'équipe à refaire elle-même ce qu'elle a confié aux agents">capacité de reprise</abbr>. Je sais compter les défauts et l'étape qui les attrape. Je ne sais pas compter ce que nous ne savons plus faire.</p>
<p><strong>Ce que dit vraiment Teslo.</strong> Je n'ai pas lu son essai. Je ne cite que ce qui en circule, avec réserve.</p>

<h2>Ce qui reste aux humains</h2>
<p>Décider de ce qu'on confie, et le dire à voix haute.</p>
<p>Garder quelqu'un qui sait faire le travail, pour que la reprise reste possible.</p>
<p>Répondre de ce qu'on livre. Un livrable engage quelqu'un, et ce quelqu'un ne peut pas être un modèle.</p>
<p>Contredire la machine, et parfois avoir raison.</p>
<p>Transmettre le métier aux nouveaux, y compris les tâches qu'ils délégueront ensuite.</p>
<p>Rien de tout cela ne justifie de réduire les équipes. Supprimer des postes parce que les agents font le travail, c'est perdre la seule capacité de reprise.</p>

<h2>Quoi faire lundi matin</h2>
<ol>
<li><strong>Listez ce que votre équipe a délégué cette semaine.</strong> Ce qui a été délégué dans les faits, pas ce que vous aviez prévu.</li>
<li><strong>Passez chaque ligne aux quatre tests.</strong> Décidé, écrit, réversible, assumé. Un seul test raté suffit à la classer en remise.</li>
<li><strong>Écrivez votre périmètre humain.</strong> Cinq lignes au plus : ce qu'aucun agent ne fusionne seul, et pourquoi.</li>
<li><strong>Faites un exercice de reprise.</strong> Une fois par itération, quelqu'un refait à la main une tâche déléguée. Si personne n'y arrive, vous savez où vous en êtes.</li>
<li><strong>Bannissez « c'est l'IA ».</strong> Chaque livrable porte le nom d'une personne capable de l'expliquer en deux minutes.</li>
</ol>
<p><strong>Lire la suite de la série :</strong> <a target="_blank" rel="noopener noreferrer" href="/posts/quality-is-executed">La qualité ne se relit pas. Elle s'exécute.</a> — le système qui remplace la relecture, et son unique périmètre humain. <a target="_blank" rel="noopener noreferrer" href="/posts/doctrine-as-code">La doctrine capitalise. Pas les modèles.</a> — pourquoi la raison d'une règle doit être écrite. <a target="_blank" rel="noopener noreferrer" href="/posts/po-is-dead-judgment-is-not">Le backlog n'a jamais été le métier</a> — qui tranche quand la règle et le jugement divergent. <a target="_blank" rel="noopener noreferrer" href="/posts/agentic-ai-addiction">Encore un prompt</a> — pourquoi mon propre ressenti de vitesse n'est pas une preuve. <a target="_blank" rel="noopener noreferrer" href="/posts/software-factory">Software factory : d'où vient le mot, et ce que nous en faisons</a> — la chaîne entière, et ce qui y reste humain.</p>
<hr>
<h2>Sources</h2>
<ul>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.astralcodexten.com/p/against-against-handover">Scott Alexander, « Against Against Handover », Astral Codex Ten (20 octobre 2026)</a> : la définition et les cinq visions. Un essai d'idées, sans données, et il se présente comme tel.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://asteriskmag.com/issues/16/against-against-against-handover">Simon Goldstein et Peter N. Salib, « Against "Against Handover" », Asterisk (décembre 2026)</a> : la définition la plus stricte, l'objection sur l'alignement et la concession sur la délégation ordinaire. Les chiffres qu'ils relaient d'autres auteurs n'ont pas de base indiquée.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.semafor.com/article/11/20/2026/silicon-valley-should-ditch-the-handover-talking-point">Reed Albergotti, « Silicon Valley should ditch the 'handover' talking point », Semafor (20 novembre 2026)</a> : le regard de la presse sur le calendrier, sans chiffres.</li>
<li>Ruxandra Teslo, « Handing over humanity » (11 novembre 2026) : non lu, la page ne s'est pas chargée. Le chiffre de 30 à 40 % vient de syskb, sans méthode connue.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://syskb.com/handoverism-ia-passation-rampante/">Ozanne Cadet, « Handoverism », syskb (19 décembre 2026)</a> : l'origine de la « passation rampante ». Utile comme carte. Ses attributions sont à vérifier sur les originaux : certaines ne tiennent pas.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/2601.21276">More Code, Less Reuse (MSR 2026)</a> : plus de code redondant dans les propositions d'agents, et des relecteurs plus favorables. Comité de lecture, sans financement d'éditeur. Retenez le sens de l'effet, pas un taux.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/2211.03622">Perry et coll., Do Users Write More Insecure Code with AI Assistants ? (ACM CCS 2023)</a> : moins de sécurité, plus de confiance. 47 participants, en laboratoire, avec un modèle vieux de trois générations. À citer pour le mécanisme, jamais comme un taux actuel.</li>
<li>Mon projet : le périmètre humain, les 67 décisions consignées et l'organisation de la revue sont décrits dans <a target="_blank" rel="noopener noreferrer" href="/posts/quality-is-executed">La qualité ne se relit pas</a>. Interne, sans lien : le projet réel et son éditeur sont anonymisés.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
