import { GalleryCard, ImageCard, ImageLink, Sketchfab, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This experimental method of capture provides a novel and ironic twist on a basic premise; using an RC
        car, a laser line, and custom software, I made a machine to create 3D scans of the undersides of
        regular-sized cars.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/excap17/hizlik/05/10/hizlik-final/">
            on the class website
          </a>
          . This was part of a class-wide experimental capture capstone project, and was part of a <a href="#exhibition">class exhibition</a>. This project is also <a
            href="https://github.com/golanlevin/ExperimentalCapture/blob/master/docs/student-work.md"
            target="_blank"
          >
            featured in his current lectures
          </a>
          .
        </em>
      </p>
      <Video name="documentation" ratio="1920/1080" title="Little Car Scanning Big Cars" autoplay spaced />
      {/* main header */}
      <GalleryCard images={['car1.jpeg', 'car2.jpeg', 'line.jpg']}>
        This little RC car is equipped with a line laser diode and a GoPro Hero 3. The Arduino was merely used
        as a quick, last minute method to power the diode. The laser can be used to map the 3D formations that
        are the undercarriage of a car, <ImageLink image="line">such as this</ImageLink>. The 6" height of the
        car allowed it to fit under most vehicle types, including sedans.
      </GalleryCard>
      {/* day */}
      <ImageCard image="day.mp4">
        When driven underneath vehicles at a constant rate of speed (capturing footage at 60fps), I am able to
        scan the 3D formations of the underside of a vehicle by observing the distortions of the straight line
        of the laser. The wide angle lens at such a close proximity to the "surface" only allows for about 1ft
        of horizontal resolution per frame.
      </ImageCard>
      {/* night */}
      <ImageCard image="night.mp4" right>
        <h3>1. Scan</h3>
        <p>
          After some experimentation, I realized scanning at night provided a much better video of the laser
          compared to filming during the day. The laser was much brighter with less noise surrounding it,
          which helped reduce errors during the next steps.
        </p>
      </ImageCard>
      {/* algo */}
      <ImageCard image="algo.mp4">
        <h3>2. Extract</h3>
        <p>
          After experimenting with Photoshop and After Effects color-matching filters, I decided to write my
          own Processing script to extract the laser’s shape from the footage. By extracting the line's shape
          I can use it for 3D point data.
        </p>
        <p>
          My script essentially tries to find the brightest and reddest color per column of pixels in the
          video. I also use averaging and other threshold values to “clean” unwanted irregularities and nosie
          from the data.
        </p>
      </ImageCard>
      {/* pointcloud */}
      <ImageCard image="pointcloud.mp4" right>
        <h3>3. Point Cloud</h3>
        <p>
          Imagine each frame of the footage is a card. Now try stacking all of the cards on top of each other.
          When you use the extracted line data of each frame, you can get a general 3D point cloud model from
          this method using points for every pixel.
        </p>
        <p>
          This data was then exported as a <code>.ply</code> file and uploaded to <a target="_blank" href="https://sketchfab.com/">
            Sketchfab
          </a>
          .
        </p>
      </ImageCard>
      {/* poly */}
      <ImageCard image="poly.mp4">
        <h3>4. Polygon Mesh</h3>
        <p>
          By connecting the point cloud data with polygons, one can create a seamless 3D mesh of the surface.
          By using thresholds, noise reduction and other methods to reduce irregularities, you can prevent
          large spikes in the 3D mesh that is caused by rogue or missing pixel data.
        </p>
        <p>
          Missing pixels would otherwise create holes in the mesh, and rogue points are values that are too
          different from the previous and next frames.
        </p>
      </ImageCard>
      {/* car gifs */}
      <GalleryCard images={['subaru1.mp4', 'subaru2.mp4', 'volvo1.mp4', 'volvo2.jpeg', 'volvo3.jpeg']}>
        Images of the 3D models uploaded to Sketchfab. The vehicles scanned are <a href="https://sketchfab.com/3d-models/subaru-886a8aa4883e4457a2a73cade32dc629" target="_blank">
          Subaru Outback
        </a> (red) and <a href="https://sketchfab.com/3d-models/volvo-xc60-1bdff1b7b3fb47f29d4aa8fccc670624" target="_blank">
          Volvo XC60
        </a> (blue).
      </GalleryCard>
      <Sketchfab id="886a8aa4883e4457a2a73cade32dc629" />
      <Sketchfab id="1bdff1b7b3fb47f29d4aa8fccc670624" />
      {/* 3d print */}
      <div className="spaced">
        <h3>3D Printing</h3>
        <p style={{ marginTop: '10px' }}>
          As a final step in this process, I was recommended to try 3D printing one of the scans, which I
          think turned out amazing in the end! There were a few steps to this process. The first was to fill
          in the gaps created from missing point data in the point cloud. I approached this in two different
          ways-first I used an average of the edges to cut off outliers. Then I extended the points closest to
          the edge horizontally until they reached the edge. And lastly, any missing points inside the mesh
          would be filled in using linear interpolation between the two nearest points on either side. This
          helped create a watertight top-side mesh. Then with the help of student <a href="https://ems.andrew.cmu.edu/excap17/author/gloeilamp/" target="_blank">
            gloeilamp
          </a>
          , the watertight 3D model was created in Rhino 3D and readied for printing using the MakerBot.
        </p>
      </div>
      <GalleryCard images={['3d1.jpg', '3d2.jpg', '3d3.mp4', '3d4.jpeg', '3d5.jpeg']}>
        The process and results of the 3D printed scans.
      </GalleryCard>
      {/* exhibition */}
      <GalleryCard
        images={[
          'exhibition1.jpg',
          'exhibition2.jpg',
          'exhibition3.jpg',
          'exhibition4.jpg',
          'exhibition5.jpg',
          'exhibition6.jpg',
          'exhibition7.jpg',
          'exhibition8.jpg',
          'exhibition9.jpg',
          'exhibition10.jpg',
          'exhibition11.jpg',
          'exhibition12.jpg',
        ]}
        textFirst
        id="exhibition"
      >
        <h3>Showcase Exhibition</h3>
        <p>
          The <a href="http://studioforcreativeinquiry.org/" target="_blank">
            Frank-Ratchye STUDIO for Creative Inquiry
          </a> semester-end public exhibition to showcase the creations of all students part of the Experimental
          Capture program.
        </p>
      </GalleryCard>
      {/* issues */}
      <GalleryCard images={['issues1.jpg', 'issues2.mp4', 'issues3.mp4']} textFirst id="exhibition">
        <h3>Issues</h3>
        <p>
          I had a few hiccups along the development of this app. The first was, embarrassingly&nbsp;enough,
          mixing the&nbsp;width and length values in the 3D viewer, resulting <ImageLink image="issues1">in this</ImageLink>.The other issue was that some newer vehicles had
          particularly clean and reflective undercarriages, such as <ImageLink image="issues2">this Kia Soul</ImageLink>. Data extractions from such reflective footage
          resulted in less than ideal <ImageLink image="issues3">3D models</ImageLink>.
        </p>
      </GalleryCard>
      <SourceLink href="https://github.com/DerTarchin/carscanner/" title="View the source code" />
      <p className="sub" style={{ marginTop: '100px' }}>
        Special thanks to Professor <a className="http://www.flong.com/contact/" target="_blank">
          Golan Levin
        </a>
        , teaching assistant <a href="https://clairesophie.com/" target="_blank">
          Claire Hentschker
        </a>
        , and <a href="https://ems.andrew.cmu.edu/excap17/author/gloeilamp/" target="_blank">
          Gloeilamp
        </a>
      </p>
    </>
  );
}
