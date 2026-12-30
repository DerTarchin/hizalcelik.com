import { CodeCard, GalleryCard, ImageLink } from '@/components';
import code_snippet from './snippet.txt?raw';

export default function Content() {
  return (
    <>
      <p>
        This is an experiment on writing and following instructions. The process is simple: write a "looping"
        instruction to draw something, then have several volunteers attempt to follow it without seeing an
        example. It is surprising how many variations you can get from even the strictest instructions.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/09/03/instructional-assignment-hc/">
            on the class website
          </a>
          .
        </em>
      </p>
      <CodeCard code={code_snippet} title="Instructions" />
      <GalleryCard images={['game1.jpg', 'game2.jpg', 'game3.jpg']}>
        <h3>Reflections on Responses</h3>
        <p>
          The <ImageLink image="game2">second image</ImageLink> (last to be created) was the most shocking and
          different. I had imagined my instructions to be clear and result in the other two images, but I
          never imagined the drawer would read into the directions and really overthink it and think outside
          the box like that. No rules were broken- I never stated the circles shouldn’t be connected to each
          other physically by its outline, and I never stated the circles have to be a single color. Although
          I know that I would revise those rules later to have a more set design standard.
        </p>
      </GalleryCard>
    </>
  );
}
