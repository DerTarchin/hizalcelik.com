import { Caption, FullImage, Note } from '@/components';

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
      <Note muted>
        <em>
          You can view my interpretation of this portrait assignment <a target="_blank" href="/photodata">
            here
          </a>
          .
        </em>
      </Note>
      <FullImage images={['boat.jpg', 'boat_orig.jpg']} spaced double />
      <Caption>
        <em>"Boat" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['cake.jpg', 'cake_orig.jpg']} spaced double />
      <Caption>
        <em>"Cake" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['chicken.jpg', 'chicken_orig.jpg']} spaced double />
      <Caption>
        <em>"Chicken" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['dino.jpg', 'dino_orig.jpg']} spaced double />
      <Caption>
        <em>"Dino" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['dollhouse.jpg', 'dollhouse_orig.jpg']} spaced double />
      <Caption>
        <em>"Dollhouse" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['fence.jpg', 'fence_orig.jpg']} spaced double />
      <Caption>
        <em>"Fence" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['floor.jpg', 'floor_orig.jpg']} spaced double />
      <Caption>
        <em>"Floor" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['merry.jpg', 'merry_orig.jpg']} spaced double />
      <Caption>
        <em>"Merry" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['studio.jpg', 'studio_orig.jpg']} spaced double />
      <Caption>
        <em>"Studio" - Soonho Kwon</em>
      </Caption>
      <FullImage images={['toys.jpg', 'toys_orig.jpg']} spaced double />
      <Caption>
        <em>"Toys" - Soonho Kwon</em>
      </Caption>
    </>
  );
}
