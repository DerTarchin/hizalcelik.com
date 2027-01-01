import { FullImage, GalleryCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        <em>Time</em> is a combined title for two pieces representing the life of a simple structure. The
        first, an ink series titled <em>Still Here</em>, had 25 different drawings detailing construction,
        multiple residents and the time that passes with their lives, inevitable abandonement and the
        deterioration that follows.
      </p>
      <p className="sub muted">
        <em>
          You can download the series presentation file <a target="_blank" href="/assets/media/indie/time/time.pptx">
            here
          </a>
        </em>
        .
      </p>
      <FullImage image="time.mp4" spaced />
      <GalleryCard images={['step1.jpg', 'step2.jpg', 'step3.jpg', 'bts.jpg']}>
        <h3>Creation Process</h3>
      </GalleryCard>
      <GalleryCard
        images={[
          'scan2.jpg',
          'scan4.jpg',
          'scan7.jpg',
          'scan10.jpg',
          'scan13.jpg',
          'scan16.jpg',
          'scan19.jpg',
        ]}
      >
        <h3>Scans</h3>
      </GalleryCard>
      <p>
        The following year I decided to revisit this project, but this time create it completely from scratch
        using only Microsoft PowerPoint, like I do for <a target="_blank" href="/search?k=powerpoint/">
          many other projects
        </a>
        . I used triggers and animations to let the user "control time." The choice to use triggers over
        standard slide hyperlinks is because this allows for rapid clicking and "overlapping" animations.
      </p>
      <p className="sub muted">
        <em>
          You can download the interactive file <a target="_blank" href="https://drive.google.com/open?id=1VdTxuwmYEFQeslOwIrR6boZjyEASNFt5">
            here
          </a>
        </em>
        .
      </p>
      <Video name="documentation" ratio="1920/1200" title="Time (PowerPoint Art)" autoplay spaced />
      <GalleryCard images={['interactive1.jpg', 'interactive2.jpg', 'interactive3.jpg', 'interactive4.jpg']}>
        <h3>Stages</h3>
      </GalleryCard>
    </>
  );
}
