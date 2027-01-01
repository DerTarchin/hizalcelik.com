import {
  Caption,
  CodeCard,
  FullImage,
  GalleryCard,
  ImageCard,
  ImageLink,
  Note,
  SourceLink,
  Video,
} from '@/components';
import code_plot from './plot.txt?raw';

export default function Content() {
  return (
    <>
      <Video name="documentation" ratio="1920/1080" title="Plot Documentation" silent />
      <p>
        In this assignment I created beautiful, intricate symmetric artworks using a robotic 2D drawing tool
        called a line plotter. The artworks were actually created using a previous assignment's code, and the
        result turned out to be a great tool for visualizing mathematical equations and the effect of
        variables, as well as what coding loops like "while" and "for" loops can do, visually!
      </p>
      <Note muted>
        <em>
          You can view the original project documentation on our class website for the <a target="_blank" href="https://ems.andrew.cmu.edu/2016-60212/hizlik/09/22/hizlik-animatedloop/">
            looping gif assignment
          </a> and the <a target="_blank" href="https://ems.andrew.cmu.edu/2016-60212/hizlik/09/30/hizlik-plot/">
            line plotter assignment
          </a>
          .
        </em>
      </Note>
      <GalleryCard images={['green.mp4', 'bw.mp4', 'sketches.jpg']}>
        <h3>Cycloid Circles</h3>
        <p>
          The code for my plot designs are actually based on this earlier assignment, one that focused on
          creating an infinite looping pattern in the form of a GIF file. After some experimentation, I
          developed a code that animates these layered circles in a cycloid pattern.
        </p>
        <Note>
          You can view the source code on <a target="_blank" href="https://github.com/DerTarchin/cmuems-60212/tree/master/hizlik-Loop">
            GitHub
          </a>
          .
        </Note>
      </GalleryCard>
      <ImageCard image="draw.mp4">
        <p>
          The designs actually use a modified version of the code to create the <ImageLink image="green">cycloid circles</ImageLink>.
        </p>
        <p>
          Instead of drawing the circles themselves, I tried plotting their center points throughout their
          paths of movement (within a circle, within a circle, etc). This worked out beautifully, creating an
          intricate, delicate looking pattern.
        </p>
      </ImageCard>
      <ImageCard image="zoom.mp4" right>
        <p>
          In order to use a line plotter, the designs needed to be exported as a generic vector file format,
          which in this case was a PDF file. Dots, lines and fills are all accepted shape formats. The layers
          dictate the order in which it will be drawn.
        </p>
      </ImageCard>
      <ImageCard image="plotter.jpg">
        <p>
          A line plotter is just a machine holding any drawing device and moves on a 2D plain using X and Y
          axis coordinates.
        </p>
        <p>
          In my case, I wanted to use a thick silver gel pen on black paper, to really have my designs pop in
          a way they can't on a screen. Drawing a single design took up to 6 hours sometimes.
        </p>
      </ImageCard>
      <FullImage images={['final1.JPG', 'final2.JPG']} spaced double />
      <Caption>
        <em>-1.5+i</em> and <em>-0.5+(ix1.5)</em>, two final prints
      </Caption>
      <GalleryCard
        images={[
          '-0.3xi.jpg',
          '-0.5+(ix1.5).jpg',
          '-0.5+i.jpg',
          '-0.5xi.jpg',
          '-1.5+i.jpg',
          '-1.5xi.jpg',
          '-2+i.jpg',
          '-2xi.jpg',
          '0.5-(ix1.5).jpg',
          '0.5xi.jpg',
          '1.5+i.jpg',
          '1.5xi.jpg',
          '1+i.jpg',
          '2+i.jpg',
          '2xi.jpg',
          'div1.5_-0.5+i.jpg',
          'div1.5_-ixi+i.jpg',
          'div1.5_1.5xi.jpg',
          'div1.5_ixi+i.jpg',
          'div3_-0.5xi.jpg',
          'div3_0.1xi.jpg',
          'div3_0.2xi.jpg',
        ]}
        textFirst
      >
        <h3>Variations</h3>
        <p>
          By changing the equation affecting the primary variable <em>i</em>, I can create several variations.
          Some turned out <ImageLink image="-0.5xi">simple but beautiful</ImageLink>, others would run for
          mintues before they completed a loop, churning out <ImageLink image="-0.3xi">complex, intricate designs</ImageLink>.
        </p>
        <p>
          This proved to be an educational, effective way to visualize math (such as the effect of variables)
          and coding (the power of loops and such).
        </p>
      </GalleryCard>
      <CodeCard
        code={code_plot}
        title="Processing"
        subtitle="Creates vector-based intricate designs for a line plotter"
        source={
          <>
            plot.pde (
            <a
              target="_blank"
              href="https://github.com/DerTarchin/cmuems-60212/blob/master/hizlik-LinePlotter/idea1/plot.pde"
            >
              source
            </a>
            )
          </>
        }
      />
      <SourceLink
        href="https://github.com/DerTarchin/cmuems-60212/tree/master/hizlik-Loop"
        title="View the basic loop source code"
      />
      <SourceLink
        href="https://github.com/DerTarchin/cmuems-60212/tree/master/hizlik-LinePlotter/idea1"
        title="View the plotter source code"
        right
      />
    </>
  );
}
