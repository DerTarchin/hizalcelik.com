import { ImageCard, Video } from '@/components';

export default function Content() {
  return (
    <>
      <Video name="ad" ratio="1280/720" title="Novaxin (Satire)" />
      <p>
        This project is an amateur experimentation in satirizing pharmaceutical company advertisements and law
        firms focusing on big pharma cases.
      </p>
      <ImageCard image="pharma.jpg">
        <p>
          This two-part video begins with an advertisement for Novaxin, a play on words "no vaccine."
          Pharmaceutical ads commonly display generic and unrelated imagery of happy people going about their
          day, and this project builds on that by gradually showing happier and happier individuals until they
          become overly excited and practically crazed, to the point of being creepy and off-putting.
        </p>
      </ImageCard>
      <ImageCard image="law.jpg" right>
        The second half of the video focuses on law firms that seek individuals that may have experienced
        certain side effects and could receive compensation through court cases, by providing an extremely
        alarming list of increasingly disturbing side effects, and focusing on the greedy, emotionless intent
        of these law firms. ￼
      </ImageCard>
    </>
  );
}
