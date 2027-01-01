import { FullImage, GalleryCard, ImageCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="remix" ratio="1280/720" title="That 70s Show (Remix Project)" />
      <p>
        For this assignment, students were tasked with finding an existing scene from a show or film, and
        editing it in a way that changes the context of the scene entirely. My group decided to rewrite a
        scene from the show "That '70s Show," changing it to be a "Cake Lover's Anonymous" group meeting
        scene, where members try to convince each other to rise up over their cake eating addictions. You can
        watch the <a target="=_blank" href="https://youtu.be/8gXtjBCn_2M">
          original scene here
        </a>
        .
      </p>
      <FullImage image="compare.mp4" spaced />
      <p>
        I ran into some difficulties editing this scene together. When filming, we had to make sure the
        background was a similar distance from the subjects, the lighting was dark and dusty, and the camera
        was positioned at a similar central point as the original scene.
      </p>
      <ImageCard image="timeline.jpg">
        <p>
          Post-production proved to be even more difficult. Since we replaced the original character Fez with
          two of ours, the timing was off from the original, which was particularly affected by the audio
          track. I couldn't speed up the camera turn too much lest it stand out, and I couldn't cut the
          character shots too much otherwise the viewer barely has time to see our characters.
        </p>
        <p>
          In the end, I was able to extend the scene every time we showed our characters by blending in a
          custom laugh track and royalty-free rock music with the original audio track. The result is a
          seamless extension of the scene.
        </p>
      </ImageCard>
      <GalleryCard
        images={[
          '70s_2.jpeg',
          '70s_5.jpeg',
          '70s_6.jpeg',
          '70s_7.jpeg',
          '70s_8.jpeg',
          '70s_9.jpeg',
          '70s_10.jpeg',
        ]}
        textFirst
      >
        <h3>Production Photos</h3>
      </GalleryCard>
    </>
  );
}
