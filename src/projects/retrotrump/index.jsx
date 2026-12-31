import { Embed, FullImage, ImageCard } from '@/components';

export default function Content() {
  return (
    <>
      <FullImage image="banner.mp4" double />
      <p className="sub ta-right">
        <em>Reimaginging classic video games in a Post-Trump context.</em>
      </p>
      <p>
        The concept behind this satirical piece is to reimagine the worlds and characters of a number of
        classic 8-bit video games in the context of the state of America after Trump's election. You can
        interact with the live piece, in the form of a website, below.
      </p>
      <Embed src="/assets/media/indie/retrotrump/demo/" spaced id="demo" />
      <p className="sub ta-right">
        <em>
          <a href="/assets/media/indie/retrotrump/demo/" target="_blank">
            Click here
          </a> to view in fullscreen.
        </em>
      </p>
      <ImageCard image="mario.mp4">
        <h3>Mario</h3>
        <p>
          One of Trump's policies and beliefs is rolling back environmental protection and climate change
          measures. One major side effect of climate change is rising sea levels around the globe. This Mario
          world shows what might happen to coastal cities and homes if Trump continues his policies.
        </p>
      </ImageCard>
      <ImageCard image="metroid.mp4" right>
        <h3>Metroid</h3>
        <p>
          Trump is an impulsive, dramatic person, making it a scary possibilty that someone with access to the
          world's largest nuclear stockpile could use it at any moment. I modified Metroid to make it seem
          like this is an underground bunker after nuclear fallout from Trump's nuclear warfare.
        </p>
      </ImageCard>
      <ImageCard image="kirby.mp4">
        <h3>Kirby</h3>
        <p>
          Kirby's airy, cute cloud-filled skies are the background for all of his floaty, bouncy adventures.
          However, due to Trump's ongoing attempts to roll back environmental protections and dismantle
          measures fighting climate change, Kirby's post-Trump world looks more smoggy, with polution filling
          the air.
        </p>
      </ImageCard>
      <ImageCard image="pokemon.mp4" right>
        <h3>Pokémon</h3>
        <p>
          Pokémon games are all about travelling, exploring and interacting with people and creatures. One of
          Trump's strongests stances is against immigration, particularly from the southern border with
          Mexico. In this post-Trump world, Pokémon players are met with a border wall that Trump has built.
        </p>
      </ImageCard>
      <ImageCard image="zelda.mp4">
        <h3>Zelda</h3>
        <p>
          In the original game, Zelda is fighting these little monsters. Trump and many of his followers have
          expressed extremely racist and bigotted thoughts and remarks, giving racists a safespace and
          platform to rise up and be more vocal and prevalent. Therefore, Zelda is fighting members of the KKK
          in post-Trump America.
        </p>
      </ImageCard>
    </>
  );
}
