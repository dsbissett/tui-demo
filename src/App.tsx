import React, {useState} from 'react';
import {Box, Text, useInput, useApp} from 'ink';
import {TextStyles} from './screens/TextStyles.js';
import {Layout} from './screens/Layout.js';
import {Spinners} from './screens/Spinners.js';
import {InputDemo} from './screens/InputDemo.js';
import {Table} from './screens/Table.js';
import {Timer} from './screens/Timer.js';

type Screen =
  | 'menu'
  | 'text-styles'
  | 'layout'
  | 'spinners'
  | 'input'
  | 'table'
  | 'timer';

type MenuItem = {
  id: Screen;
  label: string;
  description: string;
  icon: string;
  color: string;
};

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'text-styles',
    label: 'Text Styles',
    description: 'Colors, backgrounds, bold, italic, underline, strikethrough',
    icon: '✦',
    color: 'magentaBright',
  },
  {
    id: 'layout',
    label: 'Layout & Borders',
    description: 'Flexbox, border styles, padding, margin, alignment',
    icon: '▤',
    color: 'yellowBright',
  },
  {
    id: 'spinners',
    label: 'Spinners & Progress',
    description: 'Animated spinners, progress bars, step indicators',
    icon: '◎',
    color: 'cyanBright',
  },
  {
    id: 'input',
    label: 'Text Input',
    description: 'Keyboard capture, form fields, cursor, validation',
    icon: '⌨',
    color: 'greenBright',
  },
  {
    id: 'table',
    label: 'Table View',
    description: 'Sortable table with row selection and keyboard navigation',
    icon: '⊞',
    color: 'blueBright',
  },
  {
    id: 'timer',
    label: 'Live Updates',
    description: 'Stopwatch, countdown timer, real-time system clock',
    icon: '⏱',
    color: 'redBright',
  },
];

const LOGO = [
  '  ╔══════════════════════════════════╗',
  '  ║  ink TUI Demo — by Drake Bissett ║',
  '  ╚══════════════════════════════════╝',
];

const Menu: React.FC<{onSelect: (id: Screen) => void}> = ({onSelect}) => {
  const {exit} = useApp();
  const [cursor, setCursor] = useState(0);

  useInput((input, key) => {
    if (key.upArrow) setCursor(c => (c - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
    if (key.downArrow) setCursor(c => (c + 1) % MENU_ITEMS.length);
    if (key.return) {
      const item = MENU_ITEMS[cursor];
      if (item) onSelect(item.id);
    }
    if (input === 'q' || (key.ctrl && input === 'c')) {
      process.stdout.write('\x1b[2J\x1b[H');
      exit();
    }

    // Number shortcuts
    const n = parseInt(input, 10);
    if (!isNaN(n) && n >= 1 && n <= MENU_ITEMS.length) {
      const item = MENU_ITEMS[n - 1];
      if (item) onSelect(item.id);
    }
  });

  return (
    <Box flexDirection="column" padding={1}>
      {/* Logo */}
      <Box flexDirection="column" marginBottom={1}>
        {LOGO.map((line, i) => (
          <Text key={i} bold color="cyanBright">{line}</Text>
        ))}
      </Box>

      {/* Subtitle */}
      <Box marginBottom={1} paddingX={2}>
        <Text color="gray">
          A showcase of what's possible with{' '}
          <Text bold color="cyan">ink</Text>
          {' '}— React for the terminal
        </Text>
      </Box>

      {/* Menu items */}
      <Box flexDirection="column" marginBottom={1}>
        {MENU_ITEMS.map((item, i) => {
          const isSelected = i === cursor;
          return (
            <Box
              key={item.id}
              paddingX={2}
              paddingY={0}
              backgroundColor={isSelected ? 'cyan' : undefined}
            >
              <Box width={3}>
                <Text
                  color={isSelected ? 'black' : 'gray'}
                  backgroundColor={isSelected ? 'cyan' : undefined}
                >
                  {i + 1}.
                </Text>
              </Box>
              <Box width={3}>
                <Text
                  color={isSelected ? 'black' : item.color}
                  backgroundColor={isSelected ? 'cyan' : undefined}
                >
                  {item.icon}
                </Text>
              </Box>
              <Box width={22}>
                <Text
                  bold={isSelected}
                  color={isSelected ? 'black' : 'white'}
                  backgroundColor={isSelected ? 'cyan' : undefined}
                >
                  {item.label}
                </Text>
              </Box>
              <Text
                color={isSelected ? 'black' : 'gray'}
                dimColor={!isSelected}
                backgroundColor={isSelected ? 'cyan' : undefined}
              >
                {item.description}
              </Text>
            </Box>
          );
        })}
      </Box>

      {/* Footer */}
      <Box paddingX={2} gap={3} borderStyle="single" borderColor="gray" marginX={1}>
        <Text color="gray">↑↓ navigate</Text>
        <Text color="gray">Enter select</Text>
        <Text color="gray">1-6 shortcut</Text>
        <Text color="gray">Q quit</Text>
      </Box>
    </Box>
  );
};

export const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('menu');
  const back = () => setScreen('menu');

  switch (screen) {
    case 'text-styles': return <TextStyles onBack={back} />;
    case 'layout':      return <Layout onBack={back} />;
    case 'spinners':    return <Spinners onBack={back} />;
    case 'input':       return <InputDemo onBack={back} />;
    case 'table':       return <Table onBack={back} />;
    case 'timer':       return <Timer onBack={back} />;
    default:            return <Menu onSelect={setScreen} />;
  }
};
