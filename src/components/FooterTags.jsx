import { projectTags } from '@/lib/project-meta';

export function FooterTags({ work }) {
  return (
    <div className="spaced">
      <div className="footer-tags">
        {projectTags(work).map((tag, i) => (
          <a key={i} href={`/search/?k=${tag.toLowerCase()}/`}>
            {tag}
          </a>
        ))}
      </div>
    </div>
  );
}
