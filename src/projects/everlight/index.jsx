import { CodeCard, FullImage } from '@/components';
import code_snippet from './snippet.txt?raw';

export default function Content() {
  return (
    <>
      <FullImage image="everlight.jpg" spaced />
      <p>
        This is an excersize in creating a small-scale, Arduino-powered animatronic. For this swinging monkey,
        I used a cereal box, three plastic knives, leaves from a tree and bush, a fridge-magnet monkey and an
        Arduino Uno with a servo motor. The only issue with the final product was that the monkey's magnetic
        hands tended to stick together rather than staying apart in a freeform, "swinging in the jungle" kidn
        of way.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/09/24/everlight/">
            on the class website
          </a>
          .
        </em>
      </p>
      <CodeCard code={code_snippet} title="Everlight" subtitle="Written with Processing 2" />
    </>
  );
}
