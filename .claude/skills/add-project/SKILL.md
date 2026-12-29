---
name: add-project
description: Add a project page to hizalcelik.com from a description and a folder of images, or add images to an existing page. Use when the user wants a new project, portfolio page or documentation page on the site, gives a folder of project images, or describes a page as sections (body text, blockquotes, galleries, videos).
---

# Add a project page

The site is in `/Users/hizal/dev/sites/hizalcelik.com`. Every path and command below is relative to that folder, so work from there wherever this skill was started. Resolve the user's own paths (such as the image folder) first.

You turn the user's material into `src/projects/<id>/` and an entry in `data/directory.json`. Scripts do the images and the scaffolding; you do the content. Read `src/projects/README.md` first: it has every component and directory field.

## 1. Collect

- Look at every image in the folder, so you can choose placement, captions and the tile. Leave the originals alone.
- Read two or three existing pages with similar content in `src/projects/`, for tone and structure.
- Needed: id, title, one-line info, year, tags. Take them from the user's words and files. Reuse existing tags (`npm run dev`, All Works, or search `data/directory.json`) before inventing new ones.
- Ask, in one go, only for facts you can't find. Never make up facts, dates, courses, clients, collaborators or links.
- Rename copies of images with meaningless names (`IMG_2041.HEIC` → `workbench.jpg`) in a temporary folder: the filename becomes the image's address.

## 2. Create

```bash
npm run new -- <id> --title "…" --info "…" --year 2026 --tags "art, code" --meta "…" \
  --category "Art, Code" --date "Fall 2026" --tech "[p5.js](https://p5js.org)" \
  --images <folder> --thumb <image>
```

- `npm run new -- --help` lists everything, including `--thumb-video`, `--doodle` and `--after`.
- Put the project in the homepage gallery only if the user asks: `--gallery` (3 images, or 6 for `--style 5`) with `--feature code,art`.
- The tile is cropped to a centered square. Crop a copy first if the subject isn't in the middle.
- More images later: `npm run images -- <id> <files>`.

## 3. Write the page

Edit `src/projects/<id>/index.jsx`, following the user's outline in their order:

| They say | Use |
| --- | --- |
| main or hero image | `FullImage spaced` |
| body, paragraph | `<p>` |
| blockquote, card | `TextCard`, or `ImageCard` if it has one image |
| gallery | `GalleryCard`, or `ImageGrid` without a card |
| video | `Vimeo`, `YouTube` |
| code | `CodeCard` with a `.txt` file |
| repo, PDF, file link | `SourceLink` |

- Use the user's own text as written. Fix only clear typos, and say so.
- Add `title` and `cap` in `images.json`, where you know them.
- Add `course`, more `page.header` columns or a `page.description` to the directory entry if they apply.
- For a featured project, set `btn` if "View Project" doesn't fit (such as "Watch Video"), and move its id in `gallery` if the user wants a certain position. New ones go last.
- If a page needs something no component does, prefer a prop on an existing component. Don't add page-specific CSS.

## 4. Verify

1. `npm run check` has no errors, and `npm run build` succeeds.
2. Open `/<id>/` with `npm run dev`, at desktop and phone width: images load, the lightbox opens, nothing overflows, no console errors.
3. Find it on `/search/` by title and by a tag. If it's featured, open it from the homepage gallery too.

## 5. Finish

- Show the user the page and list anything you assumed.
- Point out the rest of the checklist in `readme.txt` that applies (the "To add" sections in Todoist, video descriptions).
- Don't commit or push until the user says so. A push to `master` publishes the site.
- **Always create the hiz.al short link for a new page.** It's part of publishing, so do it without asking. Once the deploy has finished and the page is live (the link copies its title and description from there), run `shorturl <id> http://hizalcelik.com/<id>`. It commits and pushes to the `hiz.al` repo by itself. Then check that `https://hiz.al/<id>` opens the page.
- Don't use `shorturl -sync`: it looks for page folders at the top of this repo, where they no longer are, and would publish a link to `dist` instead.
- If you later change the page's title or description, run the same command again to update the link.
