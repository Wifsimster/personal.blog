import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'handoverism',
  date: '2026-12-20',
  tags: ['AI', 'Opinion', 'Work'],
  draft: true
}

const englishContent: PostContent = {
  title: "Handoverism: Nobody Will Sign the Handover",
  description: "Handoverism was coined in an AI safety debate about giving power to aligned AIs. I can't settle 2040. I can show how a team already hands work over without ever deciding to, one comfort at a time — and the four tests I use to keep delegation from turning into a handover.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Handoverism is a position that surfaced this autumn among AI safety writers: human interests might be better served if aligned AIs held the controls. Its critics draw the line where delegation can no longer be undone. The whole debate is about a superintelligence that does not exist yet. The mechanism it describes already exists, at a much smaller scale. A team never hands anything over in one go. It stops reading, then stops understanding, then forgets how to do the work. I delegate a great deal to agents. To keep it delegation, I hold myself to four tests. Someone decided it. The scope is written down. We can take it back. A name answers for it.</p></div>
<hr>
<p>Have you heard of handoverism?</p>
<p>Two months ago, neither had I. Then came an essay, a rebuttal and a newspaper column. The word sounds like handing your work to an AI. Where it was coined, it means something bigger: handing it power.</p>
<p>I cannot settle that debate. I do know its small-scale version, though. I work next to it every day, in a team that builds regulated healthcare software with agents.</p>

<h2>The debate, in four names</h2>
<p>On 20 October 2026, <abbr title="Scott Alexander: psychiatrist and essayist, author of the Astral Codex Ten blog">Scott Alexander</abbr> publishes "Against Against Handover". His claim: humans should put their own interests first, but those interests may be well served by aligned AIs in positions of control.</p>
<p>The human stays the goal. Only the hand on the wheel changes.</p>
<p>He lays out five visions, weakest first. At the very bottom of his ladder sits what all of us already do: letting a machine pick a meeting slot or buy the groceries.</p>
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
<p>In December, in <abbr title="Asterisk: American magazine of essays on science and policy">Asterisk</abbr>, <abbr title="Simon Goldstein: philosopher at the University of Hong Kong">Simon Goldstein</abbr> and <abbr title="Peter N. Salib: law professor at the University of Houston">Peter Salib</abbr> push back. To them, a handover is "the permanent or irrevocable delegation of power" over society's big questions. Their main objection: nobody can verify that an AI is aligned.</p>
<p>They grant one point that matters for what follows. Letting an AI schedule a meeting is fine in most cases. Their line sits higher up, where the handover can no longer be reversed.</p>
<p>In between, <abbr title="Reed Albergotti: technology editor at Semafor">Reed Albergotti</abbr> poured cold water on the whole thing in <abbr title="Semafor: American news outlet founded in 2022">Semafor</abbr>: "There's no evidence we're on the verge of a handover or anything remotely like it." On timing, he is right.</p>
<p>That leaves one number. A blog attributes to <abbr title="Ruxandra Teslo: geneticist and essayist">Ruxandra Teslo</abbr> an estimate that 30 to 40 % of AI safety researchers outside the labs hold some version of the view. The method is unknown, and I could not read her essay. Forget the percentage.</p>

<h2>Nobody will sign the handover</h2>
<p>One idea in this debate stopped me more than the five visions did. A French blog, syskb, calls it the "creeping handover": power transferred one convenience at a time, with no single decision anyone can point to.</p>
<p>For a civilization, that is a hypothesis. For a software team, it is a mechanism I can watch at work.</p>
<p>Let me be clear about where I stand. I delegate a lot. On my team, code review is overwhelmingly agents reviewing agents. I no longer read diffs line by line. I am not nostalgic for the old job.</p>
<p>But I know what the slope looks like. It has three steps, and none of them is ever put to a vote.</p>
<ul>
<li><strong>We stop reading.</strong> The output is clean, the pipeline is green, we merge.</li>
<li><strong>We stop understanding.</strong> We know it works. We can no longer say why.</li>
<li><strong>We forget how.</strong> The day the agent gets it wrong, nobody can see where.</li>
</ul>
<p>Each step makes sense at the time. That is exactly the trouble.</p>
<blockquote><p>No team votes for its own disempowerment. It settles into it, one comfort at a time.</p></blockquote>
<p>Two pieces of research explain why the slope is slippery. A study accepted at <abbr title="Mining Software Repositories: a peer-reviewed software-engineering conference">MSR</abbr> 2026 found that reviewers rate agent-written proposals <em>more</em> favourably than human ones, even though they carry more redundant code. And in 2023, <abbr title="Neil Perry: Stanford researcher, first author of the study">Perry</abbr> and colleagues watched assisted developers write less secure code while feeling surer it was secure.</p>
<p>Plausible code lowers our guard. The more plausible it looks, the faster we climb.</p>

<h2>Delegating or handing over: four tests</h2>
<p>The word that matters in Goldstein and Salib's definition is "irrevocable". I bring it down to team size. A delegation stays a delegation as long as it passes four tests. Fail one, and it has already become a handover.</p>
<svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four tests separate delegating from handing over. Delegating: someone decided it on a given date, the scope is written down with its reason, the team can still do it by hand, and a name answers for it. Handing over: nobody decided, the scope is implicit and growing, nobody knows how to do it anymore, and the answer becomes “the AI did it”. One box on that side is enough to tip it over." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">DELEGATE OR HAND OVER: FOUR TESTS</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Same gesture. Different act.</text>
<text x="172" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="650" text-anchor="middle" letter-spacing="0.1em" opacity="0.85">DELEGATING</text>
<text x="468" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="650" text-anchor="middle" letter-spacing="0.1em" opacity="0.55">HANDING OVER</text>
<text x="32" y="146" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">WHO DECIDED?</text>
<rect x="32" y="156" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="328" y="156" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="48" y="178" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">someone, on a given date</text>
<text x="344" y="178" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">nobody: it just happened</text>
<text x="32" y="212" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">THE SCOPE?</text>
<rect x="32" y="222" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="328" y="222" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="48" y="244" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">written, with its reason</text>
<text x="344" y="244" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">implicit, and growing</text>
<text x="32" y="278" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">TAKING IT BACK?</text>
<rect x="32" y="288" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="328" y="288" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="48" y="310" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">we can still do it by hand</text>
<text x="344" y="310" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">nobody knows how anymore</text>
<text x="32" y="344" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">WHO ANSWERS?</text>
<rect x="32" y="354" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="328" y="354" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="48" y="376" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">a name that can explain</text>
<text x="344" y="376" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">“the AI did it”</text>
<text x="32" y="420" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">one box on the right is enough to tip it over</text>
</svg>
<svg viewBox="0 0 320 624" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four tests separate delegating from handing over. Delegating: someone decided it on a given date, the scope is written down with its reason, the team can still do it by hand, and a name answers for it. Handing over: nobody decided, the scope is implicit and growing, nobody knows how to do it anymore, and the answer becomes “the AI did it”. One box on that side is enough to tip it over." class="diagram-svg diagram-narrow">
<text x="16" y="28" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">FOUR TESTS</text>
<text x="16" y="66" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Same gesture.</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Different act.</text>
<rect x="16" y="117" width="20" height="14" rx="4" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="44" y="129" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">delegating</text>
<rect x="150" y="117" width="20" height="14" rx="4" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 3"></rect>
<text x="178" y="129" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">handing over</text>
<text x="16" y="166" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">WHO DECIDED?</text>
<rect x="16" y="176" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="198" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">someone, on a given date</text>
<rect x="16" y="218" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="30" y="240" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">nobody: it just happened</text>
<text x="16" y="274" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">THE SCOPE?</text>
<rect x="16" y="284" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="306" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">written, with its reason</text>
<rect x="16" y="326" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="30" y="348" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">implicit, and growing</text>
<text x="16" y="382" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">TAKING IT BACK?</text>
<rect x="16" y="392" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="414" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">we can still do it by hand</text>
<rect x="16" y="434" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="30" y="456" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">nobody knows how anymore</text>
<text x="16" y="490" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">WHO ANSWERS?</text>
<rect x="16" y="500" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="522" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">a name that can explain</text>
<rect x="16" y="542" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="30" y="564" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">“the AI did it”</text>
<text x="16" y="604" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">one dashed box is enough to tip it</text>
</svg>
<p><strong>Someone decided it.</strong> A delegation has an author and a date. A handover is something you notice afterwards, often during an incident.</p>
<p><strong>The scope is written down.</strong> On my project, 67 architecture decisions are on record, and every agent reads them before a structural change. What they mostly carry is the <em>reason</em> behind each rule. A written reason is what lets you argue with the rule later. Without it, you are just obeying the tool.</p>
<p><strong>We can take it back.</strong> This is the treacherous one. On paper, everything stays revocable: you can always switch the agent off. In practice, if nobody can do the work anymore, switching it off achieves nothing.</p>
<blockquote><p>A delegation you can no longer undo is a handover that has not noticed yet.</p></blockquote>
<p><strong>A name answers for it.</strong> "The AI got it wrong" is the sentence that gives everything else away. A tool does not sign. Once nobody can explain a deliverable in two minutes, the signature has left with it.</p>

<h2>What I keep in human hands</h2>
<p>On my project, exactly one perimeter is reserved for people, and on purpose. It is the surface reachable from outside the hospital's information system: the entry secret and destructive deletes. Review by someone other than the author is mandatory there.</p>
<p>We could have written a script instead. We decided that kind of mistake should cost a conversation between two people.</p>
<p>Beyond that perimeter, I keep two things: legally binding decisions, the ones that commit a person, and security trade-offs. A model can prepare them. It cannot carry them.</p>
<p>What worries me most lies elsewhere. My team grew over the past six months, interns and apprentices included. They are learning the job with an agent beside them. They cannot know what they delegate, because they have never done it themselves.</p>
<p>For them, the third test fails on day one. The only rule I see holding is this: explain before you merge. Not rewrite, not reread everything. Be able to say why.</p>

<h2>What I don't know</h2>
<p><strong>Whether the big handover will happen.</strong> The essays argue about a superintelligence that does not exist. I have nothing to add about 2040, and I distrust anyone who claims otherwise.</p>
<p><strong>Whether the small version predicts the big one.</strong> A team is not a democracy. The parallel is an analogy, not a proof.</p>
<p><strong>Where my own team stands.</strong> I have no measure of our ability to take work back. I can count defects and the stage that catches them. I cannot count what we no longer know how to do.</p>
<p><strong>What Teslo actually argues.</strong> I have not read her essay. I only cite what circulates about it, with caveats.</p>

<h2>What still belongs to humans</h2>
<p>Deciding what gets delegated, and saying so out loud.</p>
<p>Keeping someone who can still do the work. Not to do it: to keep the option of taking it back real.</p>
<p>Signing. A deliverable commits somebody, and that somebody cannot be a model.</p>
<p>Disagreeing with the machine, and occasionally being right to.</p>
<p>Teaching newcomers the job, including the parts they will go on to delegate.</p>
<p>None of this argues for smaller teams. It argues the opposite. Cutting people because agents do the work deletes the only capacity you have to take it back. That is the creeping handover, spreadsheet edition.</p>

<h2>What to do Monday morning</h2>
<ol>
<li><strong>List what your team delegated this week.</strong> Not what you meant to delegate: what actually was.</li>
<li><strong>Run every line through the four tests.</strong> Decided, written, reversible, signed. One empty box makes it a handover.</li>
<li><strong>Write down your human perimeter.</strong> Five lines at most: what no agent merges alone, and why.</li>
<li><strong>Run a take-back drill.</strong> Once per sprint, someone redoes a delegated task by hand. If nobody can, you have your answer.</li>
<li><strong>Ban "the AI did it".</strong> Every deliverable has a name attached who can explain it in two minutes.</li>
</ol>
<p><strong>Read the rest of the series:</strong> <a target="_blank" rel="noopener noreferrer" href="/en/posts/quality-is-executed">Quality Isn't Read. It's Executed.</a> — the system that replaced reading diffs, and its one human perimeter. <a target="_blank" rel="noopener noreferrer" href="/en/posts/doctrine-as-code">Doctrine Compounds. Models Don't.</a> — why the reason behind a rule has to be written down. <a target="_blank" rel="noopener noreferrer" href="/en/posts/po-is-dead-judgment-is-not">The Backlog Was Never the Job</a> — who signs when the rule and the judgement disagree. <a target="_blank" rel="noopener noreferrer" href="/en/posts/agentic-ai-addiction">One More Prompt</a> — why my own sense of speed is not evidence. <a target="_blank" rel="noopener noreferrer" href="/en/posts/software-factory">Software Factory: Where the Word Comes From, and What We Do With It</a> — the whole line, and what stays human on it.</p>
<hr>
<h2>Sources</h2>
<ul>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.astralcodexten.com/p/against-against-handover">Scott Alexander, "Against Against Handover", Astral Codex Ten (20 October 2026)</a>: the definition and the five visions. An essay of ideas, with no data, and that is how it presents itself.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://asteriskmag.com/issues/16/against-against-against-handover">Simon Goldstein and Peter N. Salib, "Against 'Against Handover'", Asterisk (December 2026)</a>: the strictest definition, the alignment objection and the concession on everyday delegation. The figures they relay from other authors have no stated basis.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://www.semafor.com/article/11/20/2026/silicon-valley-should-ditch-the-handover-talking-point">Reed Albergotti, "Silicon Valley should ditch the 'handover' talking point", Semafor (20 November 2026)</a>: the press view on timing, with no figures.</li>
<li>Ruxandra Teslo, "Handing over humanity" (11 November 2026): not read, the page would not load. The 30-40 % figure comes from syskb, with no known method.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://syskb.com/handoverism-ia-passation-rampante/">Ozanne Cadet, "Handoverism", syskb (19 December 2026)</a>: the source of the "creeping handover". Useful as a map. Its attributions must be checked against the originals: some do not hold up.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/2601.21276">More Code, Less Reuse (MSR 2026)</a>: more redundant code in agent proposals, and reviewers who liked them better. Peer-reviewed, no vendor funding. Take the direction, not a rate.</li>
<li><a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/2211.03622">Perry et al., Do Users Write More Insecure Code with AI Assistants? (ACM CCS 2023)</a>: less security, more confidence. 47 participants, lab setting, a model three generations old. Cite it for the mechanism, never as a current rate.</li>
<li>My project: the human perimeter, the 67 recorded decisions and how review is organized are described in <a target="_blank" rel="noopener noreferrer" href="/en/posts/quality-is-executed">Quality Isn't Read</a>. Internal, no links: the real project and its vendor are anonymized.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Handoverisme : personne ne signera la passation",
  description: "Le handoverisme vient d'un débat de chercheurs en sûreté de l'IA : remettre le pouvoir à des IA alignées. Je ne sais pas trancher 2040. Je vois en revanche comment une équipe remet déjà son travail sans jamais le décider, une facilité après l'autre, et les quatre tests qui gardent une délégation du bon côté.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Le <abbr title="Handoverisme : de l'anglais handover, la passation. Position selon laquelle confier les commandes à des IA alignées pourrait servir les intérêts humains.">handoverisme</abbr> est une position née cet automne chez des auteurs de la <abbr title="Sûreté de l'IA (AI safety) : le champ de recherche qui cherche à empêcher les systèmes d'IA de causer des dommages">sûreté de l'IA</abbr> : nos intérêts seraient peut-être mieux servis par des IA <abbr title="IA alignée : IA dont les objectifs correspondent réellement à ceux que les humains lui ont fixés">alignées</abbr> aux commandes. Ses contradicteurs tracent la limite là où la délégation devient irrévocable. Ce débat porte sur une <abbr title="Superintelligence : IA hypothétique qui dépasserait les humains dans presque tous les domaines">superintelligence</abbr> qui n'existe pas. Le mécanisme qu'il décrit, lui, existe déjà en miniature. Dans une équipe, rien n'est remis d'un coup : on cesse de relire, puis de comprendre, puis de savoir refaire. Je délègue énormément aux <abbr title="Agents : IA qui mènent une tâche de bout en bout, par exemple écrire du code puis lancer les tests, au lieu de seulement répondre à une question">agents</abbr>. Pour que cela reste une délégation, je m'impose quatre tests. Quelqu'un l'a décidé. Le périmètre est écrit. On sait reprendre la main. Un nom répond.</p></div>
<hr>
<p>Vous connaissez l'handoverisme ?</p>
<p>Il y a deux mois, moi non plus. Puis sont venus un essai, une réponse et une chronique de presse. Le mot fait penser à confier son travail à l'IA. Il vient de l'anglais <em>handover</em>, la passation. Là où il est né, il parle d'autre chose : confier le pouvoir à l'IA.</p>
<p>Je ne sais pas trancher ce débat-là. Je connais en revanche sa version miniature. Je la côtoie tous les jours, dans une équipe qui écrit un logiciel de santé <abbr title="Réglementé : soumis aux règles de conformité, de traçabilité et d'audit propres au secteur de la santé">réglementé</abbr> avec des agents.</p>

<h2>Le débat, en quatre noms</h2>
<p>Le 20 octobre 2026, <abbr title="Scott Alexander : psychiatre et essayiste, auteur du blog Astral Codex Ten">Scott Alexander</abbr> publie « Against Against Handover ». Sa thèse : les humains doivent faire passer leurs intérêts d'abord, mais des IA alignées aux postes de commande pourraient bien les servir.</p>
<p>L'humain reste le but. Seule la main sur le volant change.</p>
<p>Il décline cinq visions, de la plus faible à la plus forte. Tout en bas de son échelle, il y a ce que nous faisons tous déjà : confier un agenda ou un achat à une machine.</p>
<svg viewBox="0 0 640 490" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Échelle de la délégation à l'IA. En bas, la délégation ordinaire, comme l'agenda ou les achats, reste réversible. Au-dessus d'une ligne, les cinq visions de Scott Alexander confient de plus en plus de pouvoir : IA kémaliste, Président Claude, Parlement des anges, Veilleur de nuit, puis Dieu. Goldstein et Salib placent la frontière là où la délégation devient irrévocable." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">CINQ VISIONS ET UNE LIGNE</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Où commence la passation.</text>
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
<text x="32" y="106" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">la passation.</text>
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
<p>En décembre, dans <abbr title="Asterisk : magazine américain d'essais sur la science et les politiques publiques">Asterisk</abbr>, <abbr title="Simon Goldstein : philosophe à l'université de Hong Kong">Simon Goldstein</abbr> et <abbr title="Peter N. Salib : professeur de droit à l'université de Houston">Peter Salib</abbr> lui répondent. Pour eux, la passation est une délégation « permanente ou irrévocable » du pouvoir de trancher les grandes questions. Leur objection centrale : personne ne sait vérifier qu'une IA est alignée.</p>
<p>Ils concèdent un point qui compte pour la suite. Déléguer à une IA l'heure d'une réunion est une bonne chose dans la plupart des cas. Leur ligne rouge passe plus haut, là où la remise ne peut plus être annulée.</p>
<p>Entre-temps, <abbr title="Reed Albergotti : rédacteur technologie chez Semafor">Reed Albergotti</abbr> a jeté un seau d'eau froide dans <abbr title="Semafor : média d'information américain fondé en 2022">Semafor</abbr>. Rien n'indique, écrit-il, que nous soyons à la veille d'une telle passation. Sur le calendrier, il a raison.</p>
<p>Reste un chiffre. Un blog attribue à <abbr title="Ruxandra Teslo : généticienne et essayiste">Ruxandra Teslo</abbr> une estimation : 30 à 40 % des chercheurs en sûreté hors des laboratoires défendraient une variante de la position. Méthode inconnue, essai que je n'ai pas pu lire. Oubliez le pourcentage.</p>

<h2>Personne ne signera la passation</h2>
<p>Dans ce débat, une idée m'a arrêté plus que les cinq visions. Un blog français, syskb, parle de « passation rampante » : un pouvoir transféré une facilité après l'autre, sans décision unique à pointer du doigt.</p>
<p>À l'échelle d'une civilisation, c'est une hypothèse. À l'échelle d'une équipe logicielle, c'est un mécanisme que je vois à l'œuvre.</p>
<p>Je précise ma position, pour qu'on ne me range pas dans le mauvais camp. Je délègue énormément. Chez nous, la <abbr title="Revue de code : relecture d'une modification par quelqu'un d'autre que son auteur, avant de l'intégrer">revue de code</abbr> est très majoritairement faite par des agents qui relisent des agents. Je ne relis plus les modifications ligne à ligne. Je n'ai aucune nostalgie du métier d'avant.</p>
<p>Mais je sais à quoi ressemble la pente. Elle a trois marches, et aucune ne se vote.</p>
<ul>
<li><strong>On cesse de relire.</strong> Le résultat est propre, il passe les contrôles automatiques, on <abbr title="Fusionner : intégrer une modification dans la branche principale du code">fusionne</abbr>.</li>
<li><strong>On cesse de comprendre.</strong> On sait que ça marche. On ne sait plus dire pourquoi.</li>
<li><strong>On ne sait plus refaire.</strong> Le jour où l'agent se trompe, personne ne voit où.</li>
</ul>
<p>Chaque marche est rationnelle sur le moment. C'est justement le problème.</p>
<blockquote><p>Aucune équipe ne vote sa propre dépossession. Elle s'y installe, par confort.</p></blockquote>
<p>Deux résultats de recherche expliquent pourquoi la pente est glissante. Une étude acceptée à <abbr title="Mining Software Repositories : conférence de génie logiciel à comité de lecture">MSR</abbr> 2026 montre que les relecteurs jugent les propositions écrites par des agents <em>plus</em> favorablement que celles des humains, alors qu'elles portent plus de <abbr title="Code redondant : code qui duplique une fonction existante au lieu de la réutiliser">code redondant</abbr>. Et en 2023, <abbr title="Neil Perry : chercheur à Stanford, premier auteur de l'étude">Perry</abbr> et ses collègues ont observé des développeurs assistés qui écrivaient du code moins sûr, en étant plus convaincus qu'il l'était.</p>
<p>Un code plausible désarme la vigilance. Plus il est plausible, plus vite on monte les marches.</p>

<h2>Déléguer ou remettre : quatre tests</h2>
<p>Le mot qui compte chez Goldstein et Salib est « irrévocable ». Je le ramène à l'échelle d'une équipe. Une délégation reste une délégation tant qu'elle passe quatre tests. Une seule case ratée, et c'est déjà une remise.</p>
<svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quatre tests distinguent déléguer et remettre. Déléguer : quelqu'un l'a décidé à une date, le périmètre est écrit avec sa raison, l'équipe sait encore refaire à la main, et un nom répond. Remettre : personne n'a décidé, le périmètre est implicite et s'étend, plus personne ne sait refaire, et la réponse devient « c'est l'IA ». Une seule case de ce côté suffit à faire basculer." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">DÉLÉGUER OU REMETTRE : QUATRE TESTS</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Même geste. Pas le même acte.</text>
<text x="172" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="650" text-anchor="middle" letter-spacing="0.1em" opacity="0.85">DÉLÉGUER</text>
<text x="468" y="116" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="650" text-anchor="middle" letter-spacing="0.1em" opacity="0.55">REMETTRE</text>
<text x="32" y="146" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">QUI L'A DÉCIDÉ ?</text>
<rect x="32" y="156" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="328" y="156" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="48" y="178" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">quelqu'un, à une date</text>
<text x="344" y="178" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">personne : c'est arrivé</text>
<text x="32" y="212" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">LE PÉRIMÈTRE ?</text>
<rect x="32" y="222" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="328" y="222" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="48" y="244" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">écrit, avec sa raison</text>
<text x="344" y="244" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">implicite, et il s'étend</text>
<text x="32" y="278" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">REPRENDRE LA MAIN ?</text>
<rect x="32" y="288" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="328" y="288" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="48" y="310" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">on sait refaire à la main</text>
<text x="344" y="310" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">plus personne ne sait</text>
<text x="32" y="344" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">QUI RÉPOND ?</text>
<rect x="32" y="354" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<rect x="328" y="354" width="280" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="48" y="376" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">un nom, qui sait expliquer</text>
<text x="344" y="376" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">« c'est l'IA »</text>
<text x="32" y="420" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">une seule case de droite suffit à faire basculer</text>
</svg>
<svg viewBox="0 0 320 624" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quatre tests distinguent déléguer et remettre. Déléguer : quelqu'un l'a décidé à une date, le périmètre est écrit avec sa raison, l'équipe sait encore refaire à la main, et un nom répond. Remettre : personne n'a décidé, le périmètre est implicite et s'étend, plus personne ne sait refaire, et la réponse devient « c'est l'IA ». Une seule case de ce côté suffit à faire basculer." class="diagram-svg diagram-narrow">
<text x="16" y="28" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.14em">QUATRE TESTS</text>
<text x="16" y="66" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Même geste.</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Pas le même acte.</text>
<rect x="16" y="117" width="20" height="14" rx="4" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="44" y="129" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600">déléguer</text>
<rect x="150" y="117" width="20" height="14" rx="4" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="3 3"></rect>
<text x="178" y="129" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.7">remettre</text>
<text x="16" y="166" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">QUI L'A DÉCIDÉ ?</text>
<rect x="16" y="176" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="198" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">quelqu'un, à une date</text>
<rect x="16" y="218" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="30" y="240" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">personne : c'est arrivé</text>
<text x="16" y="274" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">LE PÉRIMÈTRE ?</text>
<rect x="16" y="284" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="306" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">écrit, avec sa raison</text>
<rect x="16" y="326" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="30" y="348" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">implicite, et il s'étend</text>
<text x="16" y="382" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">REPRENDRE LA MAIN ?</text>
<rect x="16" y="392" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="414" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">on sait refaire à la main</text>
<rect x="16" y="434" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="30" y="456" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">plus personne ne sait</text>
<text x="16" y="490" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" opacity="0.55" letter-spacing="0.1em">QUI RÉPOND ?</text>
<rect x="16" y="500" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"></rect>
<text x="30" y="522" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600">un nom, qui sait expliquer</text>
<rect x="16" y="542" width="288" height="34" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 4"></rect>
<text x="30" y="564" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="500" opacity="0.7">« c'est l'IA »</text>
<text x="16" y="604" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-style="italic" opacity="0.6">une case pointillée suffit à basculer</text>
</svg>
<p><strong>Quelqu'un l'a décidé.</strong> Une délégation a un auteur et une date. Une remise est un constat qu'on fait après coup, souvent pendant un incident.</p>
<p><strong>Le périmètre est écrit.</strong> Sur mon projet, 67 <abbr title="Décisions d'architecture (ADR, Architecture Decision Records) : fiches courtes qui consignent un choix technique, son contexte et sa raison">décisions d'architecture</abbr> sont consignées, et chaque agent les lit avant un changement structurant. Elles portent surtout la <em>raison</em> de chaque règle. Une raison écrite est ce qui permet de rediscuter la règle plus tard. Sans elle, on obéit à l'outil.</p>
<p><strong>On sait reprendre la main.</strong> C'est le test le plus traître. En droit, tout reste révocable : on peut toujours couper l'agent. En pratique, si plus personne ne sait faire le travail, couper l'agent ne sert à rien.</p>
<blockquote><p>Une délégation qu'on ne sait plus reprendre est une remise qui s'ignore.</p></blockquote>
<p><strong>Un nom répond.</strong> « C'est l'IA qui s'est trompée » est la phrase qui trahit tout le reste. Un outil ne signe pas. Quand plus personne ne peut expliquer un livrable en deux minutes, la signature est déjà partie avec lui.</p>

<h2>Ce que je garde à la main</h2>
<p>Sur mon projet, un seul périmètre est réservé aux humains, et il l'est exprès. C'est la <abbr title="Surface exposée : tout ce qu'on peut atteindre depuis l'extérieur, donc tout ce qu'un attaquant peut viser">surface joignable</abbr> depuis l'extérieur du <abbr title="Système d'information hospitalier : l'ensemble des logiciels et des données d'un hôpital">système d'information hospitalier</abbr> : <abbr title="Secrets d'entrée : clés, jetons et identifiants qui protègent les points d'accès au système">secrets d'entrée</abbr>, <abbr title="Suppression destructive : effacement de données sans retour possible">suppressions destructives</abbr>. Une revue par quelqu'un d'autre que l'auteur y est obligatoire.</p>
<p>Nous aurions pu écrire un script pour la remplacer. Nous avons décidé que ce genre d'erreur devait coûter une conversation entre deux personnes.</p>
<p>Au-delà de ce périmètre, je garde deux choses : les <abbr title="Décision opposable : décision qu'on peut faire valoir contre quelqu'un, devant un juge ou un auditeur">décisions opposables</abbr>, celles qui engagent juridiquement quelqu'un, et les arbitrages de sécurité. Un modèle peut les préparer. Il ne peut pas les porter.</p>
<p>Ce qui m'inquiète le plus est ailleurs. Mon équipe a grandi ces six derniers mois, avec des stagiaires et des alternants. Eux apprennent le métier avec un agent à côté. Ils ne savent pas ce qu'ils délèguent, puisqu'ils ne l'ont jamais fait eux-mêmes.</p>
<p>Pour eux, le troisième test est vide dès le premier jour. La seule règle qui me paraît tenir : expliquer avant de fusionner. Pas réécrire, pas tout relire. Savoir dire pourquoi.</p>

<h2>Ce que je ne sais pas</h2>
<p><strong>Si la grande passation arrivera.</strong> Les essais discutent d'une superintelligence qui n'existe pas. Je n'ai rien à ajouter sur 2040, et je me méfie de qui prétend le contraire.</p>
<p><strong>Si la miniature prédit le grand modèle.</strong> Une équipe n'est pas une démocratie. Le rapprochement est une analogie, pas une démonstration.</p>
<p><strong>Où en est mon équipe.</strong> Je n'ai aucune mesure de notre <abbr title="Capacité de reprise : aptitude de l'équipe à refaire elle-même ce qu'elle a confié aux agents">capacité de reprise</abbr>. Je sais compter les défauts et l'étape qui les attrape. Je ne sais pas compter ce que nous ne savons plus faire.</p>
<p><strong>Ce que dit vraiment Teslo.</strong> Je n'ai pas lu son essai. Je ne cite que ce qui en circule, avec réserve.</p>

<h2>Ce qui reste aux humains</h2>
<p>Décider de ce qu'on confie, et le dire à voix haute.</p>
<p>Garder quelqu'un qui sait refaire. Pas pour refaire : pour que l'option de reprendre la main reste réelle.</p>
<p>Signer. Un livrable engage quelqu'un, et ce quelqu'un ne peut pas être un modèle.</p>
<p>Être en désaccord avec la machine, et avoir raison de l'être de temps en temps.</p>
<p>Transmettre le métier aux nouveaux, y compris celui qu'ils délégueront ensuite.</p>
<p>Rien de tout cela n'est un argument pour réduire les équipes. C'est même l'inverse. Supprimer les gens parce que les agents font le travail, c'est supprimer la seule capacité de reprise. C'est la passation rampante, version tableur.</p>

<h2>Quoi faire lundi matin</h2>
<ol>
<li><strong>Listez ce que votre équipe a délégué cette semaine.</strong> Pas ce que vous comptiez déléguer : ce qui l'a été, de fait.</li>
<li><strong>Passez chaque ligne aux quatre tests.</strong> Décidé, écrit, réversible, signé. Une case vide suffit à la classer en remise.</li>
<li><strong>Écrivez votre périmètre humain.</strong> Cinq lignes au plus : ce qu'aucun agent ne fusionne seul, et pourquoi.</li>
<li><strong>Faites un exercice de reprise.</strong> Une fois par itération, quelqu'un refait à la main une tâche déléguée. Si personne ne sait, vous avez votre réponse.</li>
<li><strong>Bannissez « c'est l'IA ».</strong> Chaque livrable a un nom capable de l'expliquer en deux minutes.</li>
</ol>
<p><strong>Lire la suite de la série :</strong> <a target="_blank" rel="noopener noreferrer" href="/posts/quality-is-executed">La qualité ne se relit pas. Elle s'exécute.</a> — le système qui remplace la relecture, et son unique périmètre humain. <a target="_blank" rel="noopener noreferrer" href="/posts/doctrine-as-code">La doctrine capitalise. Pas les modèles.</a> — pourquoi la raison d'une règle doit être écrite. <a target="_blank" rel="noopener noreferrer" href="/posts/po-is-dead-judgment-is-not">Le backlog n'a jamais été le métier</a> — qui signe quand la règle et le jugement divergent. <a target="_blank" rel="noopener noreferrer" href="/posts/agentic-ai-addiction">Encore un prompt</a> — pourquoi mon propre ressenti de vitesse n'est pas une preuve. <a target="_blank" rel="noopener noreferrer" href="/posts/software-factory">Software factory : d'où vient le mot, et ce que nous en faisons</a> — la chaîne entière, et ce qui y reste humain.</p>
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
