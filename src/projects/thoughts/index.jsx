import { SourceLink, Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        Ambient, sound-sensitive, interactive particle system environment representing thoughts, thinking and
        neural synapses in the brain.
      </p>
      <Video name="documentation" ratio="1920/1080" title="Thought Process Documentation" spaced />
      <p>
        The assignment given to us was to make a self portrait, and this was my interpretation of the
        assignment. I wanted to use code to make a generative work that represents thoughts and emotions that
        go through my head. I also tried to make it sound responsive to simulate "thought" through
        interaction. Due to computational limitations I was only able to make a single cluster responsive, but
        I also have a second version that has multiple generated clusters floating in the void.
      </p>
      <p className="sub muted">
        You can download and run the compiled <a href="https://media.hiz.al/thoughts/Synapses.dmg">
          .app (Mac)
        </a>
        , <a href="https://media.hiz.al/thoughts/synapses_win32.zip">
          .exe (win32)
        </a> or <a href="https://media.hiz.al/thoughts/synapses_win64.zip">
          .exe (win64)
        </a> versions. The second version, with ten clusters that don't respond to sound, is also available
        as a <a href="https://media.hiz.al/thoughts/Synapses_Mult.dmg">
          .app (Mac)
        </a>
        .
      </p>
      <SourceLink href="https://github.com/DerTarchin/Thoughts" title="View the source code" />
    </>
  );
}
