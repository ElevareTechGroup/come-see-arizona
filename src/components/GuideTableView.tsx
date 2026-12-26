import RichText from './RichText';
import type { GuideTable } from '../data/movingGuide';

export default function GuideTableView({ table }: { table: GuideTable }) {
  const [, ...rest] = table.columns;
  return (
    <table className={'trail-table place-table move-table move-table-' + table.columns.length}>
      <caption>{table.caption}</caption>
      <thead>
        <tr>{table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
      </thead>
      <tbody>
        {table.rows.map(([first, ...cells]) => (
          <tr key={first}>
            <th scope="row"><RichText text={first} /></th>
            {cells.map((cell, i) => <td data-label={rest[i]} key={rest[i]}><RichText text={cell} /></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
