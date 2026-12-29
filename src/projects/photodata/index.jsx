import { CodeCard, Embed, ImageCard } from '@/components';
import code_ambience from './ambience.txt?raw';

export default function Content() {
  return (
    <>
      <p>
        This is a collaborative project between myself and <a target="_blank" href="https://soonhokwon.com/">
          Soonho Kwon
        </a>
        , a photographer and design major from Carnegie Mellon University. The theme of the assignment was
        portraits. Due to the experimental nature of the course, and the photography interests we both have,
        we designed my interpretation of the assignment to be a data visualization, a "portrait of a
        photographer," using our photograph metadata. <br />
        <br /> All of the following data portraits were created by first converting our photography to JPGs
        (Soonho had over 90k RAW images which took over a week to convert). We then ran a custom software I
        wrote which analyzed each image's metadata for a multitude of datapoints, such as aperture, focal
        length, ISO rating, etc.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="http://golancourses.net/excap17/hizlik/02/14/hizlik-portraits-temp/">
            on the class website
          </a>
          , and Soonho's interpretation of this portrait assignment <a target="_blank" href="/childhoodrevisited">
            here
          </a>
          .
        </em>
      </p>
      <ImageCard image="focal.jpg">
        <h3>Focal Length</h3>
        <p>
          This chart shows that I tended to use my 50mm prime and zoom lenses the most. I often used the 50mm
          for weddings, and did 4 years of sports photography with a telescopic lens. Soonho's favorite lens
          is in the 35mm range. <br />
          <br /> The only outlier in this data would be a point-and-shoot that I used to use, which measured
          in a 9mm but looked more like a standard 18mm photo.
        </p>
      </ImageCard>
      <Embed src="/photodata/focal/" lazy spaced />
      <ImageCard image="aperture.jpg" right>
        <h3>Aperture</h3>
        <p>
          Aperture is, among other uses, great for controlling how out of focus the foreground and background
          are compared to the subject. The smaller the aperture, the thinner the plane of focus is. Click <a
            href="https://www.nikonusa.com/en/learn-and-explore/a/tips-and-techniques/understanding-maximum-aperture.html"
            target="_blank"
          >
            here
          </a> to learn more about aperture. <br />
          <br /> I started a majority my photography with beginner's set of lenses, which has a lower quality,
          higher aperture. Later on I had portrait lenses at 1.8mm and such. However at the time of this data,
          Soonho had much nicer, lower-aperture lenses in his arsenal.
        </p>
      </ImageCard>
      <Embed src="/photodata/aperture/" lazy spaced />
      <ImageCard image="ambience-h.jpg">
        <h3>Ambience (Hızal)</h3>
        <p>
          This chart shows that I tended to use my 50mm prime and zoom lenses the most. I often used the 50mm
          for weddings, and did 4 years of sports photography with a telescopic lens. Soonho's favorite lens
          is in the 35mm range. <br />
          <br /> The only outlier in this data would be a point-and-shoot that I used to use, which measured
          in a 9mm but looked more like a standard 18mm photo.
        </p>
      </ImageCard>
      <Embed src="/photodata/ambience-hizal/" lazy spaced />
      <ImageCard image="ambience-s.jpg" right>
        <h3>Ambience (Soonho)</h3>
        <p>
          This chart shows that I tended to use my 50mm prime and zoom lenses the most. I often used the 50mm
          for weddings, and did 4 years of sports photography with a telescopic lens. Soonho's favorite lens
          is in the 35mm range. <br />
          <br /> The only outlier in this data would be a point-and-shoot that I used to use, which measured
          in a 9mm but looked more like a standard 18mm photo.
        </p>
      </ImageCard>
      <Embed src="/photodata/ambience-soonho/" lazy spaced />
      <CodeCard
        code={code_ambience}
        title="Analysis"
        subtitle="Python script to analyze ambience. Aperture and focal length analysis was a modified version of this file."
        source={
          <>
            ambience.py (
            <a target="_blank" href="/assets/media/indie/photodata/ambience.py">
              source
            </a>
            ), aperture.py (
            <a target="_blank" href="/assets/media/indie/photodata/aperture.py">
              source
            </a>
            ), focal.py (
            <a target="_blank" href="/assets/media/indie/photodata/focal.py">
              source
            </a>
            )
          </>
        }
      />
    </>
  );
}
