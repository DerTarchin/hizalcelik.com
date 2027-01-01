import { ImageCard, ImageLink, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="clock" ratio="1680/1050" title="Clock Clock" autoplay silent />
      <p>
        This clock is a digital recreation based on an <a href="https://vimeo.com/18789600" target="_blank">
          inspirational video
        </a> by <i>"Humans Since 1982"</i>. It consists of 24 analog clocks representing sections of one, large
        digital-looking clock display, as well as 2 smaller 60-second analog clocks representing the colon
        symbol between the hours and minutes.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/10/01/clock-in-clock-wip/">
            on the class website
          </a>
          , or download and run the <a target="_blank" href="https://drive.google.com/open?id=1DRYG444NcpsKXxk0INxGHEzs_dINdkhV">
            MacOS compiled .app
          </a>
          .
        </em>
      </p>
      <ImageCard image="spin.jpg" right>
        <p>
          Every 30 seconds an animation of all clocks are triggered, lasting 15 seconds. The second animation
          consists of a transition to the next minute.
        </p>
      </ImageCard>
      <ImageCard image="directions.jpg">
        <p>
          The biggest challenge was defining the behaviors of each clock, its start and finish positions, and
          the speed at which they must rotate in unison. They also had to have a level of "chaos," with each
          rotating different directions or speeds than neighbors.
        </p>
        <p>
          In <ImageLink image="directions">this picture</ImageLink>, I'm planning the directions and speeds of
          each clock.
        </p>
      </ImageCard>
      <ImageCard image="clock.mp4" right>
        <p>
          Another challenge was digitally displaying the clocks, which involves writing the calculations for
          the angles and circular animations of the clock hands.
        </p>
      </ImageCard>
      <SourceLink href="/assets/media/indie/clock/clock.pde" title="Download the source code" download />
    </>
  );
}
