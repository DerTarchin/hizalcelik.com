import { ImageGrid } from '@/components';

export default function Content() {
  return (
    <>
      <h3>Chamber</h3>
      <p className="not-spaced">
        The concept behind this piece is to create a chamber that houses a private item that represents me, a
        mysterious item that I have not revealed to anyone. The design of the chamber is a rectangular
        pyramid. It is welded along three of the four sides, which allows for someone, who is intent on
        discovering the contents of the chamber, to open it, but result in a broken piece that is impossible
        to return it to its previous form.
      </p>
      <ImageGrid
        images={[
          'chamber1.jpeg',
          'chamber2.jpeg',
          'chamber_bts3.jpeg',
          'chamber_bts2.jpeg',
          'chamber_bts1.jpeg',
        ]}
      />
      <p className="sub">Copper, 2015</p>
      <h3 className="spaced">Selfie Badge</h3>
      <p className="not-spaced">
        Our assignment was to come up with a badge, for completing a specific action (similar to a Boy Scouts
        badge). For mine, I proposed a badge that is awarded to an individual who has the courage to ask a
        complete stranger to take a selfie with them. I designed a pin that looks like a stack of polaroids,
        with a silhoette in the foreground, and a swivel-mounted, swappable set of two background individuals
        (the "Stranger").
      </p>
      <ImageGrid images={['selfie.jpg', 'selfie_bts.jpeg']} />
      <p className="sub">Copper, 2015</p>
      <h3 className="spaced">Heart Trinkets</h3>
      <p className="not-spaced">
        Miscellaneous "tribal-themed," heart-shaped metal works, created mainly for practice in small metals
        crafting. One heart and one necklace piece.
      </p>
      <ImageGrid images={['hearts3.jpeg', 'hearts4.jpeg', 'hearts1.jpeg', 'hearts2.jpeg']} />
      <p className="sub">Copper, 2015</p>
    </>
  );
}
