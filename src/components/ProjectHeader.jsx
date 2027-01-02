import { Fragment } from 'react';
import { projectSubtitle } from '@/lib/project-meta';
import { RichText, SearchLinks } from './RichText';
import { Label } from './text';

/** Title, subtitle and details of a project, all from its entry in data/directory.json. */
export function ProjectHeader({ work }) {
  const { heading = work.title, header = [], flush, unfinished } = work.page;
  const labels = [unfinished && 'Unfinished', work.ai_assisted && 'AI-assisted'].filter(Boolean);
  const subtitle = projectSubtitle(work);
  return (
    <section className="project-header" style={flush ? { marginBottom: 0 } : undefined}>
      <h1>
        {heading}
        {labels.map((label) => (
          <Fragment key={label}>
            {' '}
            <Label>{label}</Label>
          </Fragment>
        ))}
      </h1>
      {subtitle && (
        <p className="info-subtitle light">
          <RichText text={subtitle} />
        </p>
      )}
      <div className="project-info">
        {header.map((column, i) => (
          <InfoColumn key={i} column={column} spaceBefore={i > 0} />
        ))}
      </div>
    </section>
  );
}

function InfoColumn({ column, spaceBefore }) {
  return (
    <>
      {spaceBefore && ' '}
      <div className="info-block">
        {Object.entries(column).map(([label, value]) => (
          <div key={label}>
            <h5 className="info-title muted">{label}</h5>
            <p>{Array.isArray(value) ? <SearchLinks labels={value} /> : <RichText text={value} />}</p>
          </div>
        ))}
      </div>
    </>
  );
}
