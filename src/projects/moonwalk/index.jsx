import { GalleryCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="animation" ratio="1280/720" title="Moon Walk 3D Walk Cycle (Maya and Vue Xstream)" />
      <p>
        Originally meant as a simple walk cycle for an technical assignment, this quickly turned into a
        humourous take on a lunar cycle. Vue xStream (integrated with Maya) was used for a majority of the
        visual rendering. Meant to be played on loop.
      </p>
      <GalleryCard
        images={[
          'walk1.mp4',
          'walk2.mp4',
          'walk3.mp4',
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
