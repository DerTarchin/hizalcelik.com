import { FullImage, ImageCard, ImageLink, SourceLink } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        The PFFL Scheduler* is a schedule and match generator for Pittsburgh Flag Football League, and is
        adaptable to be used by any football league. Scheduling matches is a time consuming and complex task,
        as there are several rules and conditions for the number of times each team of each rank or division
        can be matched with another. The purpose of this software was to apply all those complex rules into an
        automated application, saving time and effort.
      </p>
      <p className="sub">
        *This project was not completed, all screenshots are from mid-development documenation.
      </p>
      <FullImage image="light.jpg" spaced />
      <ImageCard image="dark.jpg">
        <h3>UX Design</h3>
        <p>
          One of my focuses as a front-end software developer is making sure the user experience. In this
          case, it was key to highlight the relationship between the different teams, as well as the various
          attributes of each team (the rank, division, and conferance). You can see a demonstration of it <ImageLink image="demo_light">here</ImageLink>.
        </p>
      </ImageCard>
      <FullImage images={['demo_light.gif', 'demo_dark.gif']} spaced double />
      <p className="sub ta-right">Light and dark theme demos.</p>
      <SourceLink href="https://github.com/DerTarchin/PFFL-Scheduler" title="View the source code" />
    </>
  );
}
