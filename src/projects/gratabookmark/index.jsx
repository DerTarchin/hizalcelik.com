import { FullImage, GalleryCard } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        The Book Club at Grata reached out to me to help design a bookmark for their members. I chose to use
        MidJourney v3 to help generate a variety of designs in a short amount of time, pleasing the client and
        providing them many full-resolution options. This was my first time using A.I. to create assets for a
        project.
      </p>
      <FullImage images={['bookmark2.jpeg', 'bookmark1.jpeg']} double />
      <GalleryCard
        images={['designs1.jpg', 'designs2.jpg', 'designs3.jpg', 'designs4.jpg', 'designs5.jpg']}
        textFirst
      >
        <h3>Original Options</h3>
        <p>
          I used many data-oriented prompts along with more physical terms like "origami" and "watercolor".
        </p>
      </GalleryCard>
      <GalleryCard
        images={['text1.jpg', 'text2.jpg', 'text3.jpg', 'text4.jpg', 'text5.jpg', 'text6.jpg', 'text7.jpg']}
      >
        <h3>Font Options</h3>
      </GalleryCard>
    </>
  );
}
