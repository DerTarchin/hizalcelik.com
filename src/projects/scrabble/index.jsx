import { GalleryCard, ImageCard, SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        This is a desktop game written in Java using Java Swing for GUI. Professors selected this project from
        among 400 as "above and beyond" expectations because I was focusing on <a href="#algo">creating an intuitive experience</a> using my unique predictive algorithm and
        designing a <a href="#gui">minimal, modern UI</a>. Professors singled out as “above and beyond” their
        expectations, in a class of over 400.
      </p>
      <Video name="demo" ratio="1440/900" title="Custom Scrabble Game in Java" autoplay silent spaced />
      <ImageCard image="algo.mp4" right id="algo">
        <h3>Predictive Algorithm</h3>
        <p>
          I felt this desktop game needed a new approach to user experience- it doesn't feel right using
          click-and-drag methods like you would with your finger in a mobile app, as it would be cumbersome
          and frustrating when using a mouse.
        </p>
        <p>
          My solution: Moves would be played simply by typing the word. I developed a predictive algorithm
          that finds all possible valid placement locations for the word in real-time. This algo also
          incorporates blank (wildcard) tiles in predictions, <em>and</em> is instant (checks tens of
          thousands of words).
        </p>
        <p>I realize now, I could have made CPU opponents with this algo. Missed opportunity!</p>
      </ImageCard>
      <ImageCard image="corner.jpg" id="mode">
        <p>
          Because of the predictive algorithm I created, I was able to make two unique gamemode experiences, a
          fast-paced <em>Casual Mode</em> and the traditional <em>Classic Mode</em>.
        </p>
        <h4>CASUAL MODE</h4>
        <p style={{ marginTop: '5px' }}>
          This mode is my favorite because it's so fun. In this mode, all possible locations for the typed out
          words are shown to the player, often resulting in surprisingly educational moments by discovering
          new words as you type.
        </p>
        <h4>Classic Mode</h4>
        <p style={{ marginTop: '5px' }}>
          This mode mimics the traditional Scrabble experience. The predictive algo's results are hidden from
          the user, and are only used as a validator for incorrect word spellings or placements. By using this
          algorithm and the ability to type-and-place, I've created an intuitive desktop experience unlike any
          I've seen in other Scrabble implementations.
        </p>
      </ImageCard>
      <ImageCard image="screen.jpg" right id="gui">
        <p>Simple. Clean. Minimal.</p>
        <p>
          The design was meant to complement the simplified user experience with a simplified, clear design
          that combines the traditional board with a spaced, modern desktop UI. Buttons are clear, colors are
          of a soft pallete, tiles are physical-looking and text is large and legible.
        </p>
      </ImageCard>
      <GalleryCard images={['bts1.jpg', 'bts2.jpg', 'bts3.jpg', 'bts4.jpg', 'bts5.jpg']}>
        <h3>Production Screenshots</h3>
      </GalleryCard>
      <SourceLink href="https://github.com/DerTarchin/Scrabble" title="View the source code" />
      <SourceLink
        href="https://drive.google.com/open?id=1NJuqASAzB6erE3GdP5NyV0d9Qbi27-Uf"
        title="Download the .jar"
        right
        textRight
      />
    </>
  );
}
