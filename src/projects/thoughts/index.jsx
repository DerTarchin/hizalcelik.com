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
        You can download and run the compiled <a href="https://drive.google.com/open?id=1dQBp7VyD8fpFX-CO5EiFzZ0FJ8Y54XK9" target="_blank">
          .app (Mac)
        </a>
        , <a href="https://drive.google.com/open?id=1I45Ul18dGn2y6Gx8uWBlcLYf3AfEd1IK" target="_blank">
          .exe (win32)
        </a> or <a href="https://drive.google.com/open?id=1uY5UDjvONR5BqGke1CgRbd5aqhlVNy9_" target="_blank">
          .exe (win64)
        </a> versions.
      </p>
      <SourceLink href="https://github.com/DerTarchin/Thoughts" title="View the source code" />
    </>
  );
}
