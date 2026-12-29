import { GalleryCard, YouTube } from '@/components';

export default function Content() {
  return (
    <>
      <YouTube id="9w0sQAdUk9k" />
      <p>
        Originally meant as a simple walk cycle for an technical assignment, this quickly turned into a
        humourous take on a lunar cycle. Vue xStream (integrated with Maya) was used for a majority of the
        visual rendering. Meant to be played on loop.
      </p>
      <GalleryCard
        images={[
          'walk1.gif',
          'walk2.gif',
          'walk3.gif',
          'process1.jpg',
          'process2.jpg',
          'process3.jpg',
          'workspace.jpg',
        ]}
      >
        <h3>Process</h3>
      </GalleryCard>
    </>
  );
}
