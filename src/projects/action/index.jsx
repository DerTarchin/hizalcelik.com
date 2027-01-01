import { GalleryCard, ImageCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="film" ratio="1280/536" title="ACTION (Short Film)" />
      <ImageCard image="script.jpg" right>
        <p>
          This project was filmed in within one 3 hour class. Light setup and camerawork was done by myself
          and a few other students. Scripting, screenplay, directing and editing was done by me. One of the
          highlights of this experience was teaching the actor how to brake-boost the professor's car that we
          used for filming. Brake-boosting allows an automatic car to spin its tires during launch.
        </p>
      </ImageCard>
      <GalleryCard images={['screen1.jpg', 'screen2.jpg', 'screen3.jpg', 'screen4.jpg']}>
        <h3>Production Stills</h3>
      </GalleryCard>
    </>
  );
}
