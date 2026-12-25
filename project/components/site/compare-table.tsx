import { Rich } from "./rich";

export type Compare = { caption: string; head: string[]; rows: string[][] };

/** A side-by-side table. On a phone each row becomes its own small list, so nothing scrolls sideways. */
export function CompareTable({ caption, head, rows }: Compare) {
  return (
    <table role="table" className="compare">
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          {head.map((h) => (
            <th key={h} role="columnheader" scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(([name, ...cells], r) => (
          <tr key={r} role="row">
            <th role="rowheader" scope="row">
              <Rich text={name} />
            </th>
            {cells.map((c, i) => (
              <td key={i} role="cell" data-label={head[i + 1]}>
                <Rich text={c} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
