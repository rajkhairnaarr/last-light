import source from '../../../CREDITS.md?raw';

export interface Credit { name: string; author: string; licence: string }

/** The asset table and library list of CREDITS.md, so the screen cannot fall out of date. */
export function parseCredits(markdown: string): { assets: Credit[]; libraries: string[] } {
  const assets: Credit[] = [];
  const libraries: string[] = [];
  let section = '';
  for (const line of markdown.split('\n')) {
    if (line.startsWith('## ')) section = line.slice(3).trim();
    else if (section === 'Assets' && line.startsWith('|')) {
      const cells = line.split('|').map((c) => c.trim());
      if (cells[1] && cells[1] !== 'Asset' && !/^-+$/.test(cells[1])) assets.push({ name: cells[1], author: cells[2], licence: cells[3] });
    } else if (section === 'Libraries' && line.startsWith('- ')) {
      libraries.push(line.slice(2).split(/\.? Copyright| https?:/)[0].replace(/ \(.*?\)/, ''));
    }
  }
  return { assets, libraries };
}

export const credits = () => parseCredits(source);
