import img1 from './images/img1.png';
import img2 from './images/img2.png';
import img3 from './images/img3.png';
import img4 from './images/img4.png';

export const images = [img1, img2, img3, img4] as const;

/** Local image resolved by Vite with correct base path for GitHub Pages. */
export function getImage(index = 0): string {
  const i = ((index % images.length) + images.length) % images.length;
  return images[i];
}
