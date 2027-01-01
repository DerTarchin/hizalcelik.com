import { CodeCard, Video } from '@/components';
import code_chaos_vs_order from './chaos_vs_order.txt?raw';

export default function Content() {
  return (
    <>
      <p style={{ fontSize: '1.15em' }}>
        <em>Not music to my ears.</em>
      </p>
      <p className="not-spaced">
        A basic, interacrtive software that starts with a pleasant, solid tone, and gets more and more warbled
        and disorderly as the user moves the mouse to the right side of the screen.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/09/22/jingle-balls/">
            on the class website
          </a>
          .
        </em>
      </p>
      <Video name="demo" ratio="1152/720" title="Jingle Balls" spaced />
      <CodeCard
        code={code_chaos_vs_order}
        title="Jingle Balls"
        subtitle="Written with Processing 2"
        source={
          <>
            chaos_vs_order.pde (
            <a target="_blank" href="/assets/media/indie/jingleballs/chaos_vs_order.pde">
              source
            </a>
            )
          </>
        }
      />
    </>
  );
}
