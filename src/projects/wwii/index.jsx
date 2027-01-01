import { FullImage, GalleryCard, Video, YouTube } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This documentary was created for my U.S. History class, back when I was in High School. This student
        documentary focuses on the various aerial assault craft used throughout WWII by Germany, Japan,
        America and other nations involved in the war. Found footage and music was sourced from royalty-free
        sources on YouTube and other sites.
      </p>
      <FullImage image="flying.jpg" spaced />
      <GalleryCard
        images={[
          'plane1.jpg',
          'plane2.jpg',
          'plane3.jpg',
          'plane4.jpg',
          'plane5.jpg',
          'plane6.jpg',
          'plane7.jpg',
          'plane8.jpg',
          'plane9.jpg',
          'plane10.jpg',
          'plane11.jpg',
          'plane12.jpg',
          'plane13.jpg',
          'plane14.jpg',
          'plane15.jpg',
          'plane16.jpg',
          'plane17.jpg',
          'plane18.jpg',
          'plane19.jpg',
          'plane20.jpg',
          'plane21.jpg',
        ]}
        textFirst
      >
        <h3>Fighter Planes</h3>
        <p>Click on an image to learn what the aircraft was called and where it was from.</p>
      </GalleryCard>
      <h2 className="spaced" style={{ marginBottom: '25px' }}>
        Final Documentary
      </h2>
      <Video name="film" ratio="1280/720" title="WWII Fighter Planes: Student Documentary" />
    </>
  );
}
