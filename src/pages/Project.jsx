import { useEffect, useMemo } from 'react';
import { FooterTags } from '@/components/FooterTags';
import { Lightbox } from '@/components/Lightbox';
import { Page } from '@/components/Page';
import { ProjectContext } from '@/components/ProjectContext';
import { ProjectHeader } from '@/components/ProjectHeader';
import { loadVisible } from '@/lib/lazy';
import { openLightboxFromUrl } from '@/lib/lightbox';

/** Every project page: header, content from src/projects/<id>/index.jsx, footer tags. */
export default function Project({ project, overlay }) {
  const { id, work, Content } = project;

  useEffect(() => {
    openLightboxFromUrl();
    loadVisible();
    const timer = setTimeout(loadVisible, 50);
    return () => clearTimeout(timer);
  }, []);

  const context = useMemo(() => ({ ...project, overlay }), [project, overlay]);
  return (
    <ProjectContext value={context}>
      <Page name={id} overlay={overlay}>
        <ProjectHeader work={work} />
        <section className="project-content">
          <Content />
        </section>
        <FooterTags work={work} />
        <Lightbox />
      </Page>
    </ProjectContext>
  );
}
