import { CodeCard, GalleryCard, ImageCard, SourceLink, Video } from '@/components';
import code_imbfull from './imbfull.txt?raw';
import code_counter from './counter.txt?raw';
import code_city_generator from './city_generator.txt?raw';
import code_watercolor_justinlivi from './watercolor_justinlivi.txt?raw';
import code_masker from './masker.txt?raw';
import code_bookgenerator from './bookgenerator.txt?raw';

export default function Content() {
  return (
    <>
      <p>
        <em>Year One</em> is a generative data-vis book of texting and cityscapes. Each city represents the
        daily volume of text messages that my girlfriend and I sent each other during our first year of
        dating. There are 366 total cities (I included both our first day, and first anniversary), and each
        building represents an hour in the day (24 total buildings, at most), in the manner of a bar chart.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2016-60212/hizlik/10/28/hizlik-book/">
            on the class website
          </a>
          . This was part of a class-wide generative book assignment.
        </em>
      </p>
      <Video name="documentation" ratio="1920/1080" title="Year One Documentation" spaced />
      <ImageCard image="365.mp4">
        <h3>Beautiful generative watercolor cities</h3>
        <p>
          Each day's cityscape is rendered with a unique generative watercolor/painted effect, which is from a
          modified code by Justin Livi. All generative media was created with <a target="_blank" href="https://processing.org/">
            Processing
          </a>
          .
        </p>
      </ImageCard>
      <p>
        As described in the process video (below), I wanted to create a project based on the texts that my
        girlfriend sent to each other during our first year of dating, which was long-distance for most of the
        time. The other thing I wanted to do was create generative cityscapes (I have a fascination with
        cities). After being unable to pick between the two concepts, I put them together. Essentially, the
        total significance of all the texts per hour (so not the amount of texts, but the total content
        length) dictates the height of a building, while the number of images sent are represented by the
        various attachments to the buildings (antennas, water towers, balconies, “blocks/vents” on the roof,
        etc. I used multiple languages to create this project, detailed below. One of the significant issues
        for this was creating the painterly effect, which in the end I think turned out exactly as I had hoped
        it would. I took inspiration from artist <a href="https://michael-tompsett.pixels.com/" target="_blank">
          Michael Tompsett
        </a> for the artistic style of my generated imagery.
      </p>
      <GalleryCard images={['planning1.jpg', 'planning2.jpg', 'planning3.jpg']}>
        <h3>Variations</h3>
        <p>
          The most time-consuming process was the creation of the variety of buildings and building
          parameters. Each building consists of differently modified versions of vertex-based shapes. I
          believe I succeeded in everything I intended to do, which surprises me because normally I either run
          out of time or am unable to achieve my vision. This was one of the more multi-step and complicated
          projects I’ve undertaken, so I was surprised I was able to not only achieve the exact image I had in
          my head, but also within record time (I started Wednesday night, finished by Saturday afternoon).
        </p>
        <p>
          I love how the buildings look, am pleased with their variety (although it could always use more) and
          love the way the watercolor effect looks. If I had to change anything, I would change the %
          possibility for some types of more unique buildings (to a lower chance), and also add more brush
          types and more “floors” the buildings rest on, for more variety. (You can see some repetition if you
          pay attention).
        </p>
      </GalleryCard>
      <GalleryCard
        images={[
          'book1.JPG',
          'book2.JPG',
          'book3.JPG',
          'class1.JPG',
          'class2.JPG',
          'class3.JPG',
          'cover_front.jpg',
          'cover_back.jpg',
          'page.jpg',
        ]}
      >
        <h3>Final Book</h3>
        <p>
          The final pdf is generated programatically, then printed using the service <a href="https://www.lulu.com/" target="_blank">
            Lulu
          </a>
          . The numbers at the bottom of each page represent the total number of text messages, and total
          volume of characters that we exchanged. Professor Golan Levin expressed surprise that we sent each
          other (in some cases) hundreds of text messages per day. It’s true.
        </p>
        <p>The final book is 734 pages long and cost $150 to print.</p>
      </GalleryCard>
      <Video
        name="flipping-through"
        ratio="1920/1080"
        title="Golan Levin flipping through the book"
        autoplay
        spaced
      />
      <p className="sub ta-right">
        <em>
          Professor Golan Levin flipping through the abridged version of the final printed book. Video by{' '}
          <a target="_blank" href="https://www.youtube.com/watch?v=FzkNvNNf7OU">Golan Levin</a>.
        </em>
      </p>
      <SourceLink
        href="/assets/media/indie/yearone/yearone.pdf"
        title="View a sample of the final book."
        icon="doc"
        right
        tall
      />
      <SourceLink
        href="https://github.com/DerTarchin/cmuems-60212/tree/master/hizlik-book"
        title="View the source code"
      />
      <p>
        This project was created using iMessage history accessed with bash scripting, analysis using Python,
        generative artworks using <a target="_blank" href="https://processing.org/">
          Processing
        </a>
        , and pdf-generation using <a target="_blank" href="http://basiljs.ch/about/">
          basil.js
        </a>
        . The following are a few key files, and all files can be found on <a target="_blank" href="https://github.com/DerTarchin/cmuems-60212/tree/master/hizlik-book">
          GitHub
        </a>
      </p>
      <CodeCard
        code={code_imbfull}
        title="Shell/Bash Script"
        subtitle="Export text messages from Apple Messages SQLite database"
        source={
          <>
            imbfull.sh (
            <a
              target="_blank"
              href="https://github.com/DerTarchin/cmuems-60212/blob/master/hizlik-book/txtcounter/imbfull.sh"
            >
              source
            </a>
            )
          </>
        }
      />
      <CodeCard
        code={code_counter}
        title="Python"
        subtitle="Analyze texts for number, total characters, and amount of attachments sent (per hour)"
        source={
          <>
            counter.py (
            <a
              target="_blank"
              href="https://github.com/DerTarchin/cmuems-60212/blob/master/hizlik-book/txtcounter/counter.py"
            >
              source
            </a>
            )
          </>
        }
      />
      <CodeCard
        code={code_city_generator}
        title="Processing"
        subtitle="Generate cityscape masks using brush strokes and random buildings based on text analysis"
        source={
          <>
            city_generator.pde (
            <a
              target="_blank"
              href="https://github.com/DerTarchin/cmuems-60212/blob/master/hizlik-book/city_generator/city_generator.pde"
            >
              source
            </a>
            )
          </>
        }
      />
      <CodeCard
        code={code_watercolor_justinlivi}
        title="Processing"
        subtitle="Modified version of Justin Livi’s code for generating watercolor paintings"
        source={
          <>
            Watercolor_JustinLivi.pde (
            <a
              target="_blank"
              href="https://github.com/DerTarchin/cmuems-60212/blob/master/hizlik-book/Watercolor_JustinLivi/Watercolor_JustinLivi.pde"
            >
              source
            </a>
            )
          </>
        }
      />
      <CodeCard
        code={code_masker}
        title="Processing"
        subtitle="Combining city masks and paintings to create final images"
        source={
          <>
            masker.pde (
            <a
              target="_blank"
              href="https://github.com/DerTarchin/cmuems-60212/blob/master/hizlik-book/masker/masker.pde"
            >
              source
            </a>
            )
          </>
        }
      />
      <CodeCard
        code={code_bookgenerator}
        title="Javascript / basil.js"
        subtitle="Create final Indesign/PDF file"
        source={
          <>
            bookGenerator.jsx (
            <a
              target="_blank"
              href="https://github.com/DerTarchin/cmuems-60212/blob/master/hizlik-book/basiljs/bookGenerator.jsx"
            >
              source
            </a>
            )
          </>
        }
      />
    </>
  );
}
