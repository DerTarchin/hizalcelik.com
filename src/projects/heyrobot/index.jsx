import { GalleryCard, ImageLink } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        In this course we were tasked with using large scale crafting and materials tools like laser printers,
        CNC machines and other workshop tools. For my project, I wanted to make a floating "pod" that a user
        can sit and relax in while they float around. It proved to be a difficult task, as I didn't have
        enough time to test a smallscale size for any issues. It turns out, I forgot about simple physics of
        weight balancing on a floating device, which I get into in detail <a href="#ball">below</a>.
      </p>
      <GalleryCard images={['egg1.jpg', 'egg2.jpg', 'egg3.jpg']}>
        <h3>Egg (Prototype)</h3>
        <p>
          Initially, I designed this pod to be egg-shaped and devised a structural shape that I assumed would
          be strong and symettrical. I designed it in <ImageLink image="egg2">CAD software</ImageLink> and
          built it using a <ImageLink image="egg3">laser printer and cardboard</ImageLink>.
        </p>
        <p>
          However, I never had the chance to test it in water using waterproof materials. I also got to the
          next step, figuring out what material would "wrap around" the pod.
        </p>
      </GalleryCard>
      <GalleryCard
        images={['ball1.jpg', 'ball2.jpg', 'ball5.jpg', 'ball3.jpg', 'ball4.jpg', 'ball6.jpg']}
        id="ball"
      >
        <h3>Ball</h3>
        <p>
          Due to time constraints, I cut back on my designs and borrowed a <ImageLink image="ball2">commercial inflatable ball</ImageLink>, large enough for someone to stand
          in, and designed a seat to fit it. I designed the seat to <ImageLink image="ball3">have curves</ImageLink> in all of the structurally strained areas to
          prevent the ball from ripping or bursting under pressure. I also designed it as multiple pieces that
          could be <ImageLink image="ball5">put together like a jigsaw puzzle</ImageLink>.
        </p>
        <p>
          This was never able to be tested in water, however, as I quickly realized that the seat was not
          symettrically balanced (even without a person sitting on it), and would tend to roll the ball
          backward.
        </p>
        <p className="sub">
          The most difficult aspect of this project was actually getting all of the pieces into the ball
          through the slit designed for a person to enter with, and then inflating the ball with everything
          inside it.
        </p>
      </GalleryCard>
    </>
  );
}
