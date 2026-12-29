import { Embed, FullImage, SourceLink } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        The purpose of this study is to use saturation and hue effects to create lots of spatial depth within
        a restricted value range. That means, having a variety of shades and colors, but if converted to black
        and white, it would look like a uniform gray.
      </p>
      <Embed src="/assets/media/indie/satstudy/p5/index.html" spaced id="demo" />
      <p className="sub ta-right">
        <a href="/assets/media/indie/satstudy/p5/index.html" target="_blank">
          View in full screen
        </a>
      </p>
      <FullImage images={['color.jpg', 'bw.jpg']} spaced double />
      <p className="sub">
        An example of the limited range of value (brightness) with so many colors. The left is an original
        screenshot while the right is the same screenshot converted to black and white.
      </p>
      <SourceLink href="/assets/media/indie/satstudy/satstudy.zip" title="View the Processing code (desktop)">
        <p style={{ fontWeight: 'normal' }}>
          It has better blurring and framerate than the p5.js browser version above
        </p>
      </SourceLink>
    </>
  );
}
