import { GalleryCard } from '@/components';

export default function Content() {
  return (
    <>
      <GalleryCard
        images={[
          'volunteer_poster.jpg',
          'volunteer_stakesign.jpg',
          'apply_poster.jpg',
          'apply_web.jpg',
          'hunger.jpg',
          'latenight_front.jpg',
          'latenight_back.jpg',
          'latenight_tv.jpg',
          'events_front.jpg',
          'events_back.jpg',
        ]}
      >
        <h3>Graphic Designer for Carnegie Mellon University</h3>
        <p>
          Clients included <a href="https://www.cmu.edu/student-affairs/slice/">Division of Student Affairs</a> <em>(formerly Office of Student Activities)</em>, <a href="https://www.cmu.edu/stugov/gsa/">Graduate Student Assembly</a>, <a href="https://web.archive.org/web/20230307091222/https://www.cmu.edu/student-affairs/slice/civic-engagement/pace.html">PACE</a>, and student organizations.
        </p>
      </GalleryCard>
      <GalleryCard images={['pti.jpg', 'rhd.jpg', 'robo.jpg']}>
        <h3>Older Works</h3>
      </GalleryCard>
    </>
  );
}
