import { Caption, FullImage, ImageLink, Label, SourceLink, SourceLinks, Video } from '@/components';

const below = { marginTop: '20px' };

export default function Content() {
  return (
    <>
      <Video name="balls" ratio="1280/720" title="Smileys Speed-Draw (PowerPoint Art)" autoplay silent />
      <p>
        I picked a few pictures and redrew them in PowerPoint with its shapes, gradients and soft edges. I
        recorded my screen for some of them and sped it up.
      </p>
      <p>
        The first one is a wallpaper of smiley balls. Every ball is a circle with a gradient, placed on top of
        the original.
      </p>
      <FullImage images={['before_smileys.jpg', 'smileys.jpg']} double even spaced />
      <Caption>The original is on the left, and my PowerPoint version is on the right.</Caption>
      <h3 className="spaced">
        Toy Car <Label>Unfinished</Label>
      </h3>
      <Video name="car" ratio="1280/720" title="Toy Car Speed-Draw (PowerPoint Art)" autoplay silent style={below} />
      <FullImage images={['before_toy_car.jpg', 'toy_car.jpg']} double even spaced />
      <Caption>Traced from a photo with freeform shapes. I never finished this one.</Caption>
      <h3 className="spaced">iPhone</h3>
      <Video name="iphone" ratio="1440/900" title="iPhone Speed-Draw (PowerPoint Art)" autoplay silent style={below} />
      <FullImage images={['before_iphone.jpg', 'iphone_icons.jpg']} double even spaced />
      <Caption>
        The wallpaper is a picture, and the icons are drawn on top of it. I got as far as{' '}
        <ImageLink image="iphone">Messages, Calendar and Photos</ImageLink>.
      </Caption>
      <h3 className="spaced">Landscapes</h3>
      <p className="not-spaced">I didn't record these two. They're about 40 to 50 shapes each.</p>
      <FullImage images={['before_star_trails.jpg', 'star_trails.jpg']} double even style={below} />
      <Caption>The star trails are my addition.</Caption>
      <FullImage images={['before_storm.jpg', 'storm.jpg']} double even spaced />
      <Caption>From concept art for How to Train Your Dragon 2.</Caption>
      <h3 className="spaced">Download the PowerPoints</h3>
      <SourceLinks style={below}>
        <SourceLink href="https://media.hiz.al/photoreal/smileys.pptx" title="Smileys" icon="doc" download />
        <SourceLink href="https://media.hiz.al/photoreal/toy_car.pptx" title="Toy Car" icon="doc" download />
        <SourceLink href="https://media.hiz.al/photoreal/iphone.pptx" title="iPhone" icon="doc" download />
        <SourceLink href="https://media.hiz.al/photoreal/star_trails.pptx" title="Star Trails" icon="doc" download />
        <SourceLink href="https://media.hiz.al/photoreal/storm.pptx" title="Storm" icon="doc" download />
      </SourceLinks>
    </>
  );
}
