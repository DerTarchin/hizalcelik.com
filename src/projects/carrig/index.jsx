import { FullImage, ImageCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="carrig2.jpg" />
      <ImageCard image="carrig.mp4">
        <p>
          The purpose of this project was to learn how to rig a vehicle in a 3D modeling software. I used a
          downloaded Dodge Challenger model, placed within a basic world in the environmental software Vue,
          and followed several YouTube tutorials on rigging the vehicle to have suspension, steering and other
          controls,
        </p>
      </ImageCard>
      <Video name="rig" ratio="1280/720" title="Car Rig (Documentation)" autoplay spaced />
    </>
  );
}
