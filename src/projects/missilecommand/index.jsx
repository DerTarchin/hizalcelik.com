import { ImageCard, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This was as a term project for a course <a
          target="_blank"
          href="http://www.bloomberg.com/news/articles/2015-06-11/five-of-the-best-computer-science-classes-in-the-country"
        >
          Bloomberg featured
        </a> as one of the best CS classes in the country. My project was one of <a target="_blank" href="http://www.kosbie.net/cmu/fall-14/15-112/gallery.html">
          30 projects
        </a> selected as an outstanding project, from a class of over 440 students. This is a ground-up recreation
        of the Atari classic, <a target="_blank" href="http://my.ign.com/atari/missile-command">
          Missile Command
        </a>
        . From art assets to game logic recreation to my own addition of internet-connected multiplayer,
        everything was developed by me in less than a month.
      </p>
      {/* <p class="sub muted"><em>View this project on <a target="_blank" href="https://github.com/DerTarchin/Missile-Command-with-Multiplayer">GitHub</a>.</em></p> */}
      <Video name="documentation" ratio="1920/1080" title="Multiplayer Missile Command Python Game Documentation" spaced />
      <ImageCard image="single.jpg" right>
        <h3>Faithful Recreation</h3>
        <p>
          Pixel by pixel, line by line, I remade the original game to the best of my ability. Game resolution
          and graphics, level difficulty and scoring, game mechanics and more are just like it should be. The
          only thing missing are the flying enemy ships and sound effects, due to lack of time.
        </p>
      </ImageCard>
      <ImageCard image="multi.jpg">
        <h3>Fair Online Multiplayer</h3>
        <p>
          The unique challenge for this assignment designing a simple and fair multiplayer gameplay that would
          also fit the classic style of the game. I wanted it to fit as seamlessly as if Atari had made it
          themselves. My design final design was a mirror of the original landscape, perhaps like an orbital
          ship shooting at the ground below.
        </p>
        <p>
          Online multiplayer was developed using Py Sockets, using a host IP adderss. Communication only
          involved player click coordinates, and the rest was rendered locally. Targets such as cities or
          weapon stations have hitboxes to help with the mouse click accuracy. Testing this game with my
          friend <a target="_blank" href="https://github.com/aknuck">
            Adam
          </a> really got intense and it's very fun to play.
        </p>
      </ImageCard>
      <SourceLink
        href="https://github.com/DerTarchin/Missile-Command-with-Multiplayer"
        title="View the source code"
      />
    </>
  );
}
