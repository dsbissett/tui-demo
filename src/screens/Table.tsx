import React, {useState} from 'react';
import {Box, Text, useInput} from 'ink';

type Props = {
  onBack: () => void;
};

type Row = {
  id: number;
  name: string;
  lang: string;
  stars: string;
  license: string;
};

const DATA: Row[] = [
  {id: 1, name: 'React',      lang: 'JavaScript', stars: '228k', license: 'MIT'},
  {id: 2, name: 'Vue',        lang: 'JavaScript', stars: '208k', license: 'MIT'},
  {id: 3, name: 'Svelte',     lang: 'TypeScript', stars: '81k',  license: 'MIT'},
  {id: 4, name: 'Angular',    lang: 'TypeScript', stars: '95k',  license: 'MIT'},
  {id: 5, name: 'Solid',      lang: 'TypeScript', stars: '32k',  license: 'MIT'},
  {id: 6, name: 'Preact',     lang: 'JavaScript', stars: '36k',  license: 'MIT'},
  {id: 7, name: 'Qwik',       lang: 'TypeScript', stars: '21k',  license: 'MIT'},
  {id: 8, name: 'Ember',      lang: 'JavaScript', stars: '22k',  license: 'MIT'},
];

const COLS: {key: keyof Row; label: string; width: number; align: 'left' | 'right'}[] = [
  {key: 'id',      label: '#',       width: 4,  align: 'right'},
  {key: 'name',    label: 'Library', width: 12, align: 'left'},
  {key: 'lang',    label: 'Language', width: 12, align: 'left'},
  {key: 'stars',   label: 'Stars',   width: 8,  align: 'right'},
  {key: 'license', label: 'License', width: 9,  align: 'left'},
];

const LANG_COLORS: Record<string, string> = {
  JavaScript: 'yellow',
  TypeScript: 'blue',
};

const pad = (s: string, w: number, align: 'left' | 'right'): string =>
  align === 'right' ? s.padStart(w) : s.padEnd(w);

type CellProps = {value: string; width: number; align: 'left' | 'right'; colKey: keyof Row; selected: boolean};
const Cell: React.FC<CellProps> = ({value, width, align, colKey, selected}) => {
  const padded = pad(value, width, align);
  let color: string = selected ? 'black' : 'white';

  if (!selected && colKey === 'lang') color = LANG_COLORS[value] ?? 'white';
  if (!selected && colKey === 'stars') color = 'greenBright';
  if (!selected && colKey === 'id') color = 'gray';

  return (
    <Text
      color={color}
      backgroundColor={selected ? 'cyanBright' : undefined}
      bold={selected}
    >
      {padded}
    </Text>
  );
};

export const Table: React.FC<Props> = ({onBack}) => {
  const [selected, setSelected] = useState(0);
  const [sortCol, setSortCol] = useState<keyof Row>('id');
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = [...DATA].sort((a, b) => {
    const av = String(a[sortCol]);
    const bv = String(b[sortCol]);
    const cmp = isNaN(Number(av)) ? av.localeCompare(bv) : Number(av) - Number(bv);
    return sortAsc ? cmp : -cmp;
  });

  useInput((input, key) => {
    if (key.escape || key.leftArrow) { onBack(); return; }
    if (key.upArrow) setSelected(s => Math.max(0, s - 1));
    if (key.downArrow) setSelected(s => Math.min(DATA.length - 1, s + 1));
    if (input === 's') { setSortCol('stars'); setSortAsc(c => sortCol !== 'stars' ? true : !c); }
    if (input === 'n') { setSortCol('name'); setSortAsc(c => sortCol !== 'name' ? true : !c); }
    if (input === 'l') { setSortCol('lang'); setSortAsc(c => sortCol !== 'lang' ? true : !c); }
    if (input === 'i') { setSortCol('id'); setSortAsc(c => sortCol !== 'id' ? true : !c); }
  });

  const SEP = ' │ ';

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyanBright">
          ── Table Demo ────────────────────────────────────────
        </Text>
      </Box>

      <Box flexDirection="column" borderStyle="round" borderColor="cyan">
        {/* Header */}
        <Box paddingX={1} backgroundColor="cyan">
          {COLS.map((col, i) => (
            <React.Fragment key={col.key}>
              <Text color="black" bold>
                {pad(col.label + (sortCol === col.key ? (sortAsc ? ' ↑' : ' ↓') : ''), col.width, col.align)}
              </Text>
              {i < COLS.length - 1 && <Text color="black"> │ </Text>}
            </React.Fragment>
          ))}
        </Box>

        {/* Separator */}
        <Box paddingX={1}>
          <Text color="cyan">
            {COLS.map((c, i) => '─'.repeat(c.width) + (i < COLS.length - 1 ? '─┼─' : '')).join('')}
          </Text>
        </Box>

        {/* Rows */}
        {sorted.map((row, rowIdx) => {
          const isSelected = rowIdx === selected;
          return (
            <Box key={row.id} paddingX={1} backgroundColor={isSelected ? 'cyanBright' : undefined}>
              {COLS.map((col, i) => (
                <React.Fragment key={col.key}>
                  <Cell
                    value={String(row[col.key])}
                    width={col.width}
                    align={col.align}
                    colKey={col.key}
                    selected={isSelected}
                  />
                  {i < COLS.length - 1 && (
                    <Text color={isSelected ? 'black' : 'gray'} backgroundColor={isSelected ? 'cyanBright' : undefined}>
                      {SEP}
                    </Text>
                  )}
                </React.Fragment>
              ))}
            </Box>
          );
        })}
      </Box>

      <Box marginTop={1} gap={3}>
        <Text color="gray" dimColor>↑↓ navigate</Text>
        <Text color="gray" dimColor>[i]d  [n]ame  [l]ang  [s]tars  sort</Text>
        <Text color="gray" dimColor>ESC back</Text>
      </Box>
    </Box>
  );
};
