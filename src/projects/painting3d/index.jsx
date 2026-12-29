import { FullImage } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="painting3d.JPG" spaced />
      <p className="sub ta-right">Girl in Tree, 2015</p>
      <p>
        For a "3D painting" assignment in our painting course, we had to create a 2D composition with found
        objects and other physical materials. I chose to depict a girl in a tree, using shells, beads, filing
        cabinet panelling and carpet. Due to the low-fidelity nature of these small materials, I simplified
        the image by making the girl nude, which also added an artistic touch. These small objects and
        materials also create an interesting contrast with the natural scene.
      </p>
      <FullImage images={['vectorized.jpg', 'vectorized_nude.jpg']} spaced double />
    </>
  );
}
