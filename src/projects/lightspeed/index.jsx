import { FullImage, GalleryCard, ImageCard, ImageLink, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="banner.jpg" />
      <p>
        <em>Lightspeed</em> is an interactive simulation of a classic hyperspace-like imagery seen in sci-fi
        movies and games. Using open-sourced face-tracking technology, the viewer can adjust the point of view
        in this virtual world, looking around the “corner” and moving side-to-side. I really enjoyed making
        this interactive work, as it was both pleasing for me to look at and a fun experience manipulating an
        imagery that has long since been static and prerendered for viewers, like watching a movie.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2016-60212/hizlik/10/14/hizlik-faceosc/">
            on the class website
          </a>
          .
        </em>
      </p>
      <Video name="documentation" ratio="1920/1080" title="Lightspeed Documentation (FaceOSC)" silent spaced />
      <p className="sub ta-right">
        Demonstartion the software, the face-tracking debug mode, and the view from a user.
      </p>
      <ImageCard image="loop.mp4">
        <p>
          The viewer can move their head side to side, or turn their head side to side. Doing so adjusts the
          angle of their vision through lightspeed and hyperspace.
        </p>
        <p>
          The software calculates the direction and position of the head, and shifts the centerpoint of the
          tunnel as well as the curvature of the stars' paths.
        </p>
      </ImageCard>
      <GalleryCard images={['diagram1.jpg', 'diagram2.jpg', 'diagram3.jpg', 'wallpaper.jpg']}>
        <h3>Planning and Sketches</h3>
        <p>
          Planning everything from the visual style of the <ImageLink image="diagram1">tunnel effect</ImageLink> or <ImageLink image="diagram2">light streaks</ImageLink>, to the <ImageLink image="diagram3">mappings of the user's head movement</ImageLink>.
        </p>
      </GalleryCard>
      <SourceLink
        href="https://github.com/DerTarchin/cmuems-60212/tree/master/hizlik-faceOSC"
        title="View the source code"
      />
    </>
  );
}
