import { Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        <i>Coffee</i> is a short film written, directed and played by students in a Technical Directing
        course. For this film, I was tasked with the filming the scene and technical directing.
      </p>
      <Video name="film" ratio="1280/720" title="Coffee (Student Short Film)" spaced />
    </>
  );
}
