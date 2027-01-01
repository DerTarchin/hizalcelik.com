import { GalleryCard, ImageCard, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        <em>Cats in Space with No Fuel</em> is a Unity-powered game coded by <a href="https://www.matthewbofenkamp.com/" target="_blank">
          Matthew Bofenkamp
        </a> and designed by myself. The premise is that a spaceship of cats has become stranded after running out
        of fuel, and one brave cat, with the help of their robotic friend, has to to go out exploring the
        dangerous depths of space to retrieve fuel.
      </p>
      <p className="not-spaced">
        To play the game, you must direct the cat and bot around space, trying to collect enough floating gold
        nuggets to afford enough gas for the ship. The player can use the bot, which moves inversely in a
        circlular motion to the cat, to push away dangerous asteroids. If enough asteroids hit the cat, the
        poor cat will die. Each time the player has collected enough gold, they must find the randomly located
        space station to purchase gold, then bring it back to the ship. This process must be repeated a few
        times.
      </p>
      <Video name="demo" ratio="1728/1080" title="Cats in Space with No Fuel (Game Demo)" autoplay silent spaced />
      <ImageCard image="storyboard.JPG" right>
        <h3>Storyboard</h3>
        <p>
          The story is told through the form of <a href="#cutscenes">cutscenes</a>.
        </p>
      </ImageCard>
      <GalleryCard
        images={[
          'cutscene_1.jpg',
          'cutscene_2.jpg',
          'cutscene_3.jpg',
          'cutscene_4.jpg',
          'cutscene_5.jpg',
          'cutscene_6.jpg',
          'cutscene_7.jpg',
          'cutscene_8.jpg',
          'cutscene_9.jpg',
          'cutscene_fill_tank.jpg',
          'cutscene_fuel_fail.jpg',
          'cutscene_fuel_success.jpg',
          'cutscene_tank1.jpg',
          'cutscene_tank2.jpg',
          'cutscene_tank3.jpg',
          'cutscene_end1.jpg',
          'cutscene_end2.jpg',
          'cutscene_end3.jpg',
        ]}
        textFirst
        id="cutscenes"
      >
        <h3>Cutscenes</h3>
      </GalleryCard>
      <GalleryCard
        images={[
          'bot.gif',
          'damage.gif',
          'gas.gif',
          'move.gif',
          'rock2.png',
          'rock3.png',
          'rock5.png',
          'wrench.png',
          'ship1.png',
          'ship2.png',
          'station.png',
          'background.jpg',
        ]}
      >
        <h3>Assets</h3>
      </GalleryCard>
      <SourceLink
        href="https://drive.google.com/file/d/12XHKDp_1loTt7HaccZHZPo80r3J3tVLf/view?usp=sharing"
        title="View the Unity project files"
      />
    </>
  );
}
