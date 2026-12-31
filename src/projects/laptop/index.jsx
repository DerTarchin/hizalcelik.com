import { FullImage } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="photogrammetry.mp4" spaced />
      <p>
        <a href="https://en.wikipedia.org/wiki/Photogrammetry" target="_blank">
          Photogrammetry
        </a> is a technique of photographing objects from multiple angles and using software that can stitch
        together a 3D model, sometimes using point clouds and other times using mesh objects. Here, I've
        placed my laptop on a trampoline in the studio, and made my first 3D scan using a photogrammetry app.
      </p>
    </>
  );
}
