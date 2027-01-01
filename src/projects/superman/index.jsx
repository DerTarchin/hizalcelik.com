import { CodeCard, FullImage, GalleryCard, ImageCard, Video } from '@/components';
import code_superman from './superman.txt?raw';
import code_controller from './controller.txt?raw';

export default function Content() {
  return (
    <>
      <FullImage image="banner.jpg" />
      <p>
        A classic 8-bit style game using an Arduino slider control. Part of a series of assignments aimed at
        learning Arduino and interactive code. Pixel artwork by <a target="_blank" href="https://github.com/aknuck">
          Adam Knuckey
        </a>
        .
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/2014_60210a/hc/10/29/superman-mini/">
            on the class website
          </a>
          .
        </em>
      </p>
      <ImageCard image="superman.mp4">
        <p>
          Players can use the slider to control the up/down movement of Superman as he tries to avoid flying
          into clouds.
        </p>
        <p>The resolution of the game matches that of a GameBoy Advance (240x160).</p>
      </ImageCard>
      <p className="sub muted">
        You can download and run the compiled, <b>keyboard- and mouse-controlled</b>, <a href="https://drive.google.com/open?id=1G1MZWMkJG84i9PDUGuroeI2OBD3vaT0p" target="_blank">
          .app (Mac)
        </a>
        , <a href="https://drive.google.com/open?id=14DWgo_y3lPxxa2vI_98dBoqACrJwKHtq" target="_blank">
          .exe (win32)
        </a> or <a href="https://drive.google.com/open?id=1xM0BCW20fpa_HkjGsAPrWcS-eJeyw9CP" target="_blank">
          .exe (win64)
        </a> versions.
      </p>
      <GalleryCard images={['slider.jpg', 'diagram.jpg']}>
        <h3>Arduino Controller</h3>
      </GalleryCard>
      <Video name="documentation" ratio="1920/1080" title="Superman Documentation" autoplay spaced />
      <p className="sub ta-right">
        Attempts to demonstrate the game, but unfortunately it is difficult to keep the controller in place
        when only using one, non-dominant hand, while filming with the other.
      </p>
      <CodeCard
        code={code_superman}
        title="Superman Game"
        subtitle="Written in Processing 2"
        source={
          <>
            Superman.pde (
            <a target="_blank" href="/assets/media/indie/superman/Superman.pde">
              source
            </a>
            ), Superman_Keyboard.pde (
            <a target="_blank" href="/assets/media/indie/superman/Superman_Keyboard.pde">
              source
            </a>
            )
          </>
        }
      />
      <CodeCard
        code={code_controller}
        title="Controller Code"
        subtitle="Written in Arduino"
        source={
          <>
            controller.ino (
            <a target="_blank" href="/assets/media/indie/superman/controller.ino">
              source
            </a>
            )
          </>
        }
      />
    </>
  );
}
