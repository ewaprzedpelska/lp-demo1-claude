# BRIEF: Product Concept Landing Page (SWPS Product Design, sprint DEFINE)

This file is the single source of truth for the project. Read all of it before you do anything.

## 0. How to work with me

- Reply to me in Polish throughout the project. Code, comments and commit messages in English.
- All on-screen copy is Polish and must match section 9 of this brief exactly. Do not rewrite, shorten or "improve" it without asking. If a sentence does not fit a layout, tell me and propose a shorter version for approval.
- Items marked **DRAFT** are placeholders the team has not confirmed yet. Build with them, but list every DRAFT you rely on in PLAN.md under "Open items" so we can replace them later in one place.
- There are two hard stop points: after the plan (step 1) and after the hero variants (step 2). Stop there and wait for my approval.
- I am usually at the computer: ask short questions (AskUserQuestion) when a decision really matters, instead of guessing.
- Ask before adding any dependency that is not listed in section 4.
- If two parts of this brief contradict each other, ask. Do not guess.
- Commit after every step with a clear message.

## 1. What we are building and why

We are a team of three (Ewa, Zuza, Sylwester) on the postgraduate Product Design (UXD) programme at SWPS University in Warsaw. This is the deliverable of the DEFINE sprint.

The assignment, summarised from the course brief:

- Goal: identify a real user problem, understand user needs and produce a first concept of a digital product, based on 10 interviews, market analysis and benchmarking.
- Main question: what problem are we solving, for whom, and why is it worth solving?
- Deliverable: an extensive, **interactive Product Concept Landing Page** that presents the problem statement, the target group, an interactive persona, an interactive Customer Journey Map with key needs and user insights, the first product concept and value proposition, and the key hypotheses that still need validation.
- The page must clearly communicate what problem we want to solve and why the proposed product makes sense. It must be **published on the web**. Course tools: Google AI Studio and Figma.
- Assessment criteria: relevance of the problem, quality of research, credibility of insights, understanding of users, coherence of the concept, quality of presentation.

How the page is used: **the landing page is our presentation.** At Demo Day we have 10 minutes, the page is projected on a screen, three of us speak, and the audience is fellow students plus two lecturers (one of them does not know our project). The lecturer asked for loose storytelling rather than slides, one main persona, and no elaborate app screens. Some parts of the page are not read aloud and only "hang" there for people who want to check our evidence. After Demo Day the page stays online as a reference.

## 2. The product in one paragraph

A mobile app for parents who raise a child in two homes after a separation. Launch market: Poland. The problem: arrangements about the child are scattered across SMS, WhatsApp, e-mail, Librus (the Polish school e-register), calendars and spreadsheets, and the whole organisation usually rests on one parent. The other parent is often not hostile, just not involved. Core features: a shared care calendar, messages with a clear status (read, confirmed, needs a reply), tasks with one owner and a deadline, expenses approved before they happen and split automatically, a tone filter that suggests calmer wording, and a shared photo space for good moments ("Nasze dziecko"). Values: calm, the child's wellbeing, everything in one place, less conflict, cooperation (not "agreement" or "compromise"). We design for roles, not genders: the parent who organises and the parent who should join.

The product has no name yet. Use one constant `PRODUCT_NAME` in `src/content/pl.ts` with the value `"NAZWA"` (**DRAFT**) so it is obvious on screen until we choose.

## 3. Required skills and workflow (our anti-slop rules)

### 3.1 Skills

Use the installed Impeccable skill and the official GSAP skills. Check that they are installed before you start and tell me if anything is missing; do not install anything yourself.

- **Impeccable** (pbakaus/impeccable): design vocabulary, commands and curated anti-patterns.
- **GSAP skills** (greensock/gsap-skills): correct, modern GSAP, ScrollTrigger, Flip, SplitText, DrawSVG, React integration and performance.
- **Figma MCP** (required): read our whole FigJam board, every section with get_figjam and every image with get_screenshot (node ids in section 11). You must see exactly what we wrote and pinned there. If the board and BRIEF.md disagree, ask me.

Use the actual installed skill instructions rather than approximating their functionality. If a command's syntax differs from what I write here (for example `/impeccable shape` versus `/impeccable:shape`), inspect the installed SKILL.md and follow the documented usage. Do not install additional skills and do not run unverified scripts. Do not skip the analysis and design stages and jump straight into coding.

### 3.2 Workflow

1. **Shape** with `/impeccable shape`: analyse the audience in the room, the 10-minute story and the job of every section. Write `PLAN.md` (section by section: what the audience must understand, what they should feel, what moves them to the next section, spoken time) and `DESIGN.md` (colour tokens with hex values, type scale, chosen fonts with proof that they support Polish, grid, spacing, motion principles and easing). List open questions and all DRAFT items. **Stop and wait for approval.**
2. **Hero exploration:** build the 13 new concepts from the "Hero shortlist" in section 6 as standalone files in `hero-lab-2/`, plus `hero-lab-2/index.html` that links them and the four concepts in `hero-lab.html`. Each concept shows both states: the problem state (hero) and the resolved state (the closing section). **Stop and wait for my choice.**
3. **Build the whole page statically:** every section with real copy from `src/content/pl.ts`, final layout, no motion yet. I check content and order on a projector.
4. **Motion and interaction** with `/impeccable animate` and the GSAP skills, following section 6.
5. **Quality pass:** `/impeccable polish`, then `/impeccable critique` and `/impeccable audit`. Fix what they find and write the list of changes into `CHANGELOG.md`. Use other Impeccable commands (`typeset`, `quieter`, `bolder`, `distill`, `clarify`) where the critique points to them.

### 3.3 Anti-slop rules (hard rules)

The page must not look AI-generated. Our previous attempt (a Stitch export, see section 11) looked generic: rounded pastel cards, badge labels everywhere, a timeline of identical boxes. Do not reproduce that look.

Typography:
- **Never use Fraunces.** Do not use the usual AI defaults as the brand face: Inter, Roboto, Arial, Poppins, Montserrat, Space Grotesk, Bricolage Grotesque, Playfair Display, DM Serif, Cormorant.
- Every font must render all Polish characters, upper and lower case: ą ć ę ł ń ó ś ź ż Ą Ć Ę Ł Ń Ó Ś Ź Ż. Put a test line on the hero lab page and check it.
- Maximum two families plus, if the chosen hero needs it, one heavy condensed display face.
- Self-host fonts as woff2 in `public/fonts` (latin-ext subset), or load them from Google Fonts. No other font hosts.

Colour:
- No purple-to-blue gradients, no neon on black, no glassmorphism, no default Tailwind palettes (slate, indigo), no pale blue-grey backgrounds, no "cream plus serif plus rust" cliché.
- Use the palettes from section 7. One dominant colour, one support, one sharp accent.

Layout and components:
- No generic SaaS template (hero, three feature cards, testimonials, pricing, CTA). This is a story page.
- No cards inside cards, no icon-in-a-circle feature grids, no coloured accent bars on cards, no tracked-caps "eyebrow" labels above every heading, no decorative 01/02/03 numbering, no badge pills on every block, no drop shadow on everything.
- No stock photos, no stock 3D blobs, no emoji used as icons, no fake testimonials, no invented numbers.
- Icons: one consistent line set at one stroke weight (Phosphor or Lucide) or custom SVG. App icons in the "many tools" moments are invented letter tiles with the tool name (for example a tile "W" labelled "WhatsApp"), not real brand logos. Ask me before using any real logo.

Copy:
- **Never use the en dash (–) or the em dash (—) anywhere in on-screen copy.** Use commas, colons or two sentences. For number ranges write "od 75 do 80%". Before every commit run `grep -rn "[–—]" src` and fix any hit.
- Polish quotation marks „…”. No exclamation marks in headlines. No marketing words like "rewolucyjny", "bezproblemowo", "magia", "wszystko, czego potrzebujesz".
- Do not invent claims, quotes, statistics or features. Everything on the page comes from section 9.

Motion:
- Every animation must carry meaning in the story and be describable in one sentence. No decorative parallax, no bounce or elastic easing, no scroll-jacking that fights the presenter.
- `prefers-reduced-motion: reduce` gets a complete static version with the same information (final states shown, no autoplay).

## 4. Tech stack (must import cleanly into Google AI Studio)

The page will be pushed to GitHub and imported into Google AI Studio Build mode, which uses a React frontend by default. Keep everything standard.

- Vite + React + TypeScript. `npm run dev`, `npm run build`, `npm run preview`.
- Styling: plain CSS with custom properties. One `src/styles/tokens.css` (colours, type scale, spacing, easing) and CSS Modules per component. No Tailwind, no UI kit.
- Motion: `gsap` (core, ScrollTrigger, Flip, SplitText, DrawSVGPlugin; all free) with `@gsap/react` (`useGSAP`). Lenis for smooth scrolling only if it does not break keyboard navigation and the presenter flow; ask first.
- Icons: `@phosphor-icons/react` or `lucide-react` (pick one).
- No backend, no API keys, no Gemini calls, no analytics, no cookies, no forms.
- **All copy lives in `src/content/pl.ts`** as typed data. Components never contain hard-coded Polish text. The team will edit copy there, also later inside AI Studio.
- Assets: `public/images` (WebP or JPEG, optimised, with Polish alt texts), `public/fonts`. No remote images, so the page also works when the venue Wi-Fi fails (we will keep `npm run preview` running locally as a backup).
- Suggested structure: `src/sections/*`, `src/components/*`, `src/motion/*`, `src/presenter/*`, `src/content/pl.ts`, `src/styles/*`.
- `README.md` in Polish: how to run, how to edit copy, how to import into AI Studio (push to GitHub, then Build mode, "+" menu, "Import from GitHub").

## 5. Presentation mode (the page is a live talk)

- Every section is a "stop". Keyboard: `ArrowDown`, `PageDown` and `Space` go to the next stop; `ArrowUp` and `PageUp` go back; `Home` goes to the hero. Presenter clickers send `PageDown` and `PageUp`, so those must work.
- Sections with inner steps (Customer Journey stages, the feature walkthrough, hypotheses) advance their inner step first and only then move to the next section, like builds in Keynote.
- Sections marked "quiet" (not spoken) are skipped by the keyboard flow but stay reachable by normal scrolling.
- Key `T` toggles a discreet presenter timer in a corner: total countdown from 10:00 plus the time budget of the current section (section 6). It turns the accent colour when a section runs over. Key `R` resets it. Hidden by default.
- Design for a projector at 1920×1080 and a laptop at 1366×768 at 100% zoom: headings readable from the back of a room, body text at least 20px on the projector. The page must also work as a normal scrolling page on a laptop and a phone.

## 6. Page structure, interactions and timings

Spoken times come from our board (10 minutes in total). Section ids are suggestions.

| # | Section id | Spoken time | Purpose |
| --- | --- | --- | --- |
| 1 | `hero` | 1 min | Spoken intro and the visual motif of the problem, then the official problem statement |
| 2 | `ida` | 1 min | "Ida has a problem": the persona |
| 3 | `tydzien` | 1 min | "How does she cope?": one Customer Journey |
| 4 | `nie-jest-sama` | 1 min | "Ida is not alone": numbers, target group, why existing apps do not solve it |
| 5 | `pomoc` | 3 min | "How might we help her?": concept, feature walkthrough, vision, answers to fears |
| 6 | `hipotezy` | 1 min | "What do we start with tomorrow?": hypotheses |
| 7 | `skad` | quiet | "How do we know?": evidence links, bibliography, team |
| 8 | `klamra` | 1 min | Closing: the hero motif resolved, stays on screen during Q&A |
| | | 1 min | Buffer, then questions |

### 1. Hero
- Full-viewport visual of the problem: chaos, too many apps and duties around one head. The concept is chosen in step 2 (see `hero-lab.html`). Our current favourite is "Nitki" (threads), because the same line can become the string in the Customer Journey and the single calm line in the closing section.
- Headline, a short supporting line, then, directly below the first screen, the official problem statement set large.
- The hero motif must return, resolved, in the closing section (`klamra`).

Hero shortlist (chosen by Ewa on 15.12.2026), to build and compare:
- Already in `hero-lab.html`: Nitki, Aplikacje, Lista Idy, Dwa domy.
- New, one standalone file each in `hero-lab-2/`:
  1. Zdjęcie pod powiadomieniami: the family photo gets covered by notifications until the family disappears; resolved: they clear away.
  2. Struna skrzypiec: one violin string trembles under the cursor, tightens and snaps (stage 4); resolved: retuned and calm. Sound only after a click.
  3. Supeł do rozplątania: a tangled knot of threads you can grab and pull (verlet physics) until it becomes one straight line.
  4. Lawina karteczek: paper sticky notes with physics bury the headline, can be dragged away; resolved: they sweep into one box.
  5. Pętla przypomnień: text runs around a circle ("przypominam · cisza · przypominam · ok") faster and faster, like the poster "finding / losing who you are"; resolved: it unrolls into a straight line.
  6. Szum i sygnał: grainy noise in our poster colours; one clean wave emerges, like a radio signal.
  7. Instrukcja obsługi: a technical manual for raising a child together, step 1, step 2, then blank pages; resolved: the manual is complete.
  8. Ekran blokady: lock-screen notifications pile up until they spill off the phone; resolved: one remains, "Tata potwierdził: odbiera młodszą przed koncertem."
  9. Suwak dwóch domów: one week calendar split by a draggable divider, Ida's side full, tata's empty; resolved: one shared calendar in two colours.
  10. Kalendarz, który pęka: a month grid overflows until it breaks; resolved: a calm two-colour calendar (GSAP Flip).
  11. Fotografia i chmura: the family photo full-bleed, notes, notifications and app tiles orbit the mother's head; resolved: they collapse into one tile.
  12. Pudełko: notes and app tiles circle around Ida, then fly into one folder that becomes our app tile.
  13. Rentgen głowy: a profile photo; the cursor works like a flashlight and reveals the notes inside the head (CSS mask).

### 2. Ida (persona)
- Heading, persona card with a real photo (from `public/images`), name, age, city, personal context, main quote.
- Three columns: goals, pains, fears, three points each (fears have four, **DRAFT**: keep four or drop one).
- Interaction: on hover, focus or tap, each point reveals the supporting interview quote with its interview code (for example "W03"). This is our "how do we know" right at the persona. Codes are **DRAFT** until the team adds them; until then show "kod wywiadu" as a visible placeholder.
- A small frame "Z kim rozmawialiśmy" (who we talked to).
- Two expandable, quiet panels: the full persona card (traits, habits, expectations, with quotes) and the empathy map.
- Motif (**DRAFT**): with each pain something visibly grows or tangles (for example the thread from the hero gets one more knot).

### 3. One week of Ida (Customer Journey)
- Scenario and goal at the top.
- A horizontal axis of six stages. The emotion curve is drawn as **a string**: it gets tighter with every stage, **snaps at stage 4** ("Zgrzyt przed koncertem"), and is **tied into a knot** at stage 5. Approximate emotion values for the curve, from our board (−1 worst, +1 best): stage 1: −0.2, stage 2: −0.5, stage 3: −0.55, stage 4: −1, stage 5: +0.9, stage 6: −0.25.
- Each stage shows: title, one sentence about what Ida does, the emotion label, small icons of the tools she uses. Click, Enter or the next key expands the stage: quote, pain point, "Chcę…" (job to be done).
- Visual reference: the numbered "Selected work" list of Specia1ne (thin rules, the active row expands, cobalt highlight).
- A link "Zobacz całą Customer Journey Map" opens a full-screen panel with the complete map (all rows for all stages). Take the complete, verbatim table from the Figma board if the Figma MCP is connected (section 11); otherwise use the per-stage content in section 9.
- **DRAFT** (marked "może?" on our board): a counter under the map that grows while scrolling: 4 channels, 4 places, 3 reminders, 1 head. Build it behind a flag `SHOW_COUNTER` in `pl.ts`, default `false`.

### 4. Ida is not alone
- Heading, four large number tiles from our market context with footnote markers, the target group, a very short benchmark of existing apps and one sentence naming the gap.
- Visual reference "gradienty + liczby": very large numerals over grainy gradients on a dark or saturated field.

### 5. How might we help her?
- The HMW question set very large (**DRAFT** wording in section 9).
- The concept paragraph.
- Feature walkthrough: we retell the Customer Journey stage by stage, and for every stage one feature appears with its micro-copy. With every step a tile of the tool Ida uses today appears (invented letter tiles: Gmail, SMS, WhatsApp, telefon, aparat, Excel and so on).
- Vision moment ("Nasz cel"): all those tiles fly into **one folder** that fans open and closes, and becomes the tile of our app. Reference: the folder-open interaction from recent.design and GSAP Flip.
- A before and after tile (4 channels to 1, and so on).
- "Jak odpowiadamy na obawy": three short points with icons.
- "W kolejnych wersjach" with an asterisk, small.

### 6. What do we start with tomorrow?
- Four hypothesis cards. Each has the hypothesis and one sentence "Jak to sprawdzimy" (**DRAFT**). Cards appear one by one with the next key.

### 7. How do we know? (quiet, not spoken)
- Links: screener, source matrix, anonymised interview summary, bibliography (**DRAFT** URLs). The full bibliography with five numbered sources. The frame "Z kim rozmawialiśmy". The team with roles.
- One line with a wink at the top (**DRAFT** in section 9).

### 8. Closing (klamra)
- Return to the hero motif, resolved (the threads become one line, the app cards collapse into one app, and so on). The value line and the product name. This screen stays on during questions.

## 7. Visual direction

These come from the "inspiracje wizualne" section of our board. Treat the references as mood and principles, never as templates to copy.

Two base palettes to choose from in DESIGN.md (show both in the hero lab):

- **A. Beż i kobalt** (inspired by Specia1ne): paper `#ece6da`, ink `#191816`, cobalt `#2a3df2`, rule `#cfc7b8`. Calm, editorial, trustworthy.
- **B. Liliowy plakat** (inspired by the "Things we do" video): lilac `#d9a3e4`, ink `#121212`, marker blue `#1f2bff`, light `#f6f0f8`. Bold, poster-like, very readable from a distance.

Emotion accents, used only in the numbers section and in the closing section: grainy radial gradients from our poster references, red-orange `#ff3b16` to apricot `#ffb25e`, magenta `#ff35c8`, periwinkle `#9db3ff`, with a fine SVG noise overlay. An alternative accent set from the Agence Foudre reference: lipstick `#db3c8a`, forest ink `#00522d`, blush `#fce5df`.

Typography principles:
- Headlines: a large editorial serif. Our reference Soma uses Martina Plantijn, which is a paid font. Propose free alternatives with full Polish support (for example Newsreader, Gloock, or from Fontshare: Zodiak, Erode, Gambarino; verify Polish glyphs) and show them side by side.
- UI and body: a precise grotesque. Our reference Specia1ne uses Geist (free on Google Fonts).
- Optional, only for a kinetic list: a heavy condensed display face. Agence Foudre uses Beni; a free alternative is Big Shoulders Display 900.
- A screenshot of the Rosetta site is our alternative font direction: a high-contrast serif with large orange numerals.

Per-section references:

| Section | Reference from the board | What to take from it |
| --- | --- | --- |
| Hero and closing | "The solution" (many lines converging into one), "za dużo zakładek w głowie" with the bychudy desktop-like site, "Things we do" kinetic list, poster gradients | One strong motif that resolves at the end |
| Persona | Your own photography (two photos in `assets`) | Real, quiet, documentary; no illustration of Ida |
| Customer Journey | Specia1ne "Selected work" numbered list | Thin rules, one active row expanded, cobalt highlight |
| Numbers | "Key findings" (53%, 71%, 70% over grainy gradients) | Huge numerals, short captions, grain |
| Feature walkthrough and vision | Folder-open interaction (recent.design), the "Moodboard, 7 files" folder | Many things fanning into one container |
| Illustrations, if any | Hand-drawn line drawings (a person sliding into a valley of lines, a figure lifting wavy layers), red patterned silhouette | Thin hand-drawn line, used sparingly; never copy the drawings |
| Breaking apart | Agence Foudre lightning mark (refero) | Flat, two colours, bold display type |

## 8. Accessibility and quality

- WCAG AA contrast. Visible focus. Everything that reacts to hover also works with focus and tap. Expandable stages use buttons with `aria-expanded`. Polish `lang="pl"` and Polish alt texts.
- Complete reduced-motion version (section 3.3).
- No layout shift on load. Lighthouse performance 90 or higher on desktop.
- No console errors. `npm run build` passes with no TypeScript errors.
- Test at 1920×1080, 1366×768 and 390×844.

## 9. Content (all on-screen copy, Polish)

Use this text exactly. Footnote numbers refer to the bibliography at the end of this section.

### 9.1 Global

- `PRODUCT_NAME`: „NAZWA” (**DRAFT**)
- Value line (from our board): „Pomagamy rodzicom, którzy wychowują dziecko w dwóch domach, przestać pamiętać za dwoje.”

### 9.2 Hero

Headline: choose one in PLAN.md (all three are on our board):
- „Jedna głowa to za mało na dwa domy.”
- „Przestań pamiętać za dwoje.”
- „Lżejsza głowa, dwa spokojniejsze domy.”

Supporting line: „Cztery kanały, cztery miejsca, trzy przypomnienia, jedna głowa.”

Problem statement (label „Problem”): „Rodzice po rozstaniu mają problem z planowaniem codziennej opieki nad dzieckiem, co w atmosferze konfliktu i chaosie organizacyjnym prowadzi do frustracji i utrudnia utrzymanie dobrostanu dziecka.”

Speaker notes (not rendered on the page; store them in `pl.ts` as `notes` so we can show them in a presenter view later):
- „W 77 procentach orzeczeń sąd mówi: wychowujcie razem. Nie mówi tylko, jak.”
- „Podnieście rękę, jeśli kiedyś wysłaliście tę samą wiadomość drugi lub trzeci raz, bo nie wiedzieliście, czy ktoś ją przeczytał. A teraz wyobraźcie sobie, że to Wasz były partner.”
- „Kto ma w domu lodówkę z karteczkami albo magnesami? A co jeśli lodówki nagle robią się dwie?”
- „Jak myślicie, ile z dziesięciu osób, z którymi rozmawialiśmy, korzysta z aplikacji do wspólnej opieki?”
- „Myśleliśmy, że projektujemy aplikację dla rodziców, którzy się kłócą. Wywiady pokazały, że często problemem nie jest kłótnia, tylko to, że jedna osoba pamięta za dwoje.”
- „Ile kart macie teraz otwartych w przeglądarce? U Idy w głowie jest ich czterdzieści.” (the number is figurative, never present it as research data)

### 9.3 Ida (persona)

Heading: „Poznajcie Idę.”

Card:
- Name: „Ida Cieślak”
- Meta: „41 lat · Gdynia”
- Context: „Po trudnym rozwodzie opiekuje się dwiema córkami, Zosią (10 lat) i Aliną (8 lat), w opiece naprzemiennej z byłym mężem, tydzień na tydzień. Obie chodzą do szkoły muzycznej. Bardzo angażuje się w wychowanie i stara się ograniczać wpływ sytuacji rodzinnej na dobrostan dzieci.”
- Main quote: „Ja powoli zaczęłam wychodzić na tego rodzica prowadzącego, totalnie zorientowanego we wszystkim.”
- Note under the card (**DRAFT**, the team decides): „Persona opisuje rolę, nie płeć. Cytaty pochodzą od mam i od ojców.”

Three columns. Each point has a quote revealed on hover, focus or tap, plus an interview code (**DRAFT**: „kod wywiadu”).

Cele i motywacje:
1. „Chce zdjąć z siebie mental overload.” Quote: „Raczej mi się nie zdarza o czymś zapomnieć. Bardziej chodzi o takie obciążenie moje mentalne, że wszystko jest w mojej głowie.”
2. „Chce ograniczyć konflikty i kontakt z drugim rodzicem.” Quote: „Ale uważam, że muszę dla dobra dziecka robić to w sposób deeskalacyjny, ale jednocześnie zachować swoje granice.” (the child's real name from the interview is replaced with „dziecka”; keep it that way)
3. „Nie chce, żeby dzieci odczuwały problemy rodziców i były posłańcami.” Quote: „Do mnie wszystkie informacje wracały przez córkę (…). Wydaje mi się, że powinniśmy to jako rodzice ustalać.”

Punkty bólu:
1. „Nagłe zmiany i chaos organizacyjny rozbijają jej rytm dnia.” Quote: „Koszmarne awantury z tego tytułu, że on np. nie doczytał czegoś albo coś chciał zmienić last minute i ja musiałam wywalić jakieś plany, nie?”
2. „Konflikt między rodzicami pogarsza dobrostan dzieci.” Quote: „Jeżeli dziecko czuje, że coś jest nie tak, czuje, że aura jest taka nieciekawa. To dziecko (…) czuje się zagrożone, nie chce iść do tego drugiego.”
3. „Bycie rodzicem od obowiązków psuje jej relację z córkami.” Quote: „Fajnie, że on idzie do ciebie na weekend i jest wesoły, a mama mu się potem kojarzy z dyscypliną, kinderstubą i całą resztą.”

Obawy wobec produktu:
1. „Zbyt skomplikowane narzędzie doda obowiązków.” Quote: „Miałam wrażenie, że to jest też too much, że nie chciałoby mi się.”
2. „Aplikacja może posłużyć jako dowód albo forma kontroli.” Quote: „To dla mnie na przykład byłaby forma kontroli, nie? (…) Inwazyjne, inwazyjne.”
3. „Drugi rodzic nie będzie z niej korzystał.” Quote: „Myślę, że niechęć by była. (…) No bo to wtedy bardzo ogranicza pole do manipulacji, pole do nadużyć.”
4. „Prywatność danych.” Quote: „Właśnie to, o bezpieczeństwo danych. To chyba budziłoby największą obawę.” (**DRAFT**: the board says three points per column; the team decides whether to keep four)

Frame „Z kim rozmawialiśmy”: „10 osób: 6 mam i 4 ojców. Co najmniej pół roku po rozstaniu, dziecko do 18 lat. 8 osób z dużych miast, 2 z mniejszych.”

Expandable panel „Pełna karta persony” (quiet):

Cechy osobowości:
- „ma potrzebę jasnych ram i przewidywalności”: „Ja lubię mieć, potrzebuję mieć rzeczy zaplanowane. (…) Ja lubię mieć rzeczy nazwane formalnie, lubię działać, mieć plan i tak dalej, on zupełnie nie.”
- „stawia komfort dzieci ponad czas dla siebie i odpoczynek”: „Bo ja na początku wzięłam wszystko na siebie, myśląc o tym, wiesz, o tym dobru dziecka, a powinnam trochę zrobić tą zasadę z samolotu, nie? Najpierw maseczka dla siebie, potem dla dziecka.”
- „przeciążona i zmęczona”: „(…) jeszcze w tej całej logistyce tak naprawdę gdzieś tam byłem totalnie wykończony (…)”
- „w sytuacjach konfliktowych odpuszcza dla świętego spokoju”: „No ja odpuściłem, jak zwykle powiedziałem, dobra, tak, niech będzie u Ciebie, nie ma problemu.”

Nawyki:
- „planuje z wyprzedzeniem”: „W niedzielę siadam z kalendarzem i muszę wiedzieć, czy mam outlook na tydzień, nie? (…) Jeśli chodzi o takie weekendy typu grubsze rzeczy, to zazwyczaj planujemy z widokiem miesięcznym.”
- „z konieczności przejmuje rolę wiodącego rodzica”: „I ponieważ ten paradygmat się różni między nami bardzo mocno, on jest absolutnym minimalistą, to ja bardzo często siłą rzeczy biorę na siebie planowanie wszystkiego.”
- „jest rodzinnym orkiestratorem i księgową”: „Tak, mam Excela. (…) Rozliczenie maj, rozliczenie kwiecień, rozliczenie wrzesień.”
- „pracuje nad sobą i szuka wsparcia specjalistów”: „(…) ja byłem na terapii. W trakcie rozstania i po rozstaniu byłem na terapii, gdzie uczyłem się też asertywności i stawiania granic i komunikowania ich nieagresywnie.”

Oczekiwania wobec produktu:
- „podział obowiązków bez pilnowania drugiego rodzica”: „Kalendarz wspólny dotyczący dzieci z opcją przypisywania odpowiedzialności za poszczególne zadania. (…) A tak jakby było w aplikacji zaznaczone: zrobiłem, to byłoby łatwiej.”
- „mniej narzędzi, wszystkie ważne informacje w jednym miejscu”: „Bo masz w jednym miejscu i te bile, i to, gdzie w kalendarzu co się dzieje (…)”
- „prosta i bezpieczna komunikacja”: „(…) takie narzędzie ściągające cały wkład emocjonalny, który jest, a tylko zostawiający clue. No to w tym momencie jest to bardzo wygodne.”

Expandable panel „Mapa empatii: co Ida mówi, myśli, robi i czuje” (quiet):
- Mówi: „Dobro dziecka jest tu i zawsze było dla mnie priorytetem.” · „99,9% jest po mojej stronie.” · „Chcę mieć trochę święty spokój, (ale) chcę (też), żeby było wszystko ogarnięte.” · „Ja mam dosyć przypominania o wszystkim i kontrolowania tego.” · „Czy lubię być księgową co miesiąc? No nie.”
- Myśli: „Czy odpuścić i przestać myśleć za niego?” · „Jak ja tego nie zrobię, to nikt tego nie zrobi.” · „Muszę mieć to na piśmie, bo nigdy nic nie wiadomo.” · „Chciałabym zapewnić moim dzieciom komfort i stabilność.”
- Robi: „Bierze sprawy na siebie, bo tak jest szybciej i pewniej.” · „Prowadzi kilka kalendarzy i Excela z wydatkami.” · „Dzwoni, żeby ustalić zmiany, i wysyła przypomnienia.” · „Zachowuje wiadomości i robi screeny.”
- Czuje: „Stres, irytację, wyczerpanie i brak przestrzeni dla siebie.” · „Spokój i satysfakcję, gdy harmonogram jest jasny i przestrzegany.” · „Poczucie niesprawiedliwości, osamotnienie i brak doceniania.” · „Lęk, że dzieci będą niezaopiekowane u drugiego rodzica.”
- Cele: „Wszystkie ustalenia o dzieciach w jednym miejscu.” · „Jasny plan, spokojna komunikacja i równy podział odpowiedzialności.” · „Zdjęcie nadmiaru obowiązków i odzyskanie przestrzeni dla siebie i dzieci.”

### 9.4 One week of Ida (Customer Journey)

Heading: „Jeden tydzień Idy.”

Scenariusz: „Szkoła zmienia terminy koncertów, a przed koncertem pękają skrzypce. Ida musi uzgodnić z tatą logistykę, naprawę i podział kosztów.”

Cel: „Ustalić z tatą wszystko, co dotyczy koncertów i naprawy, bez kłótni i bez ciągłego przypominania.”

Stages:

1. **Zmiana terminu**
   - Ida: „Wieczorem przychodzi mail ze szkoły. Ida wpisuje oba koncerty do kalendarza i wysyła tacie zrzut ekranu na WhatsAppie.”
   - Emotion: „Zaniepokojona”
   - Tools: mail ze szkoły, kalendarz Google, zrzut ekranu, WhatsApp
   - Quote: „Bardziej chodzi o takie obciążenie moje mentalne, że wszystko jest w mojej głowie.”
   - Pain: „Informacje ze szkoły trafiają do jednego rodzica, który musi przekazywać je dalej.”
   - Chcę: „Chcę, żeby tata dowiedział się o zmianie tak samo szybko jak ja, bez dzwonienia do niego.”
   - Szansa: „Tata wie o zmianie w tym samym momencie co Ida. Oboje widzą ją we wspólnym kalendarzu z podziałem opieki.”
2. **Cisza i przypominanie**
   - Ida: „Od 2. do 6. dnia tata nie odpowiada. Ida przypomina SMS-em, zrzutem ekranu i mailem, aż dostaje krótkie „ok”.”
   - Emotion: „Niepewna i zirytowana”
   - Tools: SMS, mail, WhatsApp, dziecko jako pośrednik
   - Quote: „Napisałam to w SMS-ie, żeby spojrzał na Librusa, nie spojrzał na tego Librusa, wysłałam screena z tego Librusa, MMS-em. Napisałam w mailu.”
   - Pain: „Nie wiadomo, czy brak odpowiedzi oznacza zgodę.”
   - Chcę: „Chcę mieć pewność, że przeczytał i się zgodził, i nie robić z dziecka posłańca.”
   - Szansa: „Jasne potwierdzenie zamiast domysłów. Jeśli drugi rodzic nie odpowiada, aplikacja sama mu przypomina.”
3. **Pęknięte skrzypce**
   - Ida: „W drugim tygodniu pękają struna i mostek. Ida szuka lutnika, a tata zawozi skrzypce do pracowni.”
   - Emotion: „Zmęczona i przytłoczona”
   - Tools: wyszukiwarka, WhatsApp, telefon
   - Quote: „Nikt nie lubi chyba dziesięciu komunikatorów i powiadomień z dziesięciu miejsc.”
   - Pain: „Nie wiadomo, kto się tym zajmie, więc trzeba dopytywać.”
   - Chcę: „Chcę od razu ustalić, kto zawozi skrzypce i kto płaci za naprawę.”
   - Szansa: „Każde zadanie ma jedną osobę odpowiedzialną i termin. Drugi rodzic akceptuje je jednym kliknięciem.”
4. **Zgrzyt przed koncertem** (the string snaps here)
   - Ida: „Trzy dni przed koncertem tata pyta, gdzie są skrzypce. Wybucha kłótnia o podział zadań i Ida w końcu sama je odbiera.”
   - Emotion: „Zła i bezradna. To najgorszy moment całej historii.”
   - Tools: WhatsApp, telefon
   - Quote: „Żeby mieć święty spokój, że jeszcze mam się z kimś dogadywać, sama to zrobię.”
   - Pain: „Drugi rodzic nie doczytał ustaleń, a wiadomości są pełne emocji.”
   - Chcę: „Chcę dogadać się bez kłótni i mieć ustalenia zapisane w jednym miejscu.”
   - Szansa: „Zadanie przydziela się raz, a lista zadań jest widoczna dla obojga. Asystent pomaga pisać spokojniej.”
5. **Koncerty** (the string is tied into a knot here)
   - Ida: „Obie córki grają na koncertach. Rodzice wysyłają sobie zdjęcia.”
   - Emotion: „Ulga i duma. To jedyny moment na plus w całej historii.”
   - Tools: aparat w telefonie, WhatsApp
   - Quote: „Dwójka moich dzieci chodzi do szkoły muzycznej.”
   - Pain: „Brak, to etap pozytywny.”
   - Chcę: „Chcę podzielić się tymi chwilami z drugim rodzicem.”
   - Szansa: „Wspólne miejsce na zdjęcia i dobre momenty z życia dzieci, nie tylko na ustalenia i rozliczenia.”
6. **Rozliczenie**
   - Ida: „Ida wpisuje koszt naprawy do wspólnego dokumentu i dzieli go na pół. Zwrot przychodzi po około dwóch tygodniach, bez tytułu przelewu.”
   - Emotion: „Zmęczenie i stres przy rozliczeniu”
   - Tools: wspólny dokument z wydatkami, aplikacja bankowa
   - Quote: „Czy lubię być księgową co miesiąc? No nie. Wkurza mnie to.”
   - Pain: „Rozliczenia trzeba prowadzić ręcznie, a przelewy bez tytułu trzeba sprawdzać.”
   - Chcę: „Chcę szybko zamknąć temat i mieć pewność, że wszystko jest rozliczone.”
   - Szansa: „Wydatek jest zatwierdzony jeszcze przed naprawą, z ustalonym udziałem każdego rodzica. O zwrocie przypomina aplikacja.”

Link: „Zobacz całą Customer Journey Map”

Counter (**DRAFT**, behind `SHOW_COUNTER`): „4 kanały kontaktu z tatą” · „4 miejsca z ustaleniami” · „3 przypomnienia o jednym koncercie” · „1 głowa, która trzyma wszystko”

### 9.5 Ida is not alone

Heading: „Ida nie jest wyjątkiem.” (**DRAFT**)

Number tiles:

1. Label „Skala problemu”. Number: „70 tys. rodziców rocznie i 54 tys. dzieci”. Text: „60,7 tys. rozwodów w 2025 r.¹ i ok. 32 tys. w I połowie 2026 r.² Średni wiek rozwodzących się to 44 lata u mężczyzn i niespełna 42 lata u kobiet, czyli pokolenie dobrze zaznajomione z technologią.¹ 35 tys. małżeństw i 54 tys. małoletnich dzieci objęły w 2025 r. sądowe rozstrzygnięcia o opiece.¹ W 2025 r. poza małżeństwem urodziło się 32,6% dzieci w polskich miastach (na wsi 22,4%). Rozstania tych par nie trafiają do statystyk rozwodowych, co realnie powiększa grupę docelową.¹”
2. Label „Potrzeba planowania opieki”. Number: „77% orzeczeń o wspólnym wychowywaniu”. Text: „Blisko 77% decyzji sądowych w 2025 r. dotyczyło wspólnego wychowywania dzieci przez oboje rozwiedzionych rodziców.¹ Piecza naprzemienna staje się coraz częściej praktykowaną formą opieki po rozstaniu.³”
3. Label „Konflikt rodziców”. Number: „60% rozwodów przez niezgodność charakterów”. Text: „Blisko 60% rozwodów w 2025 r. ma jako przyczynę niezgodność charakterów, co wskazuje na trudności komunikacyjne między rodzicami.¹ W badaniu australijskim 82% rodziców po rozstaniu doświadczyło nadużyć w komunikacji w ciągu ostatnich 6 miesięcy.⁴”
4. Label „Dobro dziecka”. Statement: „O dobrostanie dzieci decyduje poziom konfliktu między rodzicami, a nie sam rozwód.” Text: „Od 75 do 80% dzieci po około dwuletnim okresie adaptacji nie ma długofalowych problemów, bo o ich dobrostanie decyduje poziom konfliktu i jakość komunikacji między rodzicami.⁵”

Grupa docelowa:
- „Rodzice lub opiekunowie, którzy nie są w ekstremalnym konflikcie po rozstaniu, ale mają problemy komunikacyjne.”
- „Sprawują opiekę nad co najmniej jednym dzieckiem do 16 lat.” (**DRAFT**: 16 or 18, the team decides)
- „Projektujemy dla ról, nie dla płci: dla rodzica, który organizuje, i dla tego, który ma dołączyć.”
- „Najbardziej potrzebują nas w pierwszych latach po rozstaniu i przy dużych zmianach w rodzinie, takich jak nowy partner czy przeprowadzka.”

Benchmark (very short, title „Ida nie zna dobrych aplikacji”):
- „Zagraniczne, np. OurFamilyWizard i TalkingParents: po angielsku, w większości płatne, mocno nastawione na dokumentowanie pod sąd.”
- „Mediatorzy w australijskim badaniu oceniali takie aplikacje od „słabo” do „przeciętnie”.” (**DRAFT**: add the source to the bibliography)
- „Polska Coparentes: w becie od października 2026.” (**DRAFT**: add the source)
- Gap: „Luka: po polsku, od codzienności, a nie od sądu, i dla obojga rodziców.”

### 9.6 How might we help her?

HMW (**DRAFT**): „Jak moglibyśmy sprawić, żeby rodzic, który organizuje opiekę w dwóch domach, przestał pamiętać za dwoje?”

Concept paragraph: „Aplikacja to jedno wspólne miejsce, w którym Ida i tata widzą to samo w tym samym momencie. Zmiana terminu ze szkoły trafia raz do wspólnego kalendarza i od razu powiadamia drugiego rodzica. Zamiast ciszy jest jasny status wiadomości: przeczytane, potwierdzone albo wymaga odpowiedzi. Przypomina aplikacja, a nie Ida. Każde zadanie, na przykład zawiezienie skrzypiec do lutnika, ma jedną osobę odpowiedzialną i termin. Wydatek rodzice zatwierdzają przed naprawą, od razu z podziałem kosztów, a o zwrocie przypomina aplikacja. Trudne sprawy można załatwić bez kolejnej kłótni, bo wiadomości przechodzą przez filtr tonu.”

Closing line of the paragraph (set larger): „Nie dokładamy Idzie kolejnego miejsca do pilnowania. Zastępujemy cztery, w których dziś leżą ustalenia.”

Feature walkthrough, in Customer Journey order. Each step: stage it answers, feature name, micro-copy, the tile of today's tool that appears.

1. Etap 1 · „Kalendarz” · „Szkoła przesunęła koncert. Dodajesz raz, tata widzi od razu.” · tile: Gmail / kalendarz
2. Etap 2 · „Wiadomość ze statusem” · „Tata potwierdził: odbiera młodszą przed koncertem.” · tile: SMS
3. Etap 3 · „Zadanie” · „Zawieźć skrzypce do lutnika. Odpowiada: tata. Termin: czwartek.” · tile: telefon / wyszukiwarka
4. Etap 4 · „Filtr tonu” · „Ta wiadomość może zabrzmieć ostro. Chcesz ją napisać spokojniej?” · tile: WhatsApp
5. Etap 5 · „Nasze dziecko” · „Dzielimy się zdjęciami z koncertu.” · tile: aparat
6. Etap 6 · „Wydatki i rozliczenia” · „Naprawa skrzypiec, po połowie. Akceptujesz?” · tile: Excel / bank

Vision: „Nasz cel: mieścimy wszystko w jednym pudełku.” (all tiles fly into one folder, which becomes our app tile)

Before and after tile:
- „4 kanały kontaktu z tatą → 1”
- „4 miejsca z ustaleniami → 1”
- „3 przypomnienia o jednym koncercie → przypomina aplikacja”
- „1 osoba, która trzyma wszystko w głowie → 2”

(The arrow → is fine; it is not a dash.)

„Jak odpowiadamy na obawy”:
- „Bez nadzoru: statusy i przypomnienia działają tylko za zgodą obojga rodziców.”
- „Bezpieczne dane dziecka: to pierwsza obawa, o której mówili rodzice.”
- „Mniej pracy, a nie nowe obowiązki: jedna aplikacja zamiast wielu narzędzi.”

„W kolejnych wersjach*”: „odczytywanie kosztów ze zdjęcia paragonu, podgląd planu lekcji, teczka dziecka, godziny komunikacji, prostszy panel dla osób, które chcą mniej funkcji, ograniczony dostęp dla babci lub niani.” Footnote: „*Docelowo także rodziny patchworkowe i opieka nad seniorami.”

### 9.7 What do we start with tomorrow?

Heading: „Z czym ruszamy jutro?” Subheading: „Co musi być prawdą, żeby to zadziałało.”

1. „Rodzice w konflikcie są gotowi na to, żeby korzystać ze wspólnego narzędzia.” · Jak to sprawdzimy (**DRAFT**): „Pokażemy prototyp rodzicom po obu stronach i sprawdzimy, ilu z nich zaprosiłoby drugiego rodzica.”
2. „Aplikacja zmniejszy pracę Idy, zamiast dołożyć jej nowe miejsce do wypełniania.” · Jak to sprawdzimy (**DRAFT**): „Porównamy liczbę kroków i czas przy zmianie terminu dziś i w prototypie.”
3. „Rodzic nie wgra wrażliwych danych do nowej aplikacji bez zapewnienia o bezpieczeństwie danych.” · Jak to sprawdzimy (**DRAFT**): „Przetestujemy dwie wersje pierwszego ekranu: z informacją o ochronie danych i bez niej.”
4. „Drugi rodzic będzie korzystał z aplikacji tylko wtedy, gdy da mu wartość ponad to, co oferują darmowe narzędzia, i będzie miała prosty interfejs.” · Jak to sprawdzimy (**DRAFT**): „Damy prototyp rodzicom w roli dołączającego i sprawdzimy, co zrobią w pierwszych pięciu minutach.”

### 9.8 How do we know? (quiet)

Heading: „Skąd to wiemy?”
Line with a wink (**DRAFT**): „Nie wierzycie, że w 77% orzeczeń sąd każe wychowywać razem? Tu są nasze źródła.”
Links (**DRAFT** URLs): „Screener” · „Matryca źródeł” · „Zanonimizowane podsumowanie wywiadów” · „Bibliografia”
Frame „Z kim rozmawialiśmy” (same text as in 9.3).
Zespół (**DRAFT**, confirm names and roles):
- „Ewa Przedpełska: rynek, konkurencja i alternatywy”
- „Sylwester: twarde dane, GUS i sądy”
- „Zuza: głos użytkowników, rekrutacja i scenariusz wywiadu”

### 9.9 Closing (klamra)

Headline: the resolved version of the hero motif. Candidates from our board:
- „Przestań pamiętać za dwoje.”
- „Jedno miejsce. Dwie spokojne głowy.”
- „Wszystkie zamknięte. Została jedna aplikacja, wspólna dla dwojga.” (only with the "Aplikacje" hero)
Under it: the value line (9.1), `PRODUCT_NAME`, team names.

### 9.10 Bibliography (Źródła)

1. GUS. (2026). Sytuacja demograficzna Polski do 2025 r. https://publikacje.new.stat.gov.pl/portal-publikacje/sytuacja-demograficzna-polski-do-2025-r (dostęp 13.11.2026).
2. GUS. (2026). Ludność. Stan i struktura ludności oraz ruch naturalny w przekroju terytorialnym w 2026 r. Stan w dniu 30 czerwca. https://publikacje.new.stat.gov.pl/portal-publikacje/ludnosc-stan-i-struktura-ludnosci-oraz-ruch-naturalny-w-przekroju-terytorialnym-w-2026-r-stan-w-dniu-30-czerwca (dostęp 13.11.2026).
3. Sikorska, M., Gawrońska, M. (2025). Piecza naprzemienna w Polsce. Diagnoza i rekomendacje dla polityk publicznych [Raport]. Uniwersytet Warszawski.
4. Relationships Australia Victoria. (2024). The use and misuse of communication technologies among separated clients [Podsumowanie badań]. Pełna publikacja: Heard, G. i in. (2024). Journal of Social Welfare & Family Law, 46(3).
5. Jezierski, K., Rostek, I. (2019). Wspólne wychowanie po rozwodzie jako wyzwanie współczesności. Horyzonty Wychowania, 18(48), 23-32.

## 10. Definition of done

- [ ] PLAN.md, DESIGN.md, CHANGELOG.md and README.md (Polish) exist and are current.
- [ ] Every on-screen sentence matches section 9; every DRAFT is listed in PLAN.md.
- [ ] `grep -rn "[–—]" src` returns nothing.
- [ ] Presentation mode works with keyboard and a clicker; quiet sections are skipped; the timer works.
- [ ] Reduced-motion version is complete.
- [ ] No console errors; `npm run build` passes; Lighthouse performance 90 or higher on desktop.
- [ ] Tested at 1920×1080, 1366×768 and 390×844.
- [ ] Repo is ready to push to GitHub and import into Google AI Studio.

## 11. Reference files

- `hero-lab.html`: four working hero concepts (Nitki, Aplikacje, Lista Idy, Dwa domy). Each concept has an English spec at the bottom. Open it in a browser, use the slider to see the problem state and the resolved state.
- `references/`: screenshots exported from the "inspiracje wizualne" section of our board. Suggested file names: `key-findings-gradienty-liczby.png`, `soma-czcionki.png`, `specia1ne-customer-journey.png`, `plakaty-gradienty-1.png`, `plakaty-gradienty-2.png`, `plakaty-gradienty-3.png`, `folder-moodboard.png`, `nono-journal-kolaz.png`, `opcje-kolorystyki.png`, `ease-the-solution-linie.png`, `things-we-do.png`, `basic-motion-przekreslenie.png`, `chmura-wokol-portretu.png`, `agence-foudre-blyskawica.png`, `ilustracja-dolina.png`, `ilustracja-sylwetka.png`, `ilustracja-change-is-scary.png`, `ilustracja-make-it-simple.png`, `ilustracja-warstwy.png`, `rosetta-czcionki-alternatywne.png`. You cannot watch videos, so read the descriptions in section 7.
- `public/images/`: two photos from Ewa's own photo session for the persona (mother with two daughters).
- Links (motion is described in words because you cannot see animation on a fetched page):
  - Specia1ne (customer journey reference, beige and blue, Geist, numbered list): https://onepagelove.com/specia1ne
  - Soma (fonts, ivory, delicate illustrations): https://onepagelove.com/soma
  - Folder-open interaction (cards fan out in an arc above a frosted folder): https://recent.design/i/2hd43zq-folder-open-interaction
  - bychudy (desktop-like portfolio, items floating around a portrait): https://supahero.io/hero/bychudy
  - Agence Foudre style (lipstick pink, forest green, condensed display type): https://styles.refero.design/style/c1534c74-f7b8-44de-a913-586d0f78fb08
- Figma (FigJam) board, required (see 3.1). File key `ZnsvcgebvQTYgCHA2rBfzX`. Node ids on the page "Mięso na LP" (`2190:1744`):
  - landing page structure: `2191:2603`
  - assignment from the course: `2193:2630`
  - official problem statement: `2190:2496`
  - persona with quotes: `2190:2495`
  - full Customer Journey Map table: `2191:2622`
  - app concept: `2190:2486`
  - hypotheses: `2191:2621`
  - market context with sources: `2194:2698`
  - visual inspirations: `2194:2770`
  - hooks and motifs: `2193:2640`
  - old Stitch layout (`2190:1745`): content reference only, **not** a design reference; it is the generic look we want to avoid.
  - images, view every one with get_screenshot: family photos `2191:2497` and `2191:2498` (save them into `assets/`); gradient posters `2194:2744`, `2194:2745`, `2194:2746`; nono's journal collage `2194:2748`; Rosetta fonts `2194:2749`; colour options `2194:2750`; Specia1ne selected work `2194:2752`; folder moodboard `2194:2753`; Key findings `2194:2754`; The solution lines `2194:2771`; Things we do `2194:2785`; Basic Motion `2194:2799`; cloud around a portrait `2194:2811`; Agence Foudre lightning `2194:2814`; illustrations `2194:2825`, `2194:2826`, `2194:2827`, `2194:2828`, `2194:2842`.
