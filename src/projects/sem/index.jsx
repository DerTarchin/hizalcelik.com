import { FullImage, GalleryCard } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="banner.jpg" />
      <p>
        Students were given access to a million-dollar scanning electron microscope at the University of
        Pittsburgh Medical Center (UPMC). The microscope is capable of photographing at high levels of
        microscopic zoom, and the resulting image looks like the landscape of an alien world.
      </p>
      <p className="sub muted">
        <em>
          You can view the original project documentation <a target="_blank" href="https://ems.andrew.cmu.edu/excap17/hizlik/02/01/hizlik-sem/">
            on the class website
          </a>
          .
        </em>
      </p>
      <p>
        I scanned a little purple pebble picked from the dirt of a potted plant from the Zebra Lounge, a café
        in the College of Fine Arts at Carnegie Mellon University. The microscope uses electrons to scan
        surfaces and create images and textures of the object. Even slight vibrations in the surrounding
        facility can blur or skew scans! I also learned that to scan using this microscope, a special liquid
        needs to be added on the speciment, which acts as a "ground" for the electron that don't bounce back
        to the device. This prevents a build up of charged static, or "unintended light" in the images.
      </p>
      <FullImage image="final5.jpg" spaced />
      <p className="sub ta-right">
        I also found what the expert in the lab thought might be bacterial colonies. The left shows a possible
        mucus excreted by the bacteria to “contain”&nbsp;them in a moist environment.
      </p>
      <FullImage image="final2.jpg" spaced />
      <p className="sub ta-right">A low level zoom showing paint cracks.</p>
      <FullImage image="final4.jpg" spaced />
      <p className="sub ta-right">
        In addition to the cracked paint, I found what could be carbonate crystals, possibly from the plant
        itself, according to the expert in the lab. The image above is an example of the carbonate build-up on
        top of the paint.
      </p>
      <FullImage image="final3.jpg" spaced />
      <p className="sub ta-right">A close-up view of the crystals.</p>
      <FullImage image="final6.jpg" spaced />
      <p className="sub ta-right">
        Here is the edge of the pebble, near the top where there may be carbon buildup. It creates a sort of
        landscape.
      </p>
      <FullImage image="final1.jpg" spaced />
      <p className="sub ta-right">A zoomed out view showing the specimen in the surrounding dish.</p>
      <GalleryCard images={['orig1.jpg', 'orig2.jpg', 'orig3.jpg', 'orig4.jpg', 'orig5.jpg', 'orig6.jpg']}>
        <h3>Original Scans</h3>
        <p>
          Images of objects scanned by this microscope at this scale appear black and white because even the
          shortest color wavelength, purple, is 400nn while this microscope can scan to levels as small as
          10nn!
        </p>
      </GalleryCard>
    </>
  );
}
