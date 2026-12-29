import { FullImage, ImageCard, Vimeo } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="carrig2.jpg" />
      <ImageCard image="carrig.gif">
        <p>
          The purpose of this project was to learn how to rig a vehicle in a 3D modeling software. I used a
          downloaded Dodge Challenger model, placed within a basic world in the environmental software Vue,
          and followed several YouTube tutorials on rigging the vehicle to have suspension, steering and other
          controls,
        </p>
      </ImageCard>
      <Vimeo id="253096222" autoplay muted spaced />
    </>
  );
}
