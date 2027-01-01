---
name: add-project
description: Add a project page to hizalcelik.com from a description and a folder of images, or add images to an existing page. Use when the user wants a new project, portfolio page or documentation page on the site, gives a folder of project images, or describes a page as sections (body text, blockquotes, galleries, videos). Also writes the article and plans the layout, in the user's own voice, when they don't provide them.
---

# Add a project page

The site is in `/Users/hizal/dev/sites/hizalcelik.com`. Every path and command below is relative to that folder, so work from there wherever this skill was started. Resolve the user's own paths (such as the image folder) first.

You turn the user's material into `src/projects/<id>/` and an entry in `data/directory.json`. Scripts do the images and the scaffolding; you do the content. Read `src/projects/README.md` first: it has every component and directory field.

## 1. Collect

- Look at every image in the folder, so you can choose placement, captions and the tile. Leave the originals alone.
- Read two or three existing pages with similar content in `src/projects/`, for tone and structure.
- Needed: id, title, one-line info, year, tags. Take them from the user's words and files. Reuse existing tags (`npm run dev`, All Works, or search `data/directory.json`) before inventing new ones.
- If the user gave a folder but no article, read everything else in it too: notes, readmes, proposals, class posts, presentations, emails, code and dates. That's where the story and the facts are.
- Look for a "before", sketches and early versions, not only final images.
- Ask, in one go, only for facts you can't find. Never make up facts, dates, courses, clients, collaborators or links.
- Rename copies of images with meaningless names (`IMG_2041.HEIC` → `workbench.jpg`) in a temporary folder: the filename becomes the image's address.

## 2. Create

```bash
npm run new -- <id> --title "…" --info "…" --year 2026 --tags "art, code" --meta "…" \
  --category "Art, Code" --date "Fall 2026" --tech "[p5.js](https://p5js.org)" \
  --images <folder> --thumb <image>
```

- `npm run new -- --help` lists everything, including `--thumb-video`, `--doodle` and `--after`.
- Add `--ai-assisted` if AI helped make the project: generated images, or code or designs written with AI. A project that is only *about* AI doesn't count, and neither does your help with the page itself. If the files don't make it clear and the project is from 2022 or later, ask. For an existing project it's `"ai_assisted": 1` in `data/directory.json`. It shows a label next to the heading and is searchable; don't also add it to `--tags` or `--meta`, which show in the footer.
- Put the project in the homepage gallery only if the user asks: `--gallery` (3 images, or 6 for `--style 5`) with `--feature code,art`.
- The tile is cropped to a centered square. Crop a copy first if the subject isn't in the middle.
- More images later: `npm run images -- <id> <files>`.

## 3. Write the page

Edit `src/projects/<id>/index.jsx`. If the user gave the text and layout, follow their outline in their order. For whatever they left out (the text, the layout or both), see "When you write it" below.

| They say | Use |
| --- | --- |
| main or hero image | `FullImage spaced` |
| body, paragraph | `<p>` |
| blockquote, card | `TextCard`, or `ImageCard` if it has one image |
| gallery | `GalleryCard`, or `ImageGrid` without a card |
| video, film, demo with sound | `Video`, hosted on media.hiz.al (see below) |
| GIF, short loop, animation | any image component, with an `.mp4` (never a GIF, see below) |
| code | `CodeCard` with a `.txt` file |
| repo, PDF, file link | `SourceLink` |

- Text the user gave you: use it as written. Fix only clear typos, and say so.
- Add `title` and `cap` in `images.json`, where you know them.
- Add `course`, more `page.header` columns or a `page.description` to the directory entry if they apply.
- For a featured project, set `btn` if "View Project" doesn't fit (such as "Watch Video"), and move its id in `gallery` if the user wants a certain position. New ones go last.
- **Never put a GIF on the site. Always use a video that plays like one**: silent, looping, starting by itself, no controls. The image components already play any `.mp4` this way, in cards, grids and the lightbox.
  - Look for the original footage, screen recording or render first, and make the loop from that. Convert the GIF itself only if there's nothing better.
  - Cut the clip to the part that matters and keep its original speed, unless the user wants it sped up. GIFs were often sped up only to save space.
  - `npm run images -- <id> <clip or GIF>` makes the video (up to 1280 wide) and its placeholders. Compare it with the original, and check the file size.
  - The one exception is an image that needs a see-through background, which video can't do in every browser. The script keeps those as GIFs; tell the user when that happens.
- **Host longer videos ourselves, in the site's own player.** That's anything to watch rather than glance at: films, documentation, demos, anything with sound or controls. Don't embed Vimeo or YouTube, unless the video is someone else's or the user asks. Short silent loops that stand in for a GIF are not this; they go through `npm run images`, as above.
  - Use the original export, not a copy downloaded from Vimeo or YouTube. Look in the project's folder in `~/Documents` and in `~/Movies`, where many items are Finder aliases to the real file. If there are several versions, pick the finished one and say which.
  - `npm run video -- <id> <name> <file> --poster <second or image>` converts it into several qualities and prints the `<Video>` line for the page. Use a short name that says what it is (`film`, `demo`, `making-of`). For the still, pick a strong frame or the video's title card, never a black or blurry one.
  - Add `title`, and `autoplay` if it should start by itself: it then plays without sound and repeats, only while it's on the screen. Good for silent or ambient pieces, not for films.
  - Check it locally before it's online: copy `~/Desktop/Dump/site-videos/<id>` to `dist/_media/<id>` after building with `VITE_MEDIA_URL=/_media npm run build`, and open it with `npm run preview`.
  - `npm run video:upload` puts it on media.hiz.al. Anyone with the address can watch it from then on, so if the page isn't approved yet, ask first. It never deletes anything. The page needs the upload before it's published.
  - Files stay out of this repo. Once the video plays from media.hiz.al, remove what you made for it in `~/Desktop/Dump/site-videos`.
- If a page needs something no component does, prefer a prop on an existing component. Don't add page-specific CSS.

### When you write it

**Learn the voice first.** Read four or five pages the user wrote: the closest in subject, plus some from the same years. Read their own writing in the project folder too. Before drafting, note how they open, how long their paragraphs are, which words they repeat, and how they talk about what went wrong. `src/projects/biopticon/` is an approved example of a page written this way; `carscanner`, `missilecommand` and `time` are their own writing. What to expect:

- First person, past tense, plain words, short paragraphs. It sounds like showing the project to a friend, not like a case study or a sales page.
- Opens with what it is and why they made it: the class, the client or the idea.
- Explains how it was made step by step, naming the actual tools, and why each choice was made.
- Honest about what was hard, went wrong or ran out of time, with a little humor. An exclamation mark now and then, not in every paragraph.
- Short, plain headings ("Design Process", "Challenges"). A subtitle (`info`) of one short line.
- No marketing words, no big claims, no summary at the end that repeats the page.

Don't copy their typos, or reuse sentences from other pages.

**Plan the layout from the material:**

1. Strongest image or the video at the top, then one or two paragraphs of introduction.
2. Before and after next, if there is one, with matching crops side by side.
3. The process in the order it happened: an `ImageCard` where one image explains the text, alternating sides with `right`; a `GalleryCard` where several do.
4. Challenges, or what they'd do differently, only if the material supports it.
5. The remaining good images in a gallery, then links to the source, files or video.

Use the best images, not all of them; leave out near duplicates. Break up long text with images, and keep each image next to the text about it. Look at how similar pages are laid out, and don't give every page the same structure.

**Stay truthful.** Every fact, reason and feeling has to come from the user or their files. If the story needs something you don't have (why they chose it, what was hardest), ask, or leave it out. Respect anything they asked not to mention, in captions, filenames, tags and images too.

**Then reread it** next to one of their own pages, and rewrite whatever doesn't sound like them. When you show it, say that the text and layout are yours to review, and list which statements you inferred and from what.

## 4. Make the share card

Every project has its own picture for link previews (`public/assets/media/share/<id>.jpg`, wide, 1200x630). It's either one strong image or several cut into slanted shards. Make it by eye; never let a script or the file order choose.

**Choose the images.** Look at every image of the project, and pick your favorites by hand.

- If a video has a title card or a good still or thumbnail, prefer that. Otherwise take the best frame from the original video.
- Look in the user's project folders for higher-resolution originals. Put stills, originals and finished pieces for the card in a temporary folder, and pass it with `--from`.
- Show final results, not behind-the-scenes shots, unless the process is the point: then pair them, such as a final render beside its wireframe, or sketches beside the results.
- Respect whatever the user asked not to mention. Text in screenshots is readable at this size.

**Choose the number of shards from the material**, not the other way around.

- One strong image often beats shards: a title card, a logo, the final render, the best photo. Start by asking whether one is enough.
- Use 2 to 6 shards when the project is really about several things, and each one still reads at a small size.
- Many similar items (poses, characters, generated cities) work better as a tidy grid without divider lines, each item whole. Make that picture yourself and use `--image`.

**Put it together** in `src/projects/<id>/card.json` (`npm run card -- --help` has the layouts and fields):

```json
{
  "layout": "3b",
  "images": [
    {"file": "final.jpg", "x": 0.4, "y": 0.5, "zoom": 1.2},
    {"file": "sketch.jpg"},
    {"file": "loop.mp4", "at": 2.5}
  ]
}
```

```bash
npm run card -- <id> --preview <temporary file.jpg>   # large, to look at
npm run card -- <id>                                  # the real one
npm run card -- <id> --image <finished picture>       # instead of card.json
```

- The main subject of each shard is fully visible, and centered in the shard's own slanted shape, not in the box around it. `x` and `y` are the point of the image that goes there.
- Related shards show their subjects at the same scale.
- Crop out window edges, toolbars, the desktop, paper and table edges, black bars, on-screen controls and stray slivers.
- Titles and logos are centered both ways.
- Use a white divider where a black one disappears into dark images.

**Look at the preview at full size**, fix what's off, and repeat until nothing is. Then show it to the user. Changes to the card never change the article's images, unless the user asks.

## 5. Verify

1. `npm run check` has no errors, and `npm run build` succeeds.
2. Open `/<id>/` with `npm run dev`, at desktop and phone width: images load, videos play, the lightbox opens, nothing overflows, no console errors.
3. Find it on `/search/` by title and by a tag. If it's featured, open it from the homepage gallery too.

## 6. Finish

- Show the user the page and the share card, and list anything you assumed.
- Point out the rest of the checklist in `readme.txt` that applies (the "To add" sections in Todoist, video descriptions).
- Don't commit or push until the user says so. A push to `master` publishes the site.
- **Always create the hiz.al short link for a new page.** It's part of publishing, so do it without asking. Once the deploy has finished and the page is live (the link copies its title and description from there), run `shorturl <id> http://hizalcelik.com/<id>`. It commits and pushes to the `hiz.al` repo by itself. Then check that `https://hiz.al/<id>` opens the page.
- Don't use `shorturl -sync`: it looks for page folders at the top of this repo, where they no longer are, and would publish a link to `dist` instead.
- If you later change the page's title or description, run the same command again to update the link.
