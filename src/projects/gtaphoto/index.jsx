import { GalleryCard, ImageGrid, ImageLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This satirical photography series explores the concept of travel photography in the space of reality
        and virtual reality. As video games and digital experiences gain more and more life-like details,
        expansive worlds and realistic physics, recreating real-life activities in these virtual worlds
        becomes more and more possible.
      </p>
      <p>
        For this project, I travelled around the city of Los Santos (based on Los Angeles) and the surrounding
        counties. Being a photographer myself, i used the in-game camera to view this virtual travel trip as I
        would a real one, capturing the people, places and landscape in a simulated black and white film
        camera.
      </p>
      <ImageGrid
        images={[
          'gta1.jpg',
          'gta2.jpg',
          'gta3.jpg',
          'gta4.jpg',
          'gta5.jpeg',
          'gta6.jpeg',
          'gta7.jpeg',
          'gta8.jpeg',
          'gta9.jpeg',
          'gta10.jpeg',
          'gta11.jpeg',
          'gta12.jpeg',
          'gta13.jpeg',
          'gta14.jpeg',
          'gta15.jpeg',
          'gta16.jpeg',
          'gta17.jpeg',
          'gta18.jpeg',
          'gta19.jpeg',
          'gta20.jpeg',
          'gta21.jpeg',
          'gta22.jpeg',
          'gta23.jpeg',
          'gta24.jpeg',
          'gta25.jpeg',
          'gta26.jpeg',
          'gta27.jpeg',
          'gta28.jpeg',
          'gta29.jpeg',
          'gta30.jpeg',
          'gta31.jpeg',
          'gta32.jpeg',
          'gta33.jpg',
          'gta34.jpeg',
          'gta35.jpeg',
          'gta36.jpeg',
        ]}
        spaced
      />
      <GalleryCard images={['album1.JPG', 'album2.JPG', 'album3.JPG']}>
        <h3>Presentation</h3>
        <p>
          The final results were curated within a travel album, <ImageLink image="album2">printed and placed into a physical album</ImageLink>, shared amongst the
          class without mentioning they were from a video game. I presented it as if I had gone on a trip
          during the previous week (during Thanksgiving break). Although some suspicions were raised about the
          realisticness of the photos, the fellow students thought it was a satire on over-editing photos. No
          one suspected it was not real photos. I consider this a success for my original intentions.
        </p>
      </GalleryCard>
      <p>
        In addition to travel photography, I also tried taking a normal timelapse, which also has "tricked" a
        fair amount of people. An Atomos Ninja Assassin used to capture footage, and After Effects to
        introduce blurring.
      </p>
      <Video name="timelapse" ratio="1920/822" title="GTA V Day/Night Weather Cycle Timelapse" silent spaced />
    </>
  );
}
