hizalcelik.com: a React site built with Vite into plain HTML pages.

$ npm install        once
$ npm run dev        work on the site (http://localhost:5173)
$ npm run build      build into dist/
$ npm run preview    look at the build (http://localhost:4173)
$ npm run check      find missing images, broken references and leftovers

Every push to master is built and published by .github/workflows/deploy.yml.
This needs GitHub > Settings > Pages > Source set to "GitHub Actions".


>> NEW PROJECT

With Claude: describe the project and point to a folder of images (.claude/skills/add-project).
By hand:
$ npm run new -- myproject --title "My Project" --info "One line." --year 2026 --tags "art, code" \
    --images ~/Desktop/myproject --thumb ~/Desktop/tile.jpg
then edit src/projects/myproject/index.jsx. Components and fields: src/projects/README.md

More images later:
$ npm run images -- myproject new-photo.jpg

Picture for link previews (put it together in src/projects/myproject/card.json, or use a finished one):
$ npm run card -- myproject
$ npm run card -- myproject --image ~/Desktop/card.jpg

Video with controls or sound, in the site's own player (short loops go through "npm run images" instead):
$ npm run video -- myproject film ~/Movies/film.mov --poster 12.5     (the still: a second, or an image)
$ npm run video:upload
The first prints the <Video> line for the page, and puts the files in ~/Desktop/Dump/site-videos. The second
adds them to the Cloudflare R2 bucket "media", which media.hiz.al serves. They don't go in this repo.

Checklist
1) npm run check has no errors
2) Todoist updated (project "hizalcelik.com", the "To add" sections)
3) golan project: add the link and an "Update" banner to the original documentation
   <div style="background: #fec107; color: #654404; padding: 8px 15px; border-radius: 8px; margin-bottom: 35px"><b>Update:</b> As of 2020, an updated documentation for this project is now on my website at <b><a href="http://hizalcelik.com/PROJ_ID" style="color: #654404">hiz.al/PROJ_ID</a></b>.</div>
4) once it's live: shorturl PROJ_ID http://hizalcelik.com/PROJ_ID   (not -sync, it can't find pages in src/projects)
5) linked videos end their description (YT/Vimeo) with:
   You can learn more about this project at http://hiz.al/PROJ_ID


>> WHERE THINGS ARE

data/directory.json   every project: title, tags, details, homepage galleries
data/courses.json     courses on the About page
src/projects/<id>/    the content of each project page
src/components/       what the pages are made of
src/pages/            homepage, All Works, About, ... (/directory lists everything by date; nothing links to it)
src/styles/           CSS
public/               files served as they are: images, embedded demos
scripts/              the commands above, and the build


>> IMAGE SIZES (npm run images makes these)

project page   full 2000 longest side, thumb-2x 400 high, thumb 200 high, thumb-s 100 high,
               thumb-xs 100 high at quality 10
               GIFs and videos become a silent looping mp4, up to 1280 wide (see-through GIFs stay GIFs)
homepage       gallery-l 2000, gallery-m 1200, gallery-s 800, gallery-xs 500 at quality 10 (longest side)
All Works      thumb 500 square, thumb-s 256 square, video 500 square mp4 without sound
link previews  share 1200x630 (npm run card). Other pages, and projects without one, use card-thumb.jpg
