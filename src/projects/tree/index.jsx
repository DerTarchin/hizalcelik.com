import { Embed, GalleryCard, ImageCard, ImageLink, SourceLink } from '@/components';

export default function Content() {
  return (
    <>
      <Embed src="/assets/media/indie/tree/p5/index.html" id="demo" />
      <p>
        This clock project was for an assignment to create a way to tell time without using numbers. By using
        the growth of the branches and pedals I was able to visually display the hours, minutes and even
        seconds within a day.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2016-60212/hizlik/09/16/hizlik-clock/">
            on the class website
          </a>
          , as well as the <a target="_blank" href="https://ems.andrew.cmu.edu/2016-60212/hizlik/09/29/hizlik-clock-feedback/">
            class feedback
          </a> for this assignment.
        </em>
      </p>
      <GalleryCard images={['painting.jpg', 'prune.jpg', 'planning1.jpg', 'planning2.jpg']}>
        <h3>Planning and Influences</h3>
        <p>
          The artistic style was influenced by <ImageLink image="painting">traditional Japanese paintings</ImageLink> of cherry blossom trees and
          the mobile indie game <ImageLink image="prune">Prune</ImageLink> (which probably itself was also
          inspired by these paintings).
        </p>
        <p>
          In order to create realistic randomly drawn trees, I implemented several rules ranging from <ImageLink image="planning1">thickness</ImageLink> of the branch's starting point relative to ending
          point, and the <ImageLink image="planning2">angles</ImageLink> at which new branches were allowed to
          be grown from.
        </p>
      </GalleryCard>
      <ImageCard image="24hr.gif">
        <h3>24 Hour Clock</h3>
        <p>
          The tree clock grows every second of the day. To read the clock, this is what you need to look for:
        </p>
        <ul>
          <li>
            <b>Daytime</b>: The position of the sun, with top being noon
          </li>
          <li>
            <b>Hours</b>: number of branches
          </li>
          <li>
            <b>Minutes</b>: length of the shortest, currently growing branch (mid-way bend is half-hour mark)
          </li>
          <li>
            <b>Seconds</b>: number of bunches of blossoms
          </li>
        </ul>
      </ImageCard>
      <ImageCard image="change.gif" right>
        <h3>Falling Petals</h3>
        <p>
          Every minute, all of the blossoms that have grown each second beautifully fall off, signalling a new
          minute.
        </p>
      </ImageCard>
      <ImageCard image="grow.gif">
        <h3>Generative Growth</h3>
        <p>
          Each time the clock is run, the tree grows in a unique way. No two trees are ever the same. You can
          see an example of this by clicking repeatedly on the <a href="#demo">live demo</a> on the top of
          this page.
        </p>
      </ImageCard>
      <p>
        The hardest part of this project was actually debugging. As I added more tools to help me develop
        (such as the ability to speed up time or force a specific time of day), I realized more and more how
        many issues there were that I hadn't noticed in real-time, and figuring out what was wrong was quite
        an adventure.
      </p>
      <p className="sub">
        One such tool is visible in the top left corner of <ImageLink image="24hr">this video</ImageLink>.
      </p>
      <SourceLink
        href="https://github.com/DerTarchin/cmuems-60212/tree/master/hizlik-Clock"
        title="View the source code"
        right
      />
    </>
  );
}
