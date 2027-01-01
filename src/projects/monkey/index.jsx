import { CodeCard, FullImage, ImageCard, Video } from '@/components';
import code_snippet from './snippet.txt?raw';

export default function Content() {
  return (
    <>
      <Video name="documentation" ratio="1920/1080" title="Monkey, Monkey Documentation" autoplay spaced />
      <p>
        This is an excersize in creating a small-scale, Arduino-powered animatronic. For this swinging monkey,
        I used a cereal box, three plastic knives, leaves from a tree and bush, a fridge-magnet monkey and an
        Arduino Uno with a servo motor. The only issue with the final product was that the monkey's magnetic
        hands tended to stick together rather than staying apart in a freeform, "swinging in the jungle" kidn
        of way.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/11/12/monkey-monkey/">
            on the class website
          </a>
          .
        </em>
      </p>
      <ImageCard image="fritzing.jpg">
        <h3>Wiring Diagram</h3>
      </ImageCard>
      <CodeCard code={code_snippet} title="Monkey, Monkey" subtitle="Written for Arduino" />
      <FullImage image="monkey.jpg" spaced />
    </>
  );
}
