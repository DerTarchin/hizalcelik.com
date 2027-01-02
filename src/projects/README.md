# Project pages

`src/projects/<id>/` is the page at `hizalcelik.com/<id>/`:

- `index.jsx`: the content. The title, details, footer tags, lightbox and metadata are added around it.
- `images.json`: the page's images with their size, `title` and `cap` (caption). Sizes come from `npm run images`.
- `card.json`: how the picture for link previews is put together, for `npm run card -- <id>` (`--help` explains it). Cards that were made from other pictures don't have one.
- `*.txt`: code samples, if any.

Everything else about a project is its entry in `data/directory.json`.

## Components

Import them from `@/components`. Images are filenames from the page's `images.json`. An `.mp4` works anywhere an image does, and plays like a GIF; `npm run images` makes one from any GIF or video.

```jsx
// Main image; `double` puts two side by side, `gap` adds 5px between them, `even` matches heights
<FullImage image="main.jpg" spaced />
<FullImage images={['a.jpg', 'b.jpg']} double gap spaced />

// Text next to an image; `right` moves the image to the right
<ImageCard image="sketch.jpg" right>
  <h3>Title</h3>
  <p>Text, and <ImageLink image="main">a link that opens main.jpg</ImageLink>.</p>
</ImageCard>

// Gallery with text below it; `textFirst` puts the text above. Text is optional.
<GalleryCard images={['1.jpg', '2.jpg', '3.jpg']}>
  <h3>Title</h3>
</GalleryCard>

// Gallery without a card. Either way, images keep their order and fill the width in rows of
// equal height, whatever their shapes (src/lib/justify.js)
<ImageGrid images={['1.jpg', '2.jpg']} spaced />

// Text in a card
<TextCard><h3>Title</h3><p>Text</p></TextCard>

// Video in the site's own player. Convert and upload it first (see readme.txt), which prints this line.
// `autoplay` plays without sound while it's on the screen, and repeats
<Video name="film" ratio="1920/800" title="Between the Lines" spaced />

// Only for someone else's video
<Vimeo id="250009027" spaced />
<YouTube id="bX4GBNSvemQ" spaced />

// Any page in a frame; a demo can live in public/assets/media/indie/<id>/demo/
<Embed src="/assets/media/indie/eak/demo/index.html" spaced id="demo" />
<Embed src="/assets/media/indie/labs/demo/" spaced scrollHint />   {/* covered with "Scroll here" until someone does */}

// Code: import sketch from './sketch.txt?raw'
<CodeCard code={sketch} title="Sketch" subtitle="Written in Processing"
  source={<>sketch.pde (<a target="_blank" href="https://…">source</a>)</>} />

// Wide link; icon="source" | "doc" | "media"
<SourceLink href="https://github.com/…" />
<SourceLink href="/assets/media/indie/<id>/report.pdf" title="View the document" icon="doc" />

// Several links in a row, close together
<SourceLinks>
  <SourceLink href="…" title="Slides" icon="doc" />
  <SourceLink href="…" title="Report" icon="doc" />
</SourceLinks>

// Links to audio files play in a bar at the bottom of the page; `data-track` is the name it shows
<SourceLink href="/assets/media/indie/<id>/talk.mp3" title="Listen to the talk" icon="media" data-track="The Talk" />
<a href="/assets/media/indie/<id>/talk.mp3" target="_blank" data-track="The Talk">Listen</a>

// Tabs, and a link in the text that switches tab
<Tabs>
  <Tab id="one" title="One" active>…</Tab>
  <Tab id="two" title="Two">… <TabLink to="one">back</TabLink></Tab>
</Tabs>

// Caption, right under the image, video or demo it describes; on the right unless align="left"
<Caption>Copper, 2015</Caption>

// Small label next to a section's heading. For the whole project, use `unfinished` in the directory
<h3>Toy Car <Label>Unfinished</Label></h3>

// Small text that goes with the page: credits, links to documentation. `muted` is darker
<Note muted><em>You can view …</em></Note>
```

JSX keeps the space between words and tags only within a line. Don't break a line right before or after an inline tag.

## Fields in data/directory.json

The order of `work` is the order on All Works.

| Field | |
| --- | --- |
| `title`, `info`, `year` | `info` is the line under the title, and the tooltip on All Works. `year` can be `"2015-16"` or `"2011,2015"`. Sorting by date uses the latest year, and the season if `page.header` has one for that year ("Fall 2016") |
| `tags` | searchable; shown in the footer and the homepage gallery |
| `meta` | searchable; shown in the footer only |
| `course` or `courses` | `"60-201 \| Concept Studio II"`, searchable |
| `ai_assisted` | `1` if AI helped make it: generated images, or code or designs made with AI. Not for projects that are only about AI. Shows an "AI-assisted" label next to the heading, and makes it searchable, but isn't in the footer |
| `doodle` | `1` for sketches and experiments, which All Works can hide |
| `thumb`, `thumb_vid` | tile files, if not `<id>.jpg`; `thumb_vid: 1` means `<id>.mp4` |
| `url` | the tile links here instead of to a page |
| `group` | several tiles for one project. Every tile is found by all the project's tags, unless a tile has `only`: `"only": ["high school"]` means that tag (or course) finds just the tiles that list it. It stays in `tags`, `meta` or `course`, so the footer still shows it |
| `dirignore` | `1` leaves it off All Works |
| `img`, `style`, `btn` | homepage gallery: images, layout (1–4 take 3 images, 5 takes 6) and button text |

`gallery` lists which projects each homepage category shows, in order.

`page` holds what's only on the page itself:

| Field | |
| --- | --- |
| `header` | the columns of details, as `label: value`. A list (`["Art", "Fall 2016"]`) links each item to a search. Text can contain `[links](https://…)`, `[search links](?art)` and `*italics*` |
| `subtitle` | instead of `info`; `null` for none |
| `heading`, `title` | heading on the page and in the browser tab, instead of `title` above |
| `description` | for search engines and link previews. Default: `<subtitle>, by Hızal Çelik` |
| `ogTitle` | title in link previews |
| `unfinished` | `1` shows a small "Unfinished" label next to the heading, for projects that were never finished |
| `flush` | no space under the header |
