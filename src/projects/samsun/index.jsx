import { Video } from '@/components';

export default function Content() {
  return (
    <>
      <p>
        My sister and I spent the summer of 2013 volunteering for the City of Samsun, in Turkey. We followed
        teams across various divisions of the government, such as the Samsun Metropolitan Municipality
        Solutions Center, learning what is involved in their day to day tasks both in the office and on the
        field.
      </p>
      <p className="not-spaced">
        We visited areas affected by flooding and natural disasters, helped distribute financial aid to poor
        communities and much more. You can view the documentary (shot and edited by me) below:
      </p>
      <Video name="film" ratio="1280/720" title="Volunteering in Turkey" spaced />
    </>
  );
}
