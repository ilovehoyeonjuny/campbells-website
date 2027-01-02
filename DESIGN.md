# Design: Campbell's Compounding Pharmacy website

## Feel
A calm, trustworthy family pharmacy for older patients, parents, pet owners and busy doctors' offices. Never cartoonish, never clinical-cold, never salesy.

## Colors
Two quiet colors and one loud one, all from the logo (decided Jan 1 2027; it was teal and two greens before, taken from the old website).

- Quiet 1, ink `#053a6d`: headings, header bar, footer, dark bands, normal buttons. It is the logo blue `#054886`, a touch darker so the green on it stays readable
- Quiet 2, pale blue `#edf3fa`: section backgrounds and cards. Helpers in the same family: `#dbe8f5` (top strip, icon fills, hovers, quiet words on ink), `#f6f9fd` (page behind white cards), slate `#3d6288` (secondary text, active tab)
- Loud, logo green `#28ba4c`: **only** the Refill buttons (top bar, home page, and the bar at the bottom on phones) and the second line of the home page headline. Words on it are `#04203c`
- Text `#16395c` on white. Rules `#c5d4e4`. Keyboard focus is the exact logo blue `#054886`

If something new needs to stand out, make it white on ink or ink on white. Don't give it the green, or Refill stops standing out. White on the green is too faint to read (2.6), so never use it. In `site.css` the colors are named by their job: `--ink`, `--pale`, `--loud`, `--on-loud`. The old class names `btn-mint` and `is-mint` now mean "the green button".

## Type
- Headings: Barlow 600 (same family as body text), tight tracking
- The home page headline alone is Barlow Condensed 700 in capitals, with the second line in the logo green. Don't use it anywhere else
- Body: Barlow 400, 500 and 600, never below 15px (small text is 16px on phones)

## Shape
One shape, the capsule from the logo badge: buttons, cards, photos and icon panels. Thin rules separate everything else.

## Components
- A plus opens something in place. An arrow goes to another page.
- Icons are line drawings, 2px strokes, aqua fill
- Every page ends with phone numbers. Service pages don't repeat them in the heading photo. Phones also get the fixed bar: Refill, Sugar Land, Kirby
- Keyboard focus is a 3px outline. Buttons and links you tap are at least 44px tall
- Service pages: short notes sit on open ruled rows (title on the left, text on the right on wide screens), not in boxes. "More services" is one aligned grid on every page
- Heading photos are calm scenery or the thing itself. No faces next to a condition, and nothing that assumes a visitor's hobby, gender or family
- Each pharmacy page shows a drawn street map of that pharmacy's neighbourhood in the heading. The roads are placed from a real map (OpenStreetMap, credited on the map), and tapping it opens directions
- Refill puts the two phone numbers in the heading as its main action. Prescribers puts phone and fax first, before the list

## Motion
The home page logo, headline, line and buttons rise in once, a beat apart, over about 2.5 seconds so a visitor who looks up late still catches it, and the photo drifts very slightly larger over the first seconds, then stays still. On the home page the photo cards and the "need help with" rows rise in once as you scroll to them, a moment apart. Nothing follows the scroll, loops or plays twice. Icons lift slightly on hover. Tap-to-open rows ease open, and buttons dip slightly when pressed. All motion is off when the visitor asks for less.

## Do
- Say "with a prescription" and "ask your doctor" next to anything medical
- Keep the FDA line on every medicine page
- Put useful sentences on the page, not behind a tap
- Show real, clear photos of the team. The team photo is small, so don't stretch it past about 700px wide on a computer
- The home page heading photo is a stock photo of compounding jars on a shelf (no people, no brands), edge to edge. The logo sits centred on the photo, and the photo fades into ink behind the headline and buttons. Every hero button, including "What is compounding?", sits inside the hero. The team photo has its own dark band above the locations. Swap the stock photo for Campbell's own shelves when they send one
- The home page has no map. Opening hours are the third card beside the two pharmacies, and each pharmacy page keeps its own street map
- On the home page, two sections in a row never use the same shape: photo cards, then rows on a pale blue band, then the dark team band, then the pharmacy cards
- Show today's hours at the top on every screen size

## Don't
- Promise free shipping, cures, or "no side effects"
- Collect patient information in any form
- Show today's hours as normal on a holiday
