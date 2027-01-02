import { Page } from '@/components/Page';
import { Thumb, tileLink } from '@/components/Thumb';
import { sortedTiles } from '@/lib/search-index';

// [[2022, tiles], [2020, tiles], …], under the latest year of each
const years = [];
for (const tile of sortedTiles.date) {
  const year = Math.floor(tile.date);
  if (years.at(-1)?.[0] !== year) years.push([year, []]);
  years.at(-1)[1].push(tile);
}

/** Everything on the site in one list, newest first. Nothing links here, and search engines skip it. */
export default function Directory() {
  return (
    <Page name="directory" className="projindex directory">
      <h2>Directory</h2>
      {years.map(([year, tiles]) => (
        <section key={year}>
          <h3 className="directory-year">{year}</h3>
          <ul>
            {tiles.map((tile) => (
              <li key={tile.key}>
                <a {...tileLink(tile)}>
                  <div className="directory-thumb">
                    <Thumb tile={tile} />
                  </div>
                  <div className="directory-text">
                    <h4>{tile.title}</h4>
                    <p>{tile.info}</p>
                    <p className="directory-tags">{tile.labels.join(', ')}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  );
}
