import { Embed } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        I worked with Diana to create a new version of her website, a refreshed, minimalist design for her
        portfolio. It is built using React, with a custom framework intended to make it as easy as possible
        for Diana to add new projects and pages with limited coding needed.
      </p>
      <p className="sub muted">
        You can view the website by visiting <a target="_blank" href="https://dianaconnolly.me/">
          dianaconnolly.me
        </a>
        , or find it below.
      </p>
      <Embed src="https://dianaconnolly.me/" spaced id="demo" />
      <p className="sub ta-right">
        <em>
          <a href="https://dianaconnolly.me/" target="_blank">
            Click here
          </a> to view in fullscreen.
        </em>
      </p>
    </>
  );
}
