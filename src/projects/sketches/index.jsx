import { ImageGrid } from '@/components';

export default function Content() {
  return (
    <>
      <ImageGrid
        images={[
          'arch.jpg',
          'nicole.jpg',
          'basement.jpg',
          'building.jpg',
          'darkness.jpg',
          'home.jpg',
          'ink.jpg',
          'thecut.jpg',
        ]}
      />
      <h3 className="spaced">Paint Studies</h3>
      <p className="not-spaced">Quick, mini-compositions of scenes or still-life.</p>
      <ImageGrid
        images={[
          'painting_studies1.JPG',
          'painting_studies2.JPG',
          'painting_studies3.JPG',
          'painting_studies4.JPG',
          'painting_studies5.JPG',
          'painting_studies6.JPG',
        ]}
      />
    </>
  );
}
