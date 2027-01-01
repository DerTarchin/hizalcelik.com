import { FullImage, GalleryCard, SourceLink, TextCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <div>
        <div className="responsive-embed local auto">
          <video
            className="b-lazy"
            data-src="/assets/media/indie/spec/spec.mp4"
            poster="/assets/media/indie/spec/thumb/spec.jpg"
            playsInline
            autoPlay
            loop
            muted
          />
        </div>
        <div className="responsive-embed local non-auto">
          <video
            className="b-lazy"
            data-src="/assets/media/indie/spec/spec.mp4"
            poster="/assets/media/indie/spec/thumb/spec.jpg"
            loop
            muted
            webkit-playsinline=""
            playsInline
            controls
          />
        </div>
        <FullImage image="spec.jpg" className="b-lazy" />
      </div>
      <p>
        This is a real-time audio frequency spectrum analyzer. I also programmed a simple beat-detector for
        this view. I programmed this project in Processing a few years after I used After Effects to render
        some circular graphic equalizers. I had been so amazed by the visualizations that I said to myself, "I
        need to have this in real-time, I can't wait an hour for every 3 minute song to render!"
      </p>
      <p className="sub muted">
        <em>
          You can download the Mac app <a target="_blank" href="https://drive.google.com/open?id=1YjR4AnfTSTLMdkK6vkvdXdd8wJjfQp9v">
            here
          </a>
        </em> to try for yourself.
      </p>
      <TextCard>
        <h3>Modular Design</h3>
        <p>
          I programmed this specifically to be able to incorporate multipe different types of views, not just
          a circular equalizer. Therefore I created a main class to handle all audio analysis functions, and
          multiple view classes that extend the analysis with thier own custom graphics.
        </p>
        <p>
          Each view is also modifiable, e.g. the circular can any number of times (default is twice), turn
          on/off the beat pulse effect, flip inside/out, change min-height of each bar, colors, etc.
        </p>
      </TextCard>
      <Video name="analyzer" ratio="1920/1080" title="Real-time Audio Frequency Spectrum Analyzer (Circular Graphic Equalizer)" spaced />
      <GalleryCard images={['test1.mp4', 'test2.mp4', 'test3.mp4', 'test4.mp4']}>
        <h3>Development Tests</h3>
      </GalleryCard>
      <SourceLink href="https://github.com/DerTarchin/Spectrum-Analyzer" title="View the source code" />
      <p>
        The following were the original graphic equalizers I rendered Unfortunately the Processing language is
        somehow limited in CPU usage and doesn't take advantage of much GPU power either, so I was unable to
        create the background pulse effects and particle effects in the real-time version.
      </p>
      <Video name="paradise" ratio="1920/1080" title="Coldplay - Paradise" spaced />
      <p className="sub muted ta-right">
        <em>Paradise</em> by Coldplay
      </p>
      <Video name="skyfall" ratio="1920/1080" title="Circular Graphic Equalizer After Effects Adele Skyfall" spaced />
      <p className="sub muted ta-right">
        <em>Skyfall</em> by Adele
      </p>
    </>
  );
}
