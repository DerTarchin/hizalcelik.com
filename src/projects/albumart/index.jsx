import { ImageGrid } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        In 2013, I was contracted to create a several EP album covers for the electronic music artist <em>SubSecond</em>.
      </p>
      <ImageGrid
        images={[
          'circus_trap.jpg',
          'damage_beat.jpg',
          'donkz.jpg',
          'hurricane_trap.jpg',
          'nuevo_estillo.jpg',
          'subsecond.jpg',
          'susbeats.jpg',
        ]}
        spaced
      />
    </>
  );
}
