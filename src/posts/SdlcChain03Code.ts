import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'sdlc-chain-03-code',
  date: '2026-12-24',
  tags: ['Software', 'AI', 'Opinion'],
  draft: true
}

const englishContent: PostContent = {
  title: "Write the Code, and What Contradicts It",
  description: "The same agent writes the function and the test that approves it. Three safeguards help us get tests that can fail, including one that protects the tests themselves.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> When one <abbr title="Agent: a program built on a language model that reads, writes and runs commands to complete a task.">agent</abbr> writes both the code and its tests, both can share the same mistake. We ask for tests that fail first, rules tried against hundreds of random cases, and a written reason to touch a test once review has started.</p></div>
<hr>
<p>An agent writes a function, then a test that approves it. Everything is green. If the agent misread the rule, it misread it twice.</p>
<p>A test is worth something only if it can contradict the code. On <abbr title="Fictitious codename: the real project, its products and its vendor are anonymized.">Solstice*</abbr>, we try to provoke that contradiction in three ways.</p>
<h2>First, watch the test fail</h2>
<p>The agent starts from the acceptance criterion. It writes the scenario, runs it, sees it fail, then fixes the code. A test that passes before the fix does not test the fix.</p>
<p>An invented example, about a message whose reply got lost:</p>
<pre><code>transport.loseTheReply()
await send(request)

await expect(send(request)).rejects.toThrow('uncertain result')
expect(transport.sent).toBe(1)</code></pre>
<p>The last line matters most. In a hospital, sending the same request twice can do more harm than sending nothing.</p>
<h2>Then, state the rule</h2>
<p>An example checks a case the author thought of. For critical rules we also write a <abbr title="A test that states a rule that must always hold, then tries it on many random cases.">property-based test</abbr>. You state what must always hold, and the machine hunts for the case that breaks it.</p>
<svg viewBox="0 0 640 456" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An example test tries one case. A property test tries 200 cases on every proposal and 5,000 every night for the same rule." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">ONE RULE, HOW MANY TRIES</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Examples reassure. Rules search.</text>
<text x="32" y="122" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">1</text>
<text x="32" y="144" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">hand-written example</text>
<circle cx="256" cy="118" r="4" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="32" y="200" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">200</text>
<text x="32" y="222" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">cases on every proposal</text>
<path d="M256 186 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M256 195 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M256 204 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M256 213 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M256 222 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<text x="32" y="300" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">5,000</text>
<text x="32" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">cases every night</text>
<path d="M256 262 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 265.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 269 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 272.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 276 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 279.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 283 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 286.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 290 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 293.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 297 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 300.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 304 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 307.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 311 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 314.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 318 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 321.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 325 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 328.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 332 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 335.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 339 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 342.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 346 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 349.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 353 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 356.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 360 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 363.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 367 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 370.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 374 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 377.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 381 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 384.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 388 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 391.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 395 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 398.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 402 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 405.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 409 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 412.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 416 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 419.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 423 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 426.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 430 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 433.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
</svg>
<svg viewBox="0 0 320 492" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An example test tries one case. A property test tries 200 cases on every proposal and 5,000 every night for the same rule." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">ONE RULE, MANY TRIES</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">One case soothes.</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Rules search.</text>
<text x="16" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">1</text>
<text x="120" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">hand-written example</text>
<circle cx="20" cy="158" r="4" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="16" y="206" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">200</text>
<text x="120" y="204" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">cases per proposal</text>
<path d="M20 226 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 235 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 244 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 253 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 262 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 271 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<text x="16" y="314" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">5,000</text>
<text x="120" y="312" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">cases every night</text>
<path d="M18 332 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 334.88 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 337.76 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 340.64 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 343.52 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 346.4 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 349.28 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 352.16 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 355.04 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 357.92 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 360.8 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 363.68 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 366.56 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 369.44 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 372.32 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 375.2 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 378.08 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 380.96 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 383.84 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 386.72 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 389.6 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 392.48 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 395.36 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 398.24 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 401.12 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 404 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 406.88 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 409.76 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 412.64 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 415.52 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 418.4 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 421.28 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 424.15999999999997 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 427.03999999999996 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 429.92 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 432.8 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 435.68 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 438.56 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 441.44 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 444.32 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 447.2 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 450.08 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 452.96 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 455.84 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 458.72 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 461.6 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 464.48 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 467.36 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 470.24 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 473.12 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
</svg>
<p>A good property also covers the legitimate case. A guard that turns everyone away passes every refusal test. You have to check that it lets the right people in.</p>
<blockquote><p>A bricked-up door is very secure. Nobody would call it a door.</p></blockquote>
<h2>Last, protect the tests</h2>
<p>An agent facing a failing test has two options: fix the code or loosen the test. The second is shorter.</p>
<p>Since mid-December, once a first review has happened, changing or deleting an existing test requires a reason written into the history. Without one, the checks fail. Adding a test remains free.</p>
<p>The reason may be a poor one, and no program will notice. But it is visible, and the reviewer knows where to look.</p>
<h2>A review before the review</h2>
<p>Before publishing, the agent asks for a first read from another agent that has not seen its work. It does not count as proof. It saves a review round that would have gone on an oversight.</p>
<p>We capped it at three runs per branch per day. Without a cap, the agent keeps fixing until it gets no remarks at all, and the code grows with each pass.</p>
<h2>What still belongs to humans</h2>
<p>Stating the rule. An agent can try 5,000 cases against a wrong rule and pass them all.</p>
<p>Deciding when a component that is ready becomes one that is connected, too. A connector tested on made-up data is still a closed connector.</p>
<hr>
<p><strong>The series, step 3 of 11.</strong> Previous: <a href="/posts/sdlc-chain-02-mandate">An Agent Needs a Mandate, Not a Vacant Lot</a> · Next: <a href="/posts/sdlc-chain-04-proposal">An Open Pull Request Is Not a Delivery</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice*: the rules, dates and orders of magnitude come from the repository and its tooling, read on 24 December 2026. Figures are rounded on purpose and code samples are invented. Internal, no link.</li>
</ul>`
}

const frenchContent: PostContent = {
  title: "Écrire le code et sa contradiction",
  description: "Le même agent écrit la fonction et le test qui l'approuve. Trois garde-fous nous aident à obtenir des tests capables d'échouer, dont un qui protège les tests eux-mêmes.",
  html: `<div class="post-tldr"><p><strong>TL;DR</strong> Quand le même <abbr title="Agent : programme bâti sur un modèle de langage, qui lit, écrit et exécute des commandes pour accomplir une tâche.">agent</abbr> écrit le code et ses tests, les deux peuvent partager la même erreur. Nous demandons des tests qui échouent d'abord, des règles essayées sur des centaines de cas tirés au hasard, et une justification écrite pour toucher à un test après la revue.</p></div>
<hr>
<p>Un agent écrit une fonction, puis un test qui la valide. Tout est vert. Si l'agent a mal compris la règle, il l'a mal comprise deux fois.</p>
<p>Un test ne vaut quelque chose que s'il peut contredire le code. Sur <abbr title="Nom de code fictif : le projet réel, ses produits et son éditeur sont anonymisés.">Solstice*</abbr>, nous essayons de provoquer cette contradiction de trois façons.</p>
<h2>D'abord, voir le test échouer</h2>
<p>L'agent part du critère d'acceptation. Il écrit le scénario, le lance, constate l'échec, puis corrige. Un test qui passe avant la correction ne teste pas la correction.</p>
<p>Exemple inventé, sur un envoi dont la réponse s'est perdue :</p>
<pre><code>transport.perdreLaReponse()
await envoyer(demande)

await expect(envoyer(demande)).rejects.toThrow('résultat incertain')
expect(transport.envois).toBe(1)</code></pre>
<p>La dernière ligne est la plus importante. Dans un hôpital, envoyer deux fois la même demande peut faire plus de dégâts que ne rien envoyer.</p>
<h2>Ensuite, énoncer la règle</h2>
<p>Un exemple vérifie un cas auquel l'auteur a pensé. Pour les règles critiques, nous écrivons aussi un <abbr title="Test qui énonce une règle toujours vraie, puis l'essaie sur de nombreux cas tirés au hasard.">test par propriétés</abbr>. On y énonce ce qui doit toujours être vrai, et la machine cherche le cas qui casse.</p>
<svg viewBox="0 0 640 456" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un test par exemple essaie un cas. Un test par propriétés essaie 200 cas à chaque proposition et 5 000 chaque nuit pour la même règle." class="diagram-svg diagram-wide">
<text x="32" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">UNE RÈGLE, COMBIEN D’ESSAIS</text>
<text x="32" y="72" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">L’exemple rassure. La règle cherche.</text>
<text x="32" y="122" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">1</text>
<text x="32" y="144" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">exemple écrit à la main</text>
<circle cx="256" cy="118" r="4" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="32" y="200" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">200</text>
<text x="32" y="222" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">cas tirés à chaque proposition</text>
<path d="M256 186 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M256 195 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M256 204 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M256 213 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M256 222 H607" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<text x="32" y="300" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">5 000</text>
<text x="32" y="322" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">cas tirés chaque nuit</text>
<path d="M256 262 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 265.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 269 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 272.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 276 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 279.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 283 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 286.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 290 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 293.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 297 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 300.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 304 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 307.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 311 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 314.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 318 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 321.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 325 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 328.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 332 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 335.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 339 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 342.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 346 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 349.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 353 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 356.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 360 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 363.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 367 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 370.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 374 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 377.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 381 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 384.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 388 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 391.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 395 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 398.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 402 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 405.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 409 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 412.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 416 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 419.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 423 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 426.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 430 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
<path d="M256 433.5 H602.5" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 3.5"></path>
</svg>
<svg viewBox="0 0 320 492" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un test par exemple essaie un cas. Un test par propriétés essaie 200 cas à chaque proposition et 5 000 chaque nuit pour la même règle." class="diagram-svg diagram-narrow">
<text x="16" y="32" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14.5" font-weight="600" opacity="0.55" letter-spacing="0.12em">UNE RÈGLE, DES ESSAIS</text>
<text x="16" y="68" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">Un cas rassure.</text>
<text x="16" y="100" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">La règle cherche.</text>
<text x="16" y="136" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">1</text>
<text x="120" y="134" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">exemple écrit à la main</text>
<circle cx="20" cy="158" r="4" fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-opacity="0.7" stroke-width="2"></circle>
<text x="16" y="206" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">200</text>
<text x="120" y="204" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">cas par proposition</text>
<path d="M20 226 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 235 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 244 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 253 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 262 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<path d="M20 271 H299" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 9"></path>
<text x="16" y="314" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" font-weight="650">5 000</text>
<text x="120" y="312" fill="currentColor" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" opacity="0.65">cas chaque nuit</text>
<path d="M18 332 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 334.88 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 337.76 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 340.64 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 343.52 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 346.4 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 349.28 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 352.16 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 355.04 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 357.92 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 360.8 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 363.68 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 366.56 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 369.44 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 372.32 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 375.2 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 378.08 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 380.96 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 383.84 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 386.72 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 389.6 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 392.48 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 395.36 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 398.24 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 401.12 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 404 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 406.88 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 409.76 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 412.64 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 415.52 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 418.4 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 421.28 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 424.15999999999997 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 427.03999999999996 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 429.92 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 432.8 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 435.68 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 438.56 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 441.44 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 444.32 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 447.2 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 450.08 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 452.96 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 455.84 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 458.72 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 461.6 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 464.48 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 467.36 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 470.24 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
<path d="M18 473.12 H303.12" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 2.88"></path>
</svg>
<p>Une bonne propriété comprend aussi le cas légitime. Une protection qui refuse tout le monde réussit tous les tests de refus. Il faut vérifier qu'elle laisse passer ceux qui ont le droit.</p>
<blockquote><p>Une porte murée est très sûre. Personne ne la prendrait pour une porte.</p></blockquote>
<h2>Enfin, protéger les tests</h2>
<p>Un agent dont le test échoue a deux solutions : corriger le code, ou assouplir le test. La seconde est plus courte.</p>
<p>Depuis la mi-décembre, après une première revue, modifier ou supprimer un test existant exige un motif écrit dans l'historique. Sans motif, les contrôles échouent. Ajouter un test reste libre.</p>
<p>Le motif peut être mauvais, et aucun programme ne le verra. Mais il est visible, et le relecteur sait où regarder.</p>
<h2>Une relecture avant la relecture</h2>
<p>Avant de publier, l'agent demande une première lecture à un autre agent, qui n'a pas vu son travail. Elle ne compte pas comme preuve. Elle évite d'user un tour de revue sur un oubli.</p>
<p>Nous l'avons limitée à trois passages par jour et par branche. Sans limite, l'agent corrige jusqu'à ne plus recevoir une seule remarque, et le code grossit à chaque passage.</p>
<h2>Ce qui reste aux humains</h2>
<p>Énoncer la règle. Un agent peut essayer 5 000 cas contre une règle fausse et les réussir tous.</p>
<p>Décider aussi quand un composant prêt devient un composant branché. Un connecteur testé sur des données inventées reste un connecteur fermé.</p>
<hr>
<p><strong>La série, étape 3 sur 11.</strong> Précédent : <a href="/posts/sdlc-chain-02-mandate">L'agent a besoin d'un mandat, pas d'un terrain vague</a> · Suivant : <a href="/posts/sdlc-chain-04-proposal">Une proposition ouverte n'est pas une livraison</a></p>
<h2>Sources</h2>
<ul>
<li>Solstice* : les règles, les dates et les ordres de grandeur viennent du dépôt et de ses outils, relevés le 24 décembre 2026. Les chiffres sont arrondis exprès et les exemples de code sont inventés. Interne, sans lien.</li>
</ul>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
