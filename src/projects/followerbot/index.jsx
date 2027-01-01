import { GalleryCard, ImageCard, ImageLink, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This project is a 1/10th scale RC car converted to follow specific colors and items. I purchased a
        large Superman cape with hopes of making this into a cool interactive project that can be put out in a
        public space and people can try running away from the robot. However due to technical difficulties and
        many issues, I’ve only been able to get my project working to a certain degree.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a
            target="_blank"
            href="https://ems.andrew.cmu.edu/2014_60210a/hc/12/12/final-project-follower-robot/"
          >
            on the class website
          </a>
          .
        </em>
      </p>
      <Video name="documentation" ratio="1280/720" title="FollowerBot: Color Following Pixy Camera Robot" autoplay spaced />
      <ImageCard image="gui.jpg">
        <h4>The Technology</h4>
        <p>
          My project consists of three main parts; an Arduino to process the video footage and control the
          car, an RC car base and electronics (motor, servo, etc), and a Pixy2 camera (a specialized camera
          developed by CMULabs and built for Arduino, <a target="_blank" href="https://pixycam.com/">
            available here
          </a>
          ).
        </p>
        <p>
          The Pixy2 camera follows the red of the Superman cape, and the Arduino measures the distance based
          on the pre-measured size of the cape. This is slightly problematic when the person wearing the cape
          runs faster and the cape flaps around, changing sizes.
        </p>
      </ImageCard>
      {/* gallery */}
      <GalleryCard
        images={['car2.JPG', 'setup1.jpg', 'setup2.jpg', 'setup3.jpg', 'setup4.jpg', 'cape.JPG']}
      />
      {/* diagram */}
      <ImageCard image="diagram.jpg" right>
        <h4>The Wiring</h4>
        <p>
          <ImageLink image="diagram">Here is the Fritzing diagram</ImageLink> for this project. Signals are
          being sent from the Arduino to the servo for steering and the ESC on my car for the motor speeds.
          The servo is powered by the ESC rather than the Arduino because the ESC outputs more voltage. The
          Arduino recieves power from a standard power source, but the ESC on the car is powered by a two cell
          LiPo battery. The two buttons control the base-size of the cape (resets distance) and the power
          (pressing the power starts the car, and press again to pause it, stopping all servo and motor use).
        </p>
      </ImageCard>
      <SourceLink href="https://github.com/DerTarchin/followerbot" title="View the source code" />
      <p className="sub" style={{ marginTop: '100px' }}>
        Special thanks to Professor <a className="http://www.flong.com/contact/" target="_blank">
          Golan Levin
        </a>
        , and the CMU robotics club for their help with this project.
      </p>
    </>
  );
}
