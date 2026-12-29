import { Embed } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This research project and presentation was created as part of our <em>On Commentary</em> assignment,
        which focuses on creating a digital medium to tell a story or concept from a different or new
        perspective. I chose to work on the publc defense crisis in America, which continues to be a growing
        problem to our social (and economic) standings as a nation, among the many other issues the USA faces
        culturally and systemically.
      </p>
      <p className="not-spaced">
        This project uses a variety of modern Javascript transition and data visualization techniques and
        libraries to effectively convey facts and information in an entertaining and eye-opening way.
      </p>
      <Embed src="/assets/media/indie/publicdefense/demo/" spaced id="demo" />
      <p className="sub ta-right">
        <em>
          <a href="/assets/media/indie/publicdefense/demo/" target="_blank">
            Click here
          </a> to view in fullscreen.
        </em>
      </p>
    </>
  );
}
