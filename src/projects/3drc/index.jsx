import { GalleryCard, ImageCard, ImageLink, Video, YouTube } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="stereo" ratio="1920/1080" title="ExCap 2017 RC Car Stereoscopic Video" id="final_vid" />
      <p className="sub ta-right">
        <em>A 3D YouTube video meant to be viewed on a VR headset or 3D glasses</em>
      </p>
      <p>
        This project uses a combination of camerawork techniques to create a unique experience for the viewer.
        By attaching two cameras to my remote-controlled car, I was able to create an immersive viewing
        experience from the perspective similar to that of a small dog. The final video above can be viewed
        with a VR headset for the 3D effect, allowing the viewer to feel like they're sitting on the front of
        the car, like a bug.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/excap17/hizlik/04/13/hizlik-event/">
            on the class website
          </a>
          .
        </em>
      </p>
      <ImageCard image="rendevous.mp4">
        <h3>Inspiration</h3>
        <p>
          I inspired by <em>
            <a href="https://en.wikipedia.org/wiki/C%27%C3%A9tait_un_rendez-vous" target="_blank">
              C’était un rendez-vous
            </a>
          </em> (1976), a high-speed, single-shot drive through the streets of Paris in the early morning. I was
          really taken by the sounds of the revving engine, the shifting gears, and daredevil speeds through
          the cramped and winding streets of this old city.
        </p>
        <p>
          I wanted to parody this video by creating a choreagraphed scene through the streets, sidewalks and
          buildings of the Pitt and Carnegie Mellon campuses, but ultimately it ended up being a collage of
          various scenes.
        </p>
      </ImageCard>
      <ImageCard image="loop0.mp4" right>
        There is something very intimate about the underside of a vehicle, says Professor Golan Levin.
        Something almost not meant to be seen and a fascinatingly unique perspective. Professor Levin
        specifically enjoyed the test footage of me <a href="https://youtu.be/sDvMslQs_UI?t=230" target="_blank">
          driving underneath a few parked cars in a garage
        </a>
        .
      </ImageCard>
      <GalleryCard
        images={[
          'car1.JPG',
          'car2.JPG',
          'car3.JPG',
          'car4.JPG',
          'car5.JPG',
          'car7.JPG',
          'car8.JPG',
          'car9.JPG',
          'car10.jpeg',
        ]}
        textFirst
      >
        <h3>Building and Planning</h3>
        <p>
          The modified Traxxas RC car I created was the perfect medium for this project. The completed rig was
          only about <ImageLink image="car5">6 inches in height</ImageLink> and could drive up to 85mph,
          allowing it to <ImageLink image="loop1">catch up to anything</ImageLink> and drive under most
          vehicles I encountered, <ImageLink image="loop3">such as city busses</ImageLink>.
        </p>
        <p>
          The <ImageLink image="car3">cameras</ImageLink> were set wider apart than normal human eyes, however
          that worked to my benefit as that “exaggerated” the 3D depth effect, which helps make objects in the
          distance look more 3D than real life. This helps because the GoPro cameras naturally have wide-angle
          lenses that often make close-looking objects appear farther away, so this wide-set camera setup
          helped bring those far-but-close objects to life.
        </p>
      </GalleryCard>
      <h2 className="spaced">Filming</h2>
      <p className="not-spaced">
        I travelled to different on- and off-campus locations, mainly focusing on how to integrate cars and
        traffic into my shots. While it was fun chasing after cars on the streets, driving under buses and
        even a police car in a traffic stop, many of the more interesting shots came from the social
        interactions that occurred on-campus. From my high-above viewpoint of a third-floor studio, I was able
        to chase kids and follow students around campus. One particularly memorable moment was driving through
        a college tour group.
      </p>
      <p className="not-spaced">
        Unfortunately a camera was knocked out of place without me knowing, and I was unable to use much of
        the day’s footage in the final video.
      </p>
      <ImageCard image="bus.jpeg">
        <p>
          This is a photograph of me waiting for a bus to arrive. I am laying down so I could (safely) drive
          under the bus as it pulled up, and the low angle would provide me better visibility to make sure I
          don't drive into the wheels or people's feet.
        </p>
        <p>
          <ImageLink image="loop3">Here's the final shot</ImageLink>.
        </p>
      </ImageCard>
      <ImageCard image="driving.mp4" right>
        Testing the driving ability of the car, including underneath other cars (at the end of the clip), in a
        zippy and control fashion.
      </ImageCard>
      <GalleryCard images={['screen.jpg', 'screenshot.jpg', 'vr.jpg', '3d.jpg']}>
        <h3>Video Editing and 3D</h3>
        <p>
          Creating stereoscropic video for YouTube turned out to be very simple. All I had to do was <ImageLink image="screenshot">
            squish the left and right side videos into the 16:9 video frame
          </ImageLink> (full HD or higher resolution), so the clips are <ImageLink image="screen">full height but half the width</ImageLink>.
        </p>
        <p>
          When uploading to YouTube, there is a simple checkbox that automatically converts the video to three
          versions; a mono-channel (regular-looking) version, <ImageLink image="3d">anaglyphic version</ImageLink> (old-school red/blue stereoscopic 3D) and a
          version for <ImageLink image="vr">VR headsets</ImageLink> (such as Google Cardboard).
        </p>
      </GalleryCard>
      <h2 className="spaced">Issues</h2>
      <p className="not-spaced">
        Throughout this project I discovered a few unexpected problems and/or risks:
      </p>
      <ul>
        <li>
          Cameras becoming mis-aligned (esp. after bumps/crashes), causing synchronization issues for 3D
          effect
        </li>
        <li>Car sagging/scraping in the front (fixed)</li>
        <li>Car being run over (this luckily didn’t happen)</li>
        <li>Cameras are farther apart than eyes in real life (extreme depth)</li>
        <li>Rain / water</li>
        <li>The built in microphones for these protected GoPros were terrible quality.</li>
      </ul>
      <p />
      <ImageCard image="class.jpeg">
        <h3>Final Presentaiton</h3>
        <p>
          Although the <a href="#final_vid">final video</a> is best viewed with a VR headset, the best I could
          do for showing the entire class at once (during my critique) was to use the old-school stereographic
          glasses (with the red and green lenses). <ImageLink image="class">Seeing the whole class wear it</ImageLink> was pretty entertaining and had
          a retro feel to it!
        </p>
      </ImageCard>
      <GalleryCard images={['loop1.mp4', 'loop2.mp4', 'loop3.mp4', 'loop4.mp4']} />
    </>
  );
}
