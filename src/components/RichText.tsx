import { Link } from 'react-router-dom';

/** Plain text with links written as [words](address). */
export default function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((piece, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(piece);
    if (!link) return piece;
    return link[2].startsWith('/')
      ? <Link to={link[2]} key={i}>{link[1]}</Link>
      : <a href={link[2]} key={i}>{link[1]}</a>;
  });
}
