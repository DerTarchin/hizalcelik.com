import { createContext, useContext } from 'react';

export const ProjectContext = createContext(null);

const MEDIA = '/assets/media/indie';

/** Looks up images of the current project by filename: their details and their files. */
export function useImages(names) {
  const { id, images } = useContext(ProjectContext);
  return [names].flat().map((entry) => {
    const { img: file, ...overrides } = typeof entry === 'string' ? { img: entry } : entry;
    if (!images[file]) throw new Error(`${file} is not in src/projects/${id}/images.json (run: npm run images ${id})`);
    const base = `${MEDIA}/${id}`;
    const isGif = file.endsWith('.gif');
    const isVideo = file.endsWith('.mp4');
    // A video's placeholder and lightbox picture is its first frame.
    const picture = isVideo ? file.replace('.mp4', '.jpg') : file;
    return {
      ...images[file],
      ...overrides,
      id: file.replace(/\.[^.]*$/, ''),
      full: isGif || isVideo ? `${base}/${file}` : `${base}/full/${file}`,
      large: `${base}/thumb-2x/${file}`,
      medium: `${base}/thumb/${picture}`,
      tiny: `${base}/thumb-xs/${picture}`,
      isGif,
      isVideo,
    };
  });
}

export const useProjectId = () => useContext(ProjectContext).id;

/** Whether the project is open on top of the homepage, rather than on its own page. */
export const useIsOverlay = () => Boolean(useContext(ProjectContext).overlay);
