import { CodeCard, ImageCard } from '@/components';
import code_cute from './cute.txt?raw';

export default function Content() {
  return (
    <>
      <ImageCard image="cute.gif">
        <p>
          A basic, interacrtive character that changes color when you click, cheers and waves at your mouse,
          and gets tickled if the mouse is too close.
        </p>
        <p className="sub muted">
          <em>
            You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/09/22/something-cute-i-hope/">
              on the class website
            </a>
            .
          </em>
        </p>
      </ImageCard>
      <CodeCard
        code={code_cute}
        title="Something Cute"
        subtitle="Written with Processing 2"
        source={
          <>
            cute.pde (
            <a target="_blank" href="/assets/media/indie/cute/cute.pde">
              source
            </a>
            )
          </>
        }
      />
    </>
  );
}
