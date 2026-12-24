import type { PostMetadata, PostContent } from '@/lib/posts'

export const metadata: PostMetadata = {
  slug: 'frity-taquin',
  date: '2026-12-24',
  tags: ['Games', 'AI'],
  draft: true
}

const englishContent: PostContent = {
  title: "Frity's 46 Moves",
  description: "A plastic sliding puzzle from a French cafeteria, a windsurfing portion of fries, and an AI to put the picture back together on Christmas Eve.",
  html: `<figure class="game-shot"><img src="/visuals/frity/taquin-photo.webp" alt="A scrambled Les Gum's sliding puzzle with a cream plastic frame, held in one hand in front of a Christmas pattern" width="1000" height="1236" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Fifteen tiles, one hole, and a portion of fries in pieces.</figcaption></figure>
<div class="post-tldr"><p><strong>TL;DR</strong> A childhood treasure from the grandparents' house: a sliding puzzle once given out by a French cafeteria chain. I showed a photo of it to an AI. It worked out the picture, then the shortest way back to it.</p></div>
<hr>
<p>The plastic has yellowed a little. The colours haven't moved.</p>
<p>It turned up today at the grandparents' house, in the middle of the Christmas meal. A childhood toy: a <abbr title="Sliding puzzle: a frame of square tiles with one gap, where you push tiles around to rebuild a picture">sliding puzzle</abbr> that fits in one hand, with no battery and no update to install.</p>
<p>I would have sworn it came from <abbr title="Carrefour: a large French supermarket chain">Carrefour</abbr>. The frame says <abbr title="Cafétéria Casino: the self-service restaurants of the French supermarket group Casino">Cafétéria Casino</abbr>. So much for memory.</p>
<h2>Welcome to Casinoland</h2>
<p>The little guy on the tiles is Frity, a cone of fries. He belongs to <strong>Les Gum's</strong>, a play on <em>légumes</em>, the French for vegetables. They were born in 1990, drawn by <abbr title="Pierre Tranchand: French comic artist, who signs as Pica">Pierre Tranchand</abbr>. He later drew <abbr title="Les Profs: a hugely popular French comic series about teachers"><em>Les Profs</em></abbr>.</p>
<p>Their comics came free with the kids' menu, seven in all. The cast is a parade of French puns:</p>
<ul>
<li><strong>Harry Cover</strong>, a green bean (<em>haricot vert</em>), runs the cafeteria.</li>
<li><strong>Hercule Poireau</strong>, a leek (<em>poireau</em>), is of course a detective.</li>
<li><strong>Fraise Astaire</strong>, a strawberry (<em>fraise</em>), plays in the band with Frity.</li>
<li><strong>Joe Banana</strong> drives a taxi. On the record sleeve, he has swapped the wheel for a guitar.</li>
</ul>
<p>They even had <a href="https://www.youtube.com/watch?v=ZjFLRb90Rdo" target="_blank" rel="noopener noreferrer">their own song</a>, in 1991, on a <abbr title="45: a small vinyl record with one song on each side, played at 45 revolutions per minute">45</abbr>. Click at your own risk: it will stay until New Year.</p>
<figure class="game-shot"><img src="/visuals/frity/les-gums-couvertures.webp" alt="The seven Les Gum's comic covers and the record sleeve: fruit and vegetable characters in a village of teapot and cooking-pot houses" width="632" height="876" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">The seven comics and the record, 1990 to 1992. Look for Frity on number 4. Art by Pierre Tranchand, © Cafétérias Casino / Marest. Covers via <a href="https://www.sanctuary.fr/objet/309108/" target="_blank" rel="noopener noreferrer">Sanctuary</a>.</figcaption></figure>
<blockquote>A tray, a toy, and dinner was a party.</blockquote>
<h2>One light per move</h2>
<p>I gave the photo to <abbr title="Claude: the AI assistant made by the American company Anthropic">Claude</abbr>. No box, no reference picture. It matched the edges of the tiles, and the windsurfer appeared.</p>
<p>Then came the route: <strong>46 moves</strong>. Each one lights a bulb.</p>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/frity/frity-46-coups-still.webp"><img src="/visuals/frity/frity-46-coups.webp" alt="The tiles slide one by one while a string of 46 lights comes on; at the end, Frity windsurfs in a Santa hat under the snow" width="720" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">All 46 moves, from my photo to the finished picture. The hat is a seasonal extra.</figcaption></figure>
<p>You cannot do better from this position. A second program tried everything that could fit in 44 moves and found nothing. An odd number is impossible, because of where the hole starts and ends. That leaves 46.</p>
<p>The puzzle has over ten trillion possible positions. The program looked at fewer than 900,000, in under a second. The nastiest scrambles need <a href="https://en.wikipedia.org/wiki/15_puzzle" target="_blank" rel="noopener noreferrer">80 moves</a>.</p>
<h2>What the machine leaves us</h2>
<p>It found the way in no time. It has never heard the click of a tile sliding home, or known the grandparents' house.</p>
<p>So if you go digging through a toy box tonight, take your time. Get it wrong, start again, pass it round the table.</p>
<p><strong>Merry Christmas, from Frity and me!</strong></p>
<hr>
<p><em>The history of Les Gum's comes from <a href="https://fr.wikipedia.org/wiki/Les_Gum%27s" target="_blank" rel="noopener noreferrer">their French Wikipedia page</a>, and the song's date from <a href="https://www.bide-et-musique.com/song/3713.html" target="_blank" rel="noopener noreferrer">Bide et Musique</a>. I found no trace of this particular puzzle.</em></p>`
}

const frenchContent: PostContent = {
  title: "Les 46 coups de Frity",
  description: "Un vieux taquin de cafétéria, une frite sur une planche à voile et une IA pour recoller l'image, le soir du réveillon.",
  html: `<figure class="game-shot"><img src="/visuals/frity/taquin-photo.webp" alt="Un taquin Les Gum's mélangé, au cadre en plastique crème, tenu dans une main devant un décor de Noël" width="1000" height="1236" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Quinze pièces, un trou et une frite en morceaux.</figcaption></figure>
<div class="post-tldr"><p><strong>TL;DR</strong> Un trésor d'enfance retrouvé chez les grands-parents : un taquin des cafétérias Casino. J'en ai montré une photo à une IA. Elle a deviné le dessin, puis le plus court chemin pour le reformer.</p></div>
<hr>
<p>Le plastique a un peu jauni. Les couleurs, elles, n'ont pas bougé.</p>
<p>Il est réapparu aujourd'hui chez les grands-parents, en plein repas de fête. Un jouet d'enfance : un <abbr title="Taquin : jeu de pièces carrées dans un cadre, avec une case vide, où l'on fait glisser les pièces pour reformer une image">taquin</abbr> qui tient dans une main, sans pile ni mise à jour à installer.</p>
<p>J'aurais juré qu'il venait de Carrefour. Sur le cadre, il est écrit <abbr title="Cafétéria Casino : les restaurants en libre-service du groupe de supermarchés Casino">Cafétéria Casino</abbr>. La mémoire aussi mélange les pièces.</p>
<h2>Bienvenue à Casinoland</h2>
<p>Le petit bonhomme du dessin s'appelle Frity. C'est un cornet de frites, de la bande des <strong>Gum's</strong>. Ces fruits et légumes sont nés en 1990 sous le crayon de <abbr title="Pierre Tranchand : dessinateur français de bande dessinée, qui signe aussi Pica">Pierre Tranchand</abbr>. Il dessinera plus tard <abbr title="Les Profs : série de bande dessinée humoristique sur la vie d'un lycée"><em>Les Profs</em></abbr>.</p>
<p>Leurs BD étaient offertes avec le menu enfant. Il y en a eu sept. Et quelle distribution&nbsp;:</p>
<ul>
<li><strong>Harry Cover</strong>, le haricot vert, tient la cafétéria.</li>
<li><strong>Hercule Poireau</strong> est détective, évidemment.</li>
<li><strong>Fraise Astaire</strong> joue dans le même orchestre que Frity.</li>
<li><strong>Joe Banana</strong> est chauffeur de taxi. Sur la pochette du disque, il a troqué le volant contre une guitare.</li>
</ul>
<p>Ils ont même eu <a href="https://www.youtube.com/watch?v=ZjFLRb90Rdo" target="_blank" rel="noopener noreferrer">leur chanson</a>, en 1991, sur un <abbr title="45 tours : petit disque vinyle, avec une chanson par face">45 tours</abbr>. Cliquez à vos risques et périls : elle restera jusqu'au Nouvel An.</p>
<figure class="game-shot"><img src="/visuals/frity/les-gums-couvertures.webp" alt="Les sept couvertures de BD des Gum's et la pochette du disque : des fruits et légumes dans un village de maisons en forme de théières et de marmites" width="632" height="876" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"><figcaption class="text-gray-500 dark:text-zinc-400">Les sept BD et le disque, de 1990 à 1992. Cherchez Frity sur le numéro 4. Dessins de Pierre Tranchand, © Cafétérias Casino / Marest. Couvertures&nbsp;: <a href="https://www.sanctuary.fr/objet/309108/" target="_blank" rel="noopener noreferrer">Sanctuary</a>.</figcaption></figure>
<blockquote>Un plateau, un jouet, et le repas devenait une fête.</blockquote>
<h2>Une ampoule par coup</h2>
<p>J'ai confié la photo à <abbr title="Claude : l'assistant d'intelligence artificielle de l'entreprise américaine Anthropic">Claude</abbr>. Il n'avait ni boîte ni modèle. Il a raccordé les bords des pièces, et la planche à voile est apparue.</p>
<p>Restait à trouver le chemin&nbsp;: <strong>46 coups</strong>. Chacun allume une ampoule.</p>
<figure class="game-shot"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/visuals/frity/frity-46-coups-still.webp"><img src="/visuals/frity/frity-46-coups.webp" alt="Les pièces glissent une à une pendant qu'une guirlande de 46 ampoules s'allume ; à la fin, Frity fait de la planche à voile sous la neige, en bonnet de Noël" width="720" height="720" loading="lazy" decoding="async" data-gallery-image="true" class="cursor-pointer"></picture><figcaption class="text-gray-500 dark:text-zinc-400">Les 46 coups, de ma photo à l'image finale. Le bonnet est offert par la maison.</figcaption></figure>
<p>Impossible de faire mieux depuis cette position. Un second programme a cherché toutes les solutions en 44 coups ou moins, sans en trouver. Un nombre impair est exclu, à cause des cases de départ et d'arrivée du trou. Il reste donc 46.</p>
<p>Ce jeu compte plus de dix mille milliards de positions. Le programme en a examiné moins de 900 000, en moins d'une seconde. Les pires mélanges demandent <a href="https://en.wikipedia.org/wiki/15_puzzle" target="_blank" rel="noopener noreferrer">80 coups</a>.</p>
<h2>Ce que la machine nous laisse</h2>
<p>Elle a trouvé le chemin en un clin d'œil. Elle n'a jamais entendu le petit clac d'une pièce qui se cale, ni connu la maison des grands-parents.</p>
<p>Alors, si vous fouillez ce soir dans une vieille caisse à jouets, prenez votre temps. Trompez-vous, recommencez, faites tourner autour de la table.</p>
<p><strong>Joyeux Noël, de la part de Frity et de moi&nbsp;!</strong></p>
<hr>
<p><em>L'histoire des Gum's vient de <a href="https://fr.wikipedia.org/wiki/Les_Gum%27s" target="_blank" rel="noopener noreferrer">leur page Wikipédia</a>, et la date de la chanson de <a href="https://www.bide-et-musique.com/song/3713.html" target="_blank" rel="noopener noreferrer">Bide et Musique</a>. Je n'ai trouvé aucune trace de ce taquin précis.</em></p>`
}

export function getContent(locale: 'fr' | 'en'): PostContent {
  return locale === 'fr' ? frenchContent : englishContent
}
