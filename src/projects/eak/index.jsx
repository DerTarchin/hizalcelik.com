import { Caption, Embed, Note } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        I was hired by Professor Elaine A. King, who has been teaching at Carnegie Mellon University for over
        35 years, to create an updated website for her. Most designs were by me, although the choice of colors
        were by the client. The website uses novel transition techniques to add some flare to an otherwise
        standard, academic website.
      </p>
      <Note muted>
        <em>
          Professor King has <a target="_blank" href="http://www.art.cmu.edu/news/faculty/professor-elaine-a-king-retires/">
            retired as of 2017
          </a>
          , and has taken down her website. I congratulate her and thank her for her years of teaching and
          services to the art community!
        </em>
      </Note>
      <Embed src="/assets/media/indie/eak/demo/" spaced id="demo" />
      <Caption>
        <em>
          <a href="/assets/media/indie/eak/demo/" target="_blank">
            Click here
          </a> to view in fullscreen.
        </em>
      </Caption>
    </>
  );
}
