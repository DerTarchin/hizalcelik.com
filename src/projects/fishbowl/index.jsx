import { GalleryCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="film" ratio="1920/1080" title="Fishbowl (Animated Short)" />
      <p>
        This animated short film tells the story of lonely little fish suddenly discovering a worldwide
        network of dimensional portals, allowing it to travel between fishbowls around the world. This was
        created as a final project, with the purpose of demonstrating various techniques and technical aspects
        we learned throughout the semester.
      </p>
      <p className="sub">
        This project was created by <a href="https://www.linkedin.com/in/emily-zhou-62a16485/" target="_blank">
          Emily Zhou
        </a>
        , <a href="https://www.vidyavinnakota.com/" target="_blank">
          Vidya Vinnakota
        </a>
        , <a href="https://keithmaverick.com/#/">Keith Yeung</a>, <a href="https://www.linkedin.com/in/shih-tsui-ariel-kuo-34721393/" target="_blank">
          Ariel Kuo
        </a> and myself.
      </p>
      <GalleryCard images={['fish1.jpg', 'fish2.jpg', 'fish3.jpg']} textFirst>
        <h3>Character Design</h3>
      </GalleryCard>
      <h2 className="spaced">Making Of</h2>
      <Video name="making-of" ratio="1920/1080" title="Making Of Fishbowl" style={{ marginTop: '20px' }} />
    </>
  );
}
