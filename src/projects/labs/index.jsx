import { Embed } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        During my internship at Liquidnet, I proposed a landing page design for a new "Liquidnet Labs"
        initiative. Wanting something that stood out at the time, I experimented with parallax effects and
        other new technologies available with CSS3 such as 3D transformations and the use of <code>position: sticky</code>. This project also involved stylish 3D graphics renderings of software
        screenshots (to make it more interesting to look at), as well as an "exploded view" of a minimalist
        iPad app graphic.
      </p>
      <Embed src="/assets/media/indie/labs/demo/" spaced id="demo" scrollHint />
      <p className="sub ta-right">
        <em>
          <a href="/assets/media/indie/labs/demo/" target="_blank">
            Click here
          </a> to view in fullscreen.
        </em>
      </p>
    </>
  );
}
