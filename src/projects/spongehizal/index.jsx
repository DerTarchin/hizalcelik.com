import { CodeCard, Video } from '@/components';
import code_spongehizal from './spongehizal.txt?raw';

export default function Content() {
  return (
    <>
      <Video name="demo" ratio="1260/788" title="SpongeHizal SquareFace" autoplay silent />
      <p>
        This is a basic mapping of a face using FaceOSC library to track facial features and use them to move
        and control the iconic cartoon character Spongebob! The mappings are fairly straightforward, except
        that raising your eyebrows will extend Spongebob's eye lashes instead. The hardest part of this
        project was creating and controlling the bezier curves used to create much of his features (smile, eye
        lashes), as these shapes have multiple variable datapoints to create the final curves.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/10/06/spongehizal-squareface/">
            on the class website
          </a>
          .
        </em>
      </p>
      <CodeCard
        code={code_spongehizal}
        title="SpongeHizal SquareFace"
        subtitle="Written in Processing 2"
        source={
          <>
            spongehizal.pde (
            <a target="_blank" href="/assets/media/indie/spongehizal/spongehizal.pde">
              source
            </a>
            )
          </>
        }
      />
    </>
  );
}
