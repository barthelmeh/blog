# Design reference spec

A brief for moving this site off the Astro blog template. It records what is worth taking from three references, how that sits with the type already chosen, and three directions to react to before any of them is built.

The site is a personal engineering journal: learning in public, written for early-career engineers, with technical depth and a first-person voice. The design should feel like a place where someone is working things out, and it should still be a pleasure to read for a long time.

## Type already chosen

| Role | Face | Why it is here |
| --- | --- | --- |
| Reading text and titles | Newsreader | The Perpetua feeling from *Piranesi*: an old-style serif with a literary, slightly narrow, bookish colour. Optical sizing and a true italic. |
| Inline code | Inconsolata | A humanist mono. Warmer and less mechanical than a coding-font default, so it can sit inside a serif paragraph. |
| Code blocks and labels | IBM Plex Mono | The engineer’s mono. Systematic, slightly wide, good at small sizes for dates, tags, and metadata. |

Weights currently loaded: Newsreader 400 and 700, roman and italic. Inconsolata 400. IBM Plex Mono 400. If a direction needs a lighter display weight or a medium, that is a small addition, not a new type system.

Newsreader is the decision that keeps this from becoming a copy of any of the three sites. All three set their body in a sans. Their layouts can transfer. Their type should not replace the reading face.

How the three faces divide the work:

- Newsreader carries anything a person reads as prose or as a title.
- IBM Plex Mono carries anything that is a label: dates, tags, section names, metadata keys, the table of contents.
- Inconsolata stays inside sentences, for code.

That split is what makes a page feel like a book that an engineer annotated.

## Where the template is now

Useful as a constraint, not as a look to preserve.

- One reading column, about 720px, body at 18px / 1.7.
- Index is a card grid. The first post is full width. Posts lean on hero images.
- Post titles are centered. Tags and dates sit above the title.
- Accent is a bright blue (`#2337ff`). The page opens with a gray fade.
- Header is a white bar with a shadow, “Writing” and “About”, and social icons that still point at Astro.
- The site title is still “Astro Blog”.

The column width is already in the right range. The centered title, the card grid, the blue, and the hero-image dependency are the parts that make it feel like a template.

---

## 1. incident.io/blog

Looked at the index and at [How savepoints quietly throttled our Postgres queue](https://incident.io/blog/how-savepoints-quietly-throttled-our-postgres-queue).

### What it actually is

A white page with a warm paper tone used sparingly. Titles are a custom serif. Body text is a custom sans. One orange does all the chromatic work.

Measured on the article:

- Page background: white.
- Warm stone, `rgb(248, 245, 240)`, used for filter pills, code blocks, and the featured illustration field.
- Orange, `rgb(242, 85, 51)`, used for the “Featured” label, the read-more button, and inline links. Links have no underline.
- Body: 18px sans, line-height 25px, colour `rgba(22, 22, 24, 0.66)`. The text is softened rather than pure black, which is a large part of why it feels easy to read.
- Title: serif, 36px, weight 400, slight negative tracking. Section headings switch back to sans.
- Article measure: about 790px, starting well in from the left so a contents list can live in the margin.
- Code blocks sit on the warm stone, with a small radius. They do not drop into a separate dark IDE theme.

### What stands out

**The contents list is the design.** On an article, the left margin holds the title of the piece and every heading, nested. Deeper headings step in behind a quiet dotted rule. You always know where you are in a long technical post. That is the “links for the different headers.”

**Colour is a punctuation mark.** Almost the whole page is black, white, and warm gray. Orange appears on the word you might click, the section you are in, and one button. Because it is rare, a single orange label is enough to organise the index.

**The index is editorial, then it gets out of the way.** One featured post is a split: label, large serif title, a short dek, and an illustration on a warm field. Under that, a row of pill filters. Then a simple grid of posts: a small category chip, a serif title, a name and a date, and a custom drawing. No equal-weight cards, no drop shadows, no stock photography.

**Illustrations are specific and few.** Each post has a small drawn graphic on the same warm ground. They give the index a texture without becoming the content.

### Why it looks good

The page has a clear job at each scale. The index helps you choose. The article helps you read and relocate. Type size, colour, and position each do one job, so nothing has to shout. The softened body colour and the generous measure are what make a long Postgres post feel calm.

### What to carry onto this blog

- A sticky contents list in the left margin, nested to match heading depth, with the current section marked in the accent colour.
- One accent, used only for links, the active contents item, and an occasional label. Warm stone as the second surface, for code and for any small graphic.
- Body copy in a softer near-black, around 18px, with a measure near 70 characters.
- An index that leads with one post (title, one-sentence dek, date) and then lists the rest as type, not as cards.
- Category as a small label in mono, above the title. Date in mono, after it.

### What stays with them

Their product navigation, demo calls to action, author avatars as a social proof row, and the specific orange. Copying that orange makes the site look like incident.io. The role of the orange is the idea. The hue can be our own.

Their body is a sans. Here, Newsreader does that job. Their serif is reserved for titles. We can let Newsreader run through both title and prose, and let Plex Mono do the work their sans does in the contents list and the labels. That keeps the book feeling they do not have, and the contents list they do.

---

## 2. litmushiring.com

A marketing page, not a blog. The useful part is the graphic system and the way space is handled, not the page structure.

### What it actually is

White, almost empty, held together by a hairline grid like a sheet of layout paper. Headlines are a light geometric sans (Instrument Sans, weight 300) at 48–64px with tight tracking. Body is Inter. Section labels are 13px, medium weight, a warm gray (`rgb(119, 113, 105)`), set small above the headline.

The colour lives entirely inside graphics: a full-bleed grainy gradient (green into gold), blue grain fields with a single huge word on them, and a terminal drawn as a physical object with a thick bezel. The text of the page itself is black, white, and gray.

### What stands out

**Whitespace is structural.** Sections do not sit in boxes. A small label, a large headline, a short paragraph, then a long quiet gap. The grid lines are barely there, and they are what stop the emptiness from feeling unfinished.

**Type has two volumes.** The label whispers. The headline is the picture. One italic word inside a headline (“the *actual* job”) is enough emphasis. Nothing else is decorated.

**Graphics have a surface.** The gradients are grainy, not flat CSS fades. The terminal has weight and a shadow. They feel printed or photographed, which is why a very simple page still feels designed. A flat blue rectangle with the same words would look like a component library.

**The nav is quiet.** Small, black, medium weight, no bar, no shadow. The page starts immediately.

### Why it looks good

Almost every pixel is either type or empty. When a graphic appears, it is the only saturated thing on the screen, so it reads as an illustration in a book rather than as a UI panel. The grid gives the eye a scaffold without drawing attention to itself.

### What to carry onto this blog

- A faint hairline grid or a single vertical rule that marks the column, instead of a card or a shadow.
- Section labels in small Plex Mono, tracked, in a warm gray, sitting above a Newsreader headline. On the index: “Notes”, “Deep dives”, “Now”. On a post: the series or the topic.
- Headlines that are large and relatively light. Newsreader at 400 already has that colour. The size is what we would borrow, not a thin sans.
- Graphics as rare plates: a grain field, a simple diagram frame, a small geometric ornament at the start of a post. They mark a section. They do not illustrate every paragraph.
- A header with no bar and no shadow. The name, then the links, then the page.

### What stays with them

The giant marketing headlines, the rotating hero, the feature cards, and the gradient-as-brand. A blog that opens with a full-viewport texture and a 64px slogan will feel like a startup landing page. The grain and the grid are worth having at a much smaller dose: a plate beside a featured post, a rule system across the index, an ornament in the margin.

---

## 3. stripe.dev/blog

Looked at [How we built it: Real-time analytics for Stripe Billing](https://stripe.dev/blog/how-we-built-it-real-time-analytics-for-stripe-billing).

### What it actually is

An ink-navy page, `rgb(1, 22, 39)`, designed like a specification sheet.

- The title is enormous: around 100px, weight 300, tight tracking, in a muted blue-gray.
- The page then splits. The left column is `/ METADATA`. The right column is `/ ARTICLE`.
- Metadata is a stack of rows with hairline rules: date, author, reading time, categories, then actions. Keys are 12px mono in a steel blue, `rgb(110, 156, 241)`. Values sit opposite them. Categories are outline pills.
- Body text is 18px, weight 300, line-height about 23px, in `rgb(192, 199, 209)`, on a measure of about 700px.
- Links are a mint, `rgb(117, 209, 196)`, with no underline.
- The nav is a row of mono chips with keyboard hints: `[B] Blog`, `[D] Docs`. The current one is filled.
- Actions in the metadata are engineer-native: copy the article for an LLM, view it as markdown.
- Art is generated and geometric, and it is framed like a figure, with room to expand it.

### What stands out

**The metadata column is the point.** A technical post is an object with properties. Date, length, topic, and what you can do with the text are typeset as a spec, in mono, with rules, the way an engineer expects to scan a header. It makes the page feel made for the reader rather than for a general audience.

**The title is an environment.** It is so large, and so light, that it behaves like architecture. You do not “read past” it. You enter the article beside it.

**Mono is the chrome, sans is the prose.** Labels, nav, and keys are mono. The article is a clean sans. The two never swap jobs, which is why the page can be dense in the sidebar and calm in the essay.

**Darkness is doing real work.** The navy is not a dark-mode toggle on a white layout. The rules, the pills, and the mint links are drawn for that ground. It feels like a tool left open at night, which matches “this is for engineers.” This pass stays on paper. A dark version can come later, designed for that ground rather than inverted from the light one.

**The title carries a generated figure.** Hovering the article title fades in a slow piece of generative art, labelled like a figure (`FIG. 01`), sitting beside the title rather than inside the essay. On this post it is a plotted line drawing: fine strokes, symmetrical, architectural, moving too slowly to feel like an animation. The essay has a second, separate image (a rendered geometric scene). The hover piece is the one that matters. It is unique to the post, it stays out of the way until you show interest in the title, and it gives the page a signature no template has. That behaviour is worth having. Their particular drawing is not.

### Why it looks good

Information that is usually stuffed under a title (date, tags, reading time) has been given a proper typographic form. The article column stays narrow and quiet, so the complexity lives in the margin where you can ignore it. The mono labels make the margin scannable in a second.

### What to carry onto this blog

- A real metadata column on articles, set in IBM Plex Mono, with hairline rules between rows.
- Fields that fit a learning journal better than a company blog:
  - Date
  - Reading time
  - Topic
  - Kind of piece (deep dive, note, project)
  - A short line for what the post is working through
- The same column on the index, scaled down to one row per post: date and topic in mono, title in Newsreader, a rule between entries. The index becomes a table of contents, which suits a journal with a small number of posts.
- Engineer-facing actions, used lightly: copy a link, view the source, RSS. One or two, not a toolbar.
- Figures treated as figures: a caption in mono, a frame, room around them.
- A generated mark per post, revealed by hovering the title. The rules for it are in [A mark for each post](#a-mark-for-each-post). The three directions each draw that mark in their own medium.

### What stays with them

The navy, the mint, the 100px title, and the keyboard-shortcut nav are Stripe’s identity. A personal journal in that exact palette will read as a stripe.dev theme.

Leave the rendered glass scenes, the kaleidoscopic blueprint, and the art controls (zoom, “edit in shell”) with them too. Those are a product surface. The behaviour we want is smaller: one slow mark, seeded by the post, present when a title is hovered, quiet the rest of the time.

The metadata pattern transfers onto paper. This pass uses paper for all three directions. Ink is a later dark-mode study, not a fourth layout.

---

## What the three share

These are the qualities worth designing toward, regardless of which direction wins.

1. **One job per element.** Title, label, link, and graphic do not share a colour or a size.
2. **A wide margin that works.** The contents list, the grid, and the metadata column are all ways of using the margin. The template’s centered 720px column leaves that margin empty.
3. **A narrow measure.** All three keep prose around 700–790px. That stays.
4. **One accent, used rarely.** Orange, grain, or mint. Never a palette.
5. **Labels in a secondary face.** Small, quiet, often mono or a gray sans. They organise the page so the reading face can stay calm.
6. **A graphic with a surface, used once.** Drawn, grained, or plotted. Stock photos and a hero image on every post are what the template already does.
7. **No card chrome.** Shadows, rounded media, and equal tiles are what make the current index look like a template.
8. **One generated mark per post, on hover.** Described below. It is the thing that makes a list of titles feel authored.

## What this blog needs that none of them have

- A single author’s voice, with no company frame around it.
- Room for a short post and a long one to feel equally intentional. The index cannot depend on a large archive or a featured product launch.
- The serif as the reading voice. Each reference would be a different site if the body were set in Newsreader. That difference is the point.
- A header of two or three links. Writing, About, maybe Notes. Nothing that resembles a product nav.

---

## A mark for each post

Stripe’s hover figure is the part of their blog that feels made, rather than typeset. Each post grows a piece of art from itself. It moves slowly. It appears when you hover the title, so a quiet page can still have a moment of surprise. It never sits on top of the prose.

All three directions get a mark like that. They share the behaviour and differ in the medium, so the three pages are recognisably different even before you read the layout.

### Shared behaviour

- The mark is seeded from the post (the slug is enough). The same post always grows the same mark. Two posts should not look alike.
- It is abstract. A post about TCP does not grow a diagram of a packet. Diagrams inside the essay are a separate thing, drawn on purpose, with captions. The mark is a signature, the way a book has a printer’s ornament.
- On the index, the mark is hidden. Hovering a title, or focusing it from the keyboard, fades that post’s mark in. Leaving fades it out. One mark is visible at a time, so the index stays a list of type.
- On the article, the mark has one small home near the title. It can keep moving there, slowly, because the reader has already arrived. It does not become a banner, a background, or a second hero image.
- Motion is a drift, on a cycle of several seconds. No bounce, no particles, no loading shimmer.
- `prefers-reduced-motion` shows one still frame of the same mark.
- The first pass has no controls. No zoom, no seed slider, no “edit this.”
- Colour stays inside the direction’s palette: ink, paper, and that direction’s single accent. The mark should look like it was printed with the page.

### Three media

| Direction | Medium | Where it lives |
| --- | --- | --- |
| A. The margin | An engraving. A few ruled lines, an arc or two, one stroke in vermilion. A lot of paper left bare. | In the margin, beside the title. |
| B. The open grid | A grain plate. One rectangle of slow colour, hue and drift seeded by the post. | In a single empty cell of the grid. |
| C. The field notes | A plotted trace. A thin line, like an instrument reading, with one point in the accent. | Inside the metadata column, between the rules. |

The engraving, the plate, and the trace should be identifiable at a glance. If all three end up as “a small abstract canvas in the corner,” the directions have collapsed.

---

## Three directions

These are directions to react to, not pages to build yet. All three are light. Dark mode is a later pass, once a light direction is chosen, so the dark version can be designed for ink rather than produced by inverting the paper.

They share the type system and the hover behaviour above. They differ in layout, in where the accent lives, and in the medium of the mark.

A single accent hue is proposed for each so the three are easy to tell apart. They can share one hue later if the comparison should be about layout alone.

### A. The margin

Incident’s contents list, set like the margin of a book.

**Ground.** Warm paper, off-white, close to `rgb(250, 247, 242)`. Text in a soft ink, not pure black. Code and small plates on a slightly deeper warm stone.

**Type.** Newsreader for titles and prose. Titles large, around 40–48px, weight 400, tight but not compressed. Prose at 18–19px with a generous line-height, nearer 1.6 than the template’s 1.7. Plex Mono for the contents list, the date, and topic labels, at 12–13px. Inconsolata only inside sentences.

**Accent.** A vermilion, in the family of incident’s orange and away from their exact hex. Used for links, the current contents item, and the topic label on the index. Nothing else.

**Index.** A single column. The latest post has a topic label, a large title, a two-line dek, and the date. Older posts are a list: mono date, serif title, mono topic. A hairline between them. Hovering a title fades that post’s engraving into the margin beside the row. The list itself stays type.

**Article.** Two columns from about 1100px up. The left column is sticky and holds the contents, nested, with the active heading in vermilion. The right column is the essay. The title is the first thing in the essay, left-aligned, with the date and topic in mono above it. On a narrow screen the contents collapse to a short list under the title.

**Mark.** An engraving in the margin. Few lines, drawn as if with a pen on the paper: a ruled fragment, an arc, a single vermilion stroke. The seed decides how many lines, their angles, and where the vermilion falls. It moves by drifting those lines a small distance and back. On the article it sits at the top of the contents column, small enough that the contents list remains the point of that column. It should feel like the ornament in a printed book, which is the *Piranesi* thread: an etching, not a picture of a building.

**Why it would suit this site.** It is the closest to the book, and it takes the incident.io contents list directly. Long posts about networking or operating systems get a map in the margin. Short notes do not look sparse, because the page was never depending on cards. The engraving gives every title a private mark without asking for an illustration.

### B. The open grid

Litmus’s space and surface, reduced to a journal.

**Ground.** Pure white. A hairline grid in a very light warm gray, or two vertical rules that mark the column edges. No filled panels behind text.

**Type.** Newsreader headlines set large, around 56px on the index and 44px on a post, weight 400. A section label in Plex Mono, 12px, tracked, warm gray, always above the headline. Body at 18px. Italic Newsreader is the only emphasis inside a headline, the way Litmus italicises one word.

**Accent.** Almost none in the text. Links are ink, with a thin underline that appears on hover, or a quiet underline always. Colour lives inside one graphic plate per page: a grain field in a single hue (a dulled green, a dusk blue, a rust). The plate is the pop. The essay stays monochrome.

**Index.** Lots of air. A mono label (“Latest”, then “Earlier”). One large title. Then entries with a great deal of space between them: date in mono on the left of the title, title in serif, one line of dek in a smaller Newsreader. The grid lines are visible in the gaps. Hovering a title fills one empty cell beside that row with the post’s grain plate, and clears it on leave. The rest of the grid stays blank.

**Article.** One column, deliberately. The Litmus lesson is emptiness, and a sidebar would fill it. Headings are large and light. A contents list, if a post is long enough to need one, is a single line of mono links under the title, not a second column. That is the trade: this direction gives up the incident contents margin in exchange for quiet.

**Mark.** The grain plate is the mark. Its hue, the angle of the grain, and the speed of a slow wash across it come from the post. One hue per post, dusty rather than neon: a dulled green, a dusk blue, a rust. No text on the plate. On the article the same plate sits once, in the white space beside or under the title, and it is the only saturated thing on the page. Diagrams in the essay can use that plate as their ground, with a mono caption, so figures and the mark share a material. Terminal excerpts can use Plex Mono on a near-black plate with a soft edge, the way Litmus draws a terminal as an object. That is a second surface, used rarely, and it is not the mark.

**Why it would suit this site.** It is the most spacious of the three, and the colour is an event rather than a theme. It asks for discipline: two plates on one screen and the page becomes a landing page. It is the right direction if the writing should feel open and the graphic should be the thing you notice when you pause on a title.

### C. The field notes

Stripe’s metadata column, rewritten for one person learning in public.

**Ground.** Warm paper, as in A, with a cooler cast so the page feels like a lab sheet rather than a book. Rules are ink at low opacity. The metadata column is the entire idea. An ink version of this layout is the natural dark mode later. It is not part of this pass.

**Type.** Plex Mono for every key in the metadata column, 12px. Newsreader for the title and the essay. The title is large, around 48–64px, left-aligned over the essay column, lighter in spirit than a bold template heading. It stays well under Stripe’s 100px. At that size a serif becomes a poster.

**Accent.** A deep blue-green for metadata keys and links. Categories are outline pills in that colour, the way Stripe sets Billing / Infrastructure / Engineering.

**Index.** A ruled list, like the metadata column extended down the page. Each row: date, topic, title, a short dek. The newest row can be taller. The page should look correct with four posts and with forty. Hovering a title draws that post’s trace into the row, a thin line running in the band under the title, and removes it on leave.

**Article.** From about 1100px up, a sticky left column about 280px wide:

- Date
- Reading time
- Topic
- Kind (deep dive, note, project)
- A contents list under a rule, once the post has enough headings

The essay sits to the right at roughly 680px. On small screens the metadata becomes a block under the title, then the essay is full width.

**Mark.** A plotted trace in the metadata column. A single line on the paper, seeded from the post, moving the way a slow pen plotter would: the line is already there, and a point travels along it. One sample on the line uses the blue-green. On the article the trace sits in a small frame under the metadata rows, captioned in mono (`Fig. 1`). Essay diagrams use that same frame and the same caption style, so a generated mark and a real figure belong to one system. Code uses Plex Mono on warm stone.

**Why it would suit this site.** The metadata column is the Stripe idea, rebuilt for one person learning in public: date, length, topic, and what kind of piece this is, scannable before you commit. The trace makes that column feel like an instrument rather than a form. On paper, with Newsreader in the essay, it stays a journal. The ink version of this page is the one to try when dark mode is in scope.

---

## Suggested accent roles

If the three directions should feel related, they can share this rule and vary only the ground and the layout:

| Token | Use |
| --- | --- |
| Paper | Page background |
| Ink | Text, softened, never pure `#000` on white |
| Stone | Code blocks, plates, hover fills |
| Rule | Hairlines at about 12% ink |
| Accent | Links, active contents item, metadata keys |
| Mono | Dates, topics, contents, captions |

Direction B is the exception: its accent lives in the plate, and the text stays ink.

## What I would want a reaction on

1. Which direction to mock first, or whether to mock all three at a small size (index and one article, including the hover mark) before committing.
2. Whether the three marks feel distinct enough: engraving, grain plate, plotted trace.
3. The accent hue. Vermilion (A), colour only inside the plate (B), or a blue-green (C). Or one hue across all three mocks so the comparison is about layout and the mark.

## Out of scope for the first design pass

- A new information architecture beyond Writing and About.
- Tags as a filter system. A topic label is enough until there are enough posts to filter.
- Dark mode. All three directions are light. An ink version, especially of C, comes after one direction is chosen.
- Art controls, seeds the reader can edit, and any literal illustration of the post’s topic.
- Replacing Newsreader, Inconsolata, or IBM Plex Mono.
