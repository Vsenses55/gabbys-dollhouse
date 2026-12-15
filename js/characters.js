// ---------------------------------------------------------------------------
// One list of characters for the whole site.
//   - The homepage carousel uses the entries listed in CAROUSEL (needs `image` + `bio`).
//   - The Characters page grid uses every entry (needs `cardImage` + `cardBio`).
// Add a character here and it shows up everywhere it applies.
//
// Card images: transparent PNG/WebP, 3:4 portrait, character bottom-aligned
// (feet on the bottom edge). FPO exports from Figma live in characters/fpo/.
// ---------------------------------------------------------------------------
window.GD_CHARACTERS = [
  {
    id: 'gabby',
    name: 'Gabby',
    cardImage: 'assets/img/characters/fpo/gabby.webp',
    alt: 'Gabby waving, in cat-ear headband, striped top and jeans',
    cardBio: 'When Gabby and Pandy score party passes to DJ Catnip’s music festival, they board a groovy bus to watch shows featuring all their favorite Gabby Cats.',
  },
  {
    id: 'pandy-paws',
    name: 'Pandy Paws',
    image: 'assets/img/characters/pandy-paws.webp',
    cardImage: 'assets/img/characters/fpo/pandy-paws.webp',
    alt: 'Pandy Paws, a white and black panda-cat with a striped bag',
    bio: 'Pandy Paws (part panda, part cat of course), is Gabby’s best stuffed animal friend. Always up for adventures, hugs, or snacks, he’s the perfect cat to get into all sorts of mischief with! But watch out...he may just surprise you with a HUG ATTACK! He makes a pretty good snuggle buddy, so don’t worry too much.',
    cardBio: 'Pandy Paws (part panda, part cat of course), is Gabby’s best stuffed animal friend. Always up for adventures, hugs, or snacks, he’s the perfect cat...',
  },
  {
    id: 'cakey-cake',
    name: 'Cakey Cat',
    carouselName: 'Cakey Cake',
    image: 'assets/img/characters/cakey-cake.webp',
    cardImage: 'assets/img/characters/fpo/cakey-cake.webp',
    alt: 'Cakey Cat, a smiling kitty cupcake with rainbow sprinkles',
    bio: 'Half kitty, half cupcake, Cakey Cat is the easily-excitable cupcake in the kitchen! Spunky yet sensitive, Cakey can go from super happy to really worried in the blink of an eye. Keep an eye out for his sprinkles, because they’ll let you know exactly what he’s feeling.',
    cardBio: 'Half kitty, half cupcake, Cakey Cat is the easily-excitable cupcake in the kitchen! Spunky yet sensitive, Cakey can go from super happy to really...',
  },
  {
    id: 'catrat',
    name: 'CatRat',
    cardImage: 'assets/img/characters/fpo/catrat.webp',
    alt: 'CatRat, a blue cat-rat with a striped tail',
    cardBio: 'Meet CatRat, the playful, squeezable, collector of all things shiny. Thanks to his delicate bone structure, there’s no space too small for him to...',
  },
  {
    id: 'mercat',
    name: 'MerCat',
    carouselName: 'MerCat',
    image: 'assets/img/characters/mercat.webp',
    cardImage: 'assets/img/characters/fpo/mercat.webp',
    alt: 'MerCat, a mint-green mermaid kitty with a sparkly scaled tail',
    bio: 'MerCat believes there’s nothing more important than feeling good, looking good, and doing good. As the resident scientist, she can always be found in the bathroom and in the middle of a “spa science” experiment trying to find a cure or solution.',
    cardBio: 'MerCat believes there’s nothing more important than feeling good, looking good, and doing good. As the resident scientist, she can always be found...',
  },
  {
    id: 'dj-catnip',
    name: 'DJ Catnip',
    cardImage: 'assets/img/characters/fpo/dj-catnip.webp',
    alt: 'DJ Catnip, a purple cat in a pink hoodie with long striped legs',
    cardBio: 'The hoodie-wearing DJ Catnip is the group’s music specialist. From jamming on instruments to mixing up beats, Catnip uses music to help everyone...',
  },
  {
    id: 'kitty-fairy',
    name: 'Kitty Fairy',
    cardImage: 'assets/img/characters/fpo/kitty-fairy.webp',
    alt: 'Kitty Fairy, a pink fairy cat with a flower crown and wings',
    cardBio: 'Meet Kitty Fairy, the tiny cat with wings who lives in the Fairy Tail Garden. Very gentle and nurturing, Kitty Fairy likes to keep a caring eye on...',
  },
  {
    id: 'pillow-cat',
    name: 'Pillow Cat',
    cardImage: 'assets/img/characters/fpo/pillow-cat.webp',
    alt: 'Pillow Cat, a long striped pillow-shaped cat',
    cardBio: 'Pillow Cat is the homebody cat that is content to lie around all day. She’s often found sleeping in the bedroom, which is exactly where she stays when...',
  },
  {
    id: 'carlita',
    name: 'Carlita',
    cardImage: 'assets/img/characters/fpo/carlita.webp',
    alt: 'Carlita, a purple cat-shaped toy car',
    cardBio: 'Meet Carlita, part racecar and part cat, she’s charismatic, outgoing, and very confident...as long as she’s doing things she already knows she’s good...',
  },
  {
    id: 'baby-box',
    name: 'Baby Box',
    image: 'assets/img/characters/baby-box.webp',
    cardImage: 'assets/img/characters/fpo/baby-box.webp',
    alt: 'Baby Box, a cardboard box kitty in a heart dress',
    bio: 'Baby Box is inventive, hardworking, and creative. Whenever there’s a problem, this resourceful cat can always be counted on to create or invent just the thing to save the day!',
    cardBio: 'Baby Box is inventive, hardworking, and creative. Whenever there’s a problem, this resourceful cat can always be counted on to create or invent just...',
  },
  {
    id: 'marty',
    name: 'Marty the Party Cat',
    cardImage: 'assets/img/characters/fpo/marty.webp',
    alt: 'Marty the Party Cat, a stretchy cat with long arms and legs and wheeled sneakers',
    cardBio: 'Marty the Party Cat is an exuberant goofball with long arms and legs that can stretch and wheels that pop out of his sneakers. His big heart and ability...',
  },
];

// Homepage carousel order (ids from the list above)
window.GD_CAROUSEL = ['cakey-cake', 'mercat', 'pandy-paws', 'baby-box'];

// ---- Characters page: build the grid from the list ----
(() => {
  const grid = document.querySelector('[data-character-grid]');
  if (!grid) return;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  grid.innerHTML = window.GD_CHARACTERS.map((c, i) => `
    <li class="char-card" data-reveal style="--reveal-delay: ${(i % 3) * 120}ms">
      <div class="char-card__img"><img src="${c.cardImage}" width="300" height="400" alt="${esc(c.alt)}" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'"></div>
      <div class="char-card__body">
        <h2 class="t-h3 c-primary trim-cap">${esc(c.name)}</h2>
        <p class="t-body c-body">${esc(c.cardBio)}</p>
      </div>
    </li>`).join('');
})();
