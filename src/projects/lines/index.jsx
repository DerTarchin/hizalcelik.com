import { CodeCard, FullImage, ImageCard } from '@/components';
import code_one_line from './one_line.txt?raw';
import code_ten_lines from './ten_lines.txt?raw';
import code_thousand_lines from './thousand_lines.txt?raw';

export default function Content() {
  return (
    <>
      <FullImage image="wallpaper.jpg" />
      <p>
        For this assignment, I was tasked with creating an interactive software that displayed <a href="#one">one line</a> that interacted with the cursor (user), then <a href="#ten">ten lines</a>,
        then <a href="#thousand">a thousand lines</a>.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation on our class website for the <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/10/01/one-line-game-keep-it-up/">
            one line
          </a>
          , <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/10/01/ten-lines-evade-the-lines/">
            ten line
          </a>
          , and <a
            target="_blank"
            href="https://ems.andrew.cmu.edu/2014_60210a/hc/10/01/one-thousand-lines-perlin-mess/"
          >
            thousand line
          </a> projects.
        </em>
      </p>
      <ImageCard image="one.gif" id="one">
        <h3>One Line</h3>
        <p>
          My interpretation of this assignment was to create a keep-it-up game, where each end of a line is
          falling downwards and the user must tap the bottom of each end to bounce it back up. The longer you
          keep the line from touching the bottom of the window, the more points you get.
        </p>
      </ImageCard>
      <ImageCard image="ten.gif" right id="ten">
        <h3>Ten Lines</h3>
        <p>
          This interpretation of ten interactive lines is not responding to the cursor but instead the arrow
          keys. I designed a game to evade randomly falling lines with the red line at the bottom, which has
          left and right movements controlled by the user. There is only ever 10 lines on the screen at one
          time.
        </p>
      </ImageCard>
      <ImageCard image="thousand.gif" id="thousand">
        <h3>Thousand Lines</h3>
        <p>
          I didn't have enough time to make this piece interactive, however it does use perlin noise to
          randomly generate movement, size, shape and orientation for each line.
        </p>
      </ImageCard>
      <CodeCard
        code={code_one_line}
        title="One Line"
        subtitle="Written in Processing 2"
        source={
          <>
            One_Line.pde (
            <a target="_blank" href="/assets/media/indie/lines/One_Line.pde">
              source
            </a>
            )
          </>
        }
      />
      <CodeCard
        code={code_ten_lines}
        title="Ten Lines"
        subtitle="Written in Processing 2"
        source={
          <>
            Ten_Lines.pde (
            <a target="_blank" href="/assets/media/indie/lines/Ten_Lines.pde">
              source
            </a>
            )
          </>
        }
      />
      <CodeCard
        code={code_thousand_lines}
        title="Thousand Lines"
        subtitle="Written in Processing 2"
        source={
          <>
            Thousand_Lines.pde (
            <a target="_blank" href="/assets/media/indie/lines/Thousand_lines.pde">
              source
            </a>
            )
          </>
        }
      />
    </>
  );
}
