/** A project's tile picture, or looping video, as on All Works. */
export function Thumb({ tile: { thumb, thumb_vid, title } }) {
  return (
    <>
      {thumb_vid && (
        <video
          className="b-lazy"
          autoPlay
          playsInline
          loop
          muted
          data-src={`/assets/media/thumb/${thumb_vid}`}
          poster="/assets/media/black.jpg"
        />
      )}
      <img
        className="b-lazy"
        data-src-s={`/assets/media/thumb-s/${thumb}`}
        data-src={`/assets/media/thumb/${thumb}`}
        src="/assets/media/black.jpg"
        alt={title}
      />
    </>
  );
}

/** Where a tile goes: the project's page, or another site in a new tab. */
export const tileLink = ({ id, group_id, url }) =>
  url ? { target: '_blank', href: url } : { href: `/${group_id ?? id}` };
