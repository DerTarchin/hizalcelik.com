import { LinkedImages, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="ad" ratio="1920/1080" title="Funny Fake Bose TV Ad - Wrong Sounds" />
      <p>
        This project was a found-footage remix assignment, and my solution was pairing unrelated sounds to
        videos. Sources are listed below. The final product ended up looking a lot like a Bose ad, so I ran
        with it, giving it my own slogan.
      </p>
      <blockquote className="col">
        <div className="text">
          <h3>Video Sources</h3>
        </div>
        <div className="card-gallery">
          <LinkedImages
            items={[
              { href: 'https://www.youtube.com/watch?v=BNsb1VAw_zk', image: 'bark.jpg' },
              { href: 'https://www.youtube.com/watch?v=nK056dWK7ts', image: 'camera.jpg' },
              { href: 'https://www.youtube.com/watch?v=YqPUeQy0MXE', image: 'ketchup.jpg' },
              { href: 'https://www.youtube.com/watch?v=5XHMYWl7xto', image: 'keyboard.jpg' },
              { href: 'https://www.youtube.com/watch?v=dMeXL51clh8', image: 'iphone.jpg' },
              { href: 'https://www.youtube.com/watch?v=fvy5oO_QFqw', image: 'shaving.jpg' },
              { href: 'https://www.youtube.com/watch?v=AF_nfazQaek', image: 'spray.jpg' },
              { href: 'https://www.youtube.com/watch?v=VK0ZxBgqU6M', image: 'drink.jpg' },
              { href: 'https://www.youtube.com/watch?v=SiEbgeQJBqQ', image: 'tank.jpg' },
              { href: 'https://www.youtube.com/watch?v=07AZHkkLR0k', image: 'windshieldwipers.jpg' },
              { href: 'https://www.youtube.com/watch?v=g7_slK24lXU', image: 'screaming.jpg' },
              { href: 'https://www.youtube.com/watch?v=dPi40lQetew', image: 'chalkboard.jpg' },
            ]}
          />
        </div>
      </blockquote>
      <blockquote className="col">
        <div className="text">
          <h3>Audio Sources</h3>
        </div>
        <div className="card-gallery">
          <LinkedImages
            items={[
              { href: 'https://www.youtube.com/watch?v=2CoS5MrRGO4', image: 'chainsaw.jpg' },
              { href: 'https://www.youtube.com/watch?v=iHW1ho8L7V8', image: 'dialup.jpg' },
              { href: 'https://www.youtube.com/watch?v=KH5rTj634UQ', image: 'donkey.jpg' },
              { href: 'https://www.youtube.com/watch?v=ROsymjaJ3OY', image: 'doorbell1.jpg' },
              { href: 'https://www.youtube.com/watch?v=jZFhay3LwSw', image: 'doorbell2.jpg' },
              { href: 'https://www.youtube.com/watch?v=153xbn1k2H8', image: 'elephant.jpg' },
              { href: 'https://www.youtube.com/watch?v=Bt_kR7u6mM4', image: 'fart.jpg' },
              { href: 'https://www.youtube.com/watch?v=lZJoKI3A6uI', image: 'gunshot.jpg' },
              { href: 'https://www.youtube.com/watch?v=ofdFX9ekMrs', image: 'horn.jpg' },
              { href: 'https://www.youtube.com/watch?v=WSjzjcdM4uE', image: 'sneeze.jpg' },
              { href: 'https://www.youtube.com/watch?v=az78ALYpO6w', image: 'stampede.jpg' },
              { href: 'https://www.youtube.com/watch?v=gFH5OzHQCp0', image: 'vacuum.jpg' },
              { href: 'https://www.youtube.com/watch?v=3OsA8OFWFMc', image: 'zipper.jpg' },
            ]}
          />
        </div>
      </blockquote>
    </>
  );
}
