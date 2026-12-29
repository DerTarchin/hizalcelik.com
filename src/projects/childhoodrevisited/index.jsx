import { FullImage } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This is a collaborative project between myself and <a target="_blank" href="https://soonhokwon.com/">
          Soonho Kwon
        </a>
        , a photographer and design major from Carnegie Mellon University. The theme of the assignment was
        portraits. Due to the experimental nature of the course, and the photography interests we both have,
        we designed his interpretation of the assignment to be a blending of current day me with portraits
        from my childhood. <br />
        <br /> We created these images by having me pose as close as I could to match the person I would be
        replacing (unfortunately quite often, my sister) or scene I would be placed in. We took note of angles
        of light and other factors. He then Photoshopped me in to them, matching the styles, color tone, grain
        and blur as closely as he could.
      </p>
      <p className="sub muted">
        <em>
          You can view my interpretation of this portrait assignment <a target="_blank" href="/photodata">
            here
          </a>
          .
        </em>
      </p>
      <FullImage images={['boat.jpg', 'boat_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Boat" - Soonho Kwon</em>
      </p>
      <FullImage images={['cake.jpg', 'cake_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Cake" - Soonho Kwon</em>
      </p>
      <FullImage images={['chicken.jpg', 'chicken_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Chicken" - Soonho Kwon</em>
      </p>
      <FullImage images={['dino.jpg', 'dino_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Dino" - Soonho Kwon</em>
      </p>
      <FullImage images={['dollhouse.jpg', 'dollhouse_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Dollhouse" - Soonho Kwon</em>
      </p>
      <FullImage images={['fence.jpg', 'fence_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Fence" - Soonho Kwon</em>
      </p>
      <FullImage images={['floor.jpg', 'floor_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Floor" - Soonho Kwon</em>
      </p>
      <FullImage images={['merry.jpg', 'merry_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Merry" - Soonho Kwon</em>
      </p>
      <FullImage images={['studio.jpg', 'studio_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Studio" - Soonho Kwon</em>
      </p>
      <FullImage images={['toys.jpg', 'toys_orig.jpg']} spaced double />
      <p className="sub ta-right">
        <em>"Toys" - Soonho Kwon</em>
      </p>
    </>
  );
}
