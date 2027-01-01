import { FullImage, GalleryCard, ImageCard, ImageLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="music-video" ratio="1920/960" title="DE LIRIUMS ORDER - SINGULARITY (Official Video 2019)" />
      <p className="sub ta-right">
        <em>
          A lyric-video version is available <a target="_blank" href="https://www.youtube.com/watch?v=fiM0BdxpOLw">
            here
          </a>
          .
        </em>
      </p>
      <p>
        <a target="_blank" href="https://deliriumsorder.bandcamp.com/">
          De Lirium's Order
        </a>
        , a Finnish technical death metal band, contacted me earlier this year with the opportunity to create
        the music video for their 2019 album <i>
          <a href="https://deliriumsorder.bandcamp.com/album/singularity" target="_blank">
            Singularity
          </a>
        </i>
        's lead single. This music video was entirely modelled, textured, lit and rendered within the 3D
        fractal-generation software called <a target="_blank" href="http://mandelbulb.com/">
          Mandelbulb 3D
        </a>
        . The final product also includes visualizations created with After Effects, such as light flares,
        energy balls, the monolith ending, etc.
      </p>
      <ImageCard image="bts.jpg" right>
        <h3>No 3D modeling- Just Math</h3>
        <p>
          The beauty of fractals is they are made entirely from equations and variables. This is partly why I
          was able to create a project of this magnitude and detail (over 50 scenes) in just under 3 months,
          despite also having a full-time job. Fractals are created with math, and all of the variations and
          animations are done by starting with a base set of equations and messing with the variables until
          something cool shows up!
        </p>
        <p>
          Then I "fly around" with the digital camera, spinning around and zooming in on structures or worlds
          to get the right cinematic view.
        </p>
      </ImageCard>
      <ImageCard image="fractal1.jpg">
        <h3>From Equations to Artworks</h3>
        <p>
          Fractals have this incredible ability to be completely ambiguous in their size and recognizability.
          With the same equation, just by adjusting the camera, colors, lighting and depth of field, you can
          make the same fractal "object" seem like a <ImageLink image="comparison">microscopic circuit board or an entire city</ImageLink>.
        </p>
        <p>
          Most of the fun comes from this imaginative, explorative approach to exploring the worlds of
          fractals, constantly re-interpretting what I'm looking at for what it could be. Sometimes even
          turning the camera upside down triggers a totally different response from the brain.
        </p>
        <p className="sub muted">
          <em>On the left, a default equation with default coloring and render settings.</em>
        </p>
      </ImageCard>
      <FullImage image="comparison.jpg" spaced />
      <p className="sub ta-right">
        <em>
          On the left, the default color, lighting and camera angle when the software is first loaded up and
          an equation is selected. In the middle, lighting and camera is meant to look like a small circuit
          board. On the right, it is meant to look like a large abandoned city.
        </em>
      </p>
      <GalleryCard images={['iter1.jpg', 'iter2.jpg', 'iter3.jpg']}>
        <h3>Singularity Cover Artwork</h3>
        <p>
          A few iterations for the <i>Singularity</i> song artwork, including the <ImageLink image="iter3">final version</ImageLink>.
        </p>
      </GalleryCard>
      <GalleryCard
        images={[
          '3_billion_years_timelapse.jpg',
          'ai.jpg',
          'alone1.jpg',
          'alone2.jpg',
          'alone3.jpg',
          'brother1.jpg',
          'brother2.jpg',
          'buildings1.jpg',
          'buildings2.jpg',
          'buildings3.jpg',
          'buildings4.jpg',
          'cave.jpg',
          'cell1.jpg',
          'cell2.jpg',
          'cell3.jpg',
          'cell4.jpg',
          'cell5.jpg',
          'cell6.jpg',
          'circuit1.jpg',
          'circuit2.jpg',
          'circuit3.jpg',
          'city.jpg',
          'convergance.jpg',
          'eye.jpg',
          'flyby.jpg',
          'forest.jpg',
          'glowing_city.jpg',
          'martian_landscape.jpg',
          'small.jpg',
          'strings.jpg',
          'temple.jpg',
          'wave.jpg',
          'world.jpg',
          'zoom1.jpg',
          'zoom2.jpg',
          'zoom3.jpg',
        ]}
        textFirst
      >
        <h3>Scenes</h3>
      </GalleryCard>
      <p className="sub" style={{ marginTop: '100px' }}>
        I'd also like to credit the DeviantArt users who provided parameters that became the starting point
        for many of the scenes in the final product: <a href="https://www.deviantart.com/dorianoart" target="_blank">
          DorianoArt
        </a>
        , <a href="https://www.deviantart.com/swoopswatkill" target="_blank">
          Swoopswatkill
        </a>
        , <a href="https://www.deviantart.com/les-monts" target="_blank">
          Les-Monts
        </a>
        , <a href="https://www.deviantart.com/bezo97" target="_blank">
          bezo97
        </a>
        , <a href="https://www.deviantart.com/viperv6" target="_blank">
          viperv6
        </a>
        , <a href="https://web.archive.org/web/20160502181024/http://hairbrainedscenes.deviantart.com/" target="_blank">
          HairBrainedScenes
        </a>
        , <a href="https://www.deviantart.com/undead-academy" target="_blank">
          Undead-Academy
        </a>
        , <a href="https://www.deviantart.com/sabine62" target="_blank">
          Sabine62
        </a>
        , <a href="https://www.deviantart.com/topas2012" target="_blank">
          Topas2012
        </a>
        , <a href="https://www.deviantart.com/eclecticeric" target="_blank">
          eclecticeric
        </a>
        , <a href="https://www.deviantart.com/len1" target="_blank">
          Len1
        </a>
        , <a href="https://www.deviantart.com/matze2001" target="_blank">
          matze2001
        </a>
        , <a href="https://www.deviantart.com/lukasfractalizator" target="_blank">
          LukasFractalizator
        </a>
        , <a href="https://www.deviantart.com/timemit" target="_blank">
          timemit
        </a>
        , <a href="https://www.deviantart.com/hypex2772" target="_blank">
          hypex2772
        </a>
        , <a href="https://www.deviantart.com/batjorge" target="_blank">
          batjorge
        </a>
        , and <a href="https://www.deviantart.com/grahamsym" target="_blank">
          GrahamSym
        </a>
      </p>
    </>
  );
}
