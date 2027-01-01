import { GalleryCard, ImageCard, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        A webapp designed to help you track and manage your shows and movies. It had many features including
        alerts of upcoming release dates, managing custom lists of shows and movies, marking watched movies,
        episodes and shows, detailed info for media and actors, and more! A <a href="#mobile">mobile</a> and <a href="#desktop">desktop</a> version were made for different classes, and they do not share a
        database or code.
      </p>
      {/* <p class="sub muted"><em>View the <a target="_blank" href="https://github.com/DerTarchin/TellE-mobile">mobile version</a> and <a target="_blank" href="https://github.com/DerTarchin/TellE-desktop">desktop browser version</a> on GitHub</em>.</p> */}
      <Video name="showcase" ratio="1920/1080" title="Tell-e (Mobile App Prototype Showcase)" autoplay silent spaced />
      <ImageCard image="poster2.jpg" right id="mobile">
        <h3>Mobile</h3>
        <p>
          The mobile version was created for a masters-level course focused on good mobile development
          practices. We conducted user surveys, case studies, and more while designing the app. We also
          created prototypes, wireframes and mock designs (including the motion graphic above). You can also
          view the live demo of the state of the product as of the end of the course, on the right.
        </p>
        <p>
          Feel free to view the <a target="_blank" href="/assets/media/indie/telle/report.pdf">
            project report
          </a> as well. It describes all the steps mentioned.
        </p>
      </ImageCard>
      <Video name="demo" ratio="608/1080" title="Tell-e Demo (Mobile App)" silent spaced />
      <ImageCard image="desktop.jpg" id="desktop">
        <h3>Desktop</h3>
        <p>
          For the browser-based implementation, this was for my Webapps class, the first time I'd ever made a
          webapp. My partner, <a target="_blank" href="https://www.linkedin.com/in/connor-maines-5209328b/">
            Connor Maines
          </a>
          , and I worked on building our first Django app, connecting the API of Trakt.tv, and mastering the
          concept of templating. What I learned in this project helped all future projects as well as inspire
          me to focus on front end development and webapp design.
        </p>
      </ImageCard>
      <GalleryCard
        images={[
          'poster.jpg',
          'poster2.jpg',
          'proto.jpg',
          'desktop.jpg',
          'screen1.jpg',
          'screen2.jpg',
          'screen3.jpg',
          'screen4.jpg',
          'screen5.jpg',
          'episode.jpg',
        ]}
      >
        <h3>Showcase</h3>
      </GalleryCard>
      <SourceLink
        href="https://github.com/DerTarchin/TellE-mobile"
        title={
          <>
            View the source code <span className="muted">- mobile version</span>
          </>
        }
      />
      <SourceLink
        href="https://github.com/DerTarchin/TellE-desktop"
        title={
          <>
            View the source code <span className="muted">- desktop version</span>
          </>
        }
        right
        textRight
      />
    </>
  );
}
