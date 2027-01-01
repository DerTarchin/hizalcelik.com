import { FullImage, GalleryCard, ImageCard, ImageLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage images={['attic25.jpg', 'attic26.jpg']} double gap />
      <p className="spaced">
        My attic project was my first exploration into the world of 3D. This is one of my first projects using
        a 3D modeling software, and I used this opportunity to learn how to model, texture, set dress and
        light a scene.
      </p>
      <p className="not-spaced">
        I had originally intended to make a whole animated short from this set. The idea was about antiquated,
        abandoned toys in the attic coming together to form a community, and venture out of the attic to other
        parts of the house below. It was to be set to old-timey music, most likely <a href="https://www.youtube.com/watch?v=n2s2tPORlW4" target="_blank">
          <i>Les Feuilles Mortes</i> by Edith Piaf
        </a>
        . When paired with this music, I wanted the general ambience to be warm, dusty, yet solemn with tones
        of nostalgic sadness, of times forgotten. This is why I started modeling <ImageLink image="house5">the house</ImageLink> and <ImageLink image="Test_Bot">a toy robot character</ImageLink>, but ultimately this project was not
        completed.
      </p>
      <Video name="breakdown" ratio="1280/720" title="Attic Breakdown" autoplay silent spaced />
      <GalleryCard
        images={[
          'inspo_attic_1.jpeg',
          'inspo_attic_2.jpg',
          'inspo_attic_3.jpeg',
          'inspo_attic_4.jpeg',
          'inspo_attic_5.jpeg',
          'inspo_attic_6.jpg',
          'inspo_attic_7.jpg',
        ]}
        textFirst
      >
        <h3>Attic Inspiration</h3>
        <p>
          I really wanted the feeling of an attic that was crowded, dusty, and abandoned, yet wanted it to
          still have a warmth to it; an inviting quality to it that would make someone curious to explore it
          and discover the rich history hidden away in the depths of the disorganized piles laying around.
        </p>
      </GalleryCard>
      <GalleryCard
        images={[
          'screen.jpg',
          'screen2.jpg',
          'screen3.jpg',
          'attic1.jpg',
          'attic2.jpg',
          'attic3.jpg',
          'attic4.jpg',
          'attic5.jpg',
          'attic6.jpg',
          'attic7.jpg',
          'attic8.jpg',
          'attic9.jpg',
          'attic10.jpg',
          'attic11.jpg',
          'attic12.jpg',
          'attic13.jpg',
          'attic14.jpg',
          'attic15.jpg',
          'attic16.jpg',
          'attic17.jpg',
          'attic18.jpg',
          'attic19.jpg',
          'attic20.jpg',
          'attic21.jpg',
          'attic22.jpg',
          'attic23.jpg',
          'attic24.jpg',
          { img: 'attic25.jpg', title: 'Creating the House', cap: '' },
          { img: 'attic26.jpg', title: 'Creating the House', cap: '' },
          'attic27.jpg',
        ]}
        textFirst
      >
        <h3>Creating the Attic</h3>
      </GalleryCard>
      {/* house inspo */}
      <GalleryCard
        images={[
          'inspo_house_1.jpeg',
          'inspo_house_2.jpeg',
          'inspo_house_3.jpg',
          'inspo_house_4.jpg',
          'inspo_house_5.jpeg',
          'inspo_house_6.jpeg',
        ]}
        textFirst
      >
        <h3>House Inspiration</h3>
        <p>
          I wanted the house to be cute, inviting and have a personality. One of my main inspirations was the
          charming house from Pixar's <i>Up</i> film.
        </p>
      </GalleryCard>
      <GalleryCard images={['house1.jpg', 'house2.jpg', 'house3.jpg', 'house4.jpg', 'house5.jpg']} textFirst>
        <h3>Building the House</h3>
      </GalleryCard>
      {/* describe story, music */}
      <ImageCard image="Test_Bot.jpg">
        <h3>Robot Design (Unfinished Work in Progress)</h3>
        <p>
          Originally one of the main characters from my story was going to be an antique toy robot, inspired
          by the toys <ImageLink image="inspo_robo_11">advertised in the 50s and 60s</ImageLink>. With my
          limited 3D modeling experience, I tried my best to create a cute and simple, yet flexible and
          modular robot.
        </p>
      </ImageCard>
      <GalleryCard
        images={[
          'inspo_robo_1.jpeg',
          'inspo_robo_2.jpeg',
          'inspo_robo_3.jpeg',
          'inspo_robo_4.jpeg',
          'inspo_robo_5.jpeg',
          'inspo_robo_6.jpeg',
          'inspo_robo_7.jpeg',
          'inspo_robo_8.jpeg',
          'inspo_robo_9.jpeg',
          'inspo_robo_10.jpeg',
          'inspo_robo_11.jpeg',
        ]}
        textFirst
      >
        <h3>Character Inspiration</h3>
      </GalleryCard>
    </>
  );
}
