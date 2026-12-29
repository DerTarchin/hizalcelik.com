import { GalleryCard } from '@/components';

export default function Content() {
  return (
    <>
      <GalleryCard images={['faces01.jpg', 'faces01_detail.jpg', 'faces02.jpg']}>
        <h3>Faces (Series)</h3>
      </GalleryCard>
      <GalleryCard images={['figure01.jpg', 'hands.jpg', 'figure02.jpg', 'study.jpg', 'figure03.jpg']}>
        <h3>Charcoal Studies - 2014</h3>
      </GalleryCard>
    </>
  );
}
