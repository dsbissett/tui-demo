import React from 'react';
import {Box, Text, useInput} from 'ink';

type Props = {
  onBack: () => void;
};

export const Layout: React.FC<Props> = ({onBack}) => {
  useInput((_, key) => {
    if (key.escape || key.leftArrow) {
      onBack();
    }
  });

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyanBright">
          ── Layout & Borders Demo ─────────────────────────────
        </Text>
      </Box>

      {/* Border styles */}
      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Border Styles</Text>
        <Box marginTop={1} gap={2} flexWrap="wrap">
          <Box borderStyle="single" paddingX={1}>
            <Text>single</Text>
          </Box>
          <Box borderStyle="double" paddingX={1}>
            <Text>double</Text>
          </Box>
          <Box borderStyle="round" paddingX={1}>
            <Text>round</Text>
          </Box>
          <Box borderStyle="bold" paddingX={1}>
            <Text>bold</Text>
          </Box>
          <Box borderStyle="singleDouble" paddingX={1}>
            <Text>singleDouble</Text>
          </Box>
          <Box borderStyle="doubleSingle" paddingX={1}>
            <Text>doubleSingle</Text>
          </Box>
          <Box borderStyle="classic" paddingX={1}>
            <Text>classic</Text>
          </Box>
          <Box borderStyle="arrow" paddingX={1}>
            <Text>arrow</Text>
          </Box>
        </Box>
      </Box>

      {/* Colored borders */}
      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Colored Borders</Text>
        <Box marginTop={1} gap={2}>
          <Box borderStyle="round" borderColor="cyan" paddingX={1}>
            <Text color="cyan">cyan</Text>
          </Box>
          <Box borderStyle="round" borderColor="magenta" paddingX={1}>
            <Text color="magenta">magenta</Text>
          </Box>
          <Box borderStyle="round" borderColor="yellow" paddingX={1}>
            <Text color="yellow">yellow</Text>
          </Box>
          <Box borderStyle="round" borderColor="green" paddingX={1}>
            <Text color="green">green</Text>
          </Box>
          <Box borderStyle="bold" borderColor="#FF6B6B" paddingX={1}>
            <Text color="#FF6B6B">custom hex</Text>
          </Box>
        </Box>
      </Box>

      {/* Flexbox layouts */}
      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Flexbox Layouts</Text>
        <Box marginTop={1} gap={2}>
          {/* Column */}
          <Box borderStyle="round" borderColor="gray" flexDirection="column" padding={1} width={18}>
            <Text bold color="yellow">column</Text>
            <Text color="gray">Item 1</Text>
            <Text color="gray">Item 2</Text>
            <Text color="gray">Item 3</Text>
          </Box>
          {/* Row */}
          <Box borderStyle="round" borderColor="gray" flexDirection="column" padding={1} width={22}>
            <Text bold color="yellow">row</Text>
            <Box gap={1}>
              <Text color="gray">A</Text>
              <Text color="gray">B</Text>
              <Text color="gray">C</Text>
            </Box>
          </Box>
          {/* Justify */}
          <Box borderStyle="round" borderColor="gray" flexDirection="column" padding={1} width={26}>
            <Text bold color="yellow">justifyContent</Text>
            <Box justifyContent="space-between" width={22}>
              <Text color="cyan">left</Text>
              <Text color="cyan">right</Text>
            </Box>
            <Box justifyContent="center" width={22}>
              <Text color="magenta">center</Text>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Padding & Margin */}
      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Padding &amp; Margin</Text>
        <Box marginTop={1} gap={3}>
          <Box borderStyle="single" borderColor="cyan" padding={1}>
            <Text>padding=1</Text>
          </Box>
          <Box borderStyle="single" borderColor="cyan" paddingX={2}>
            <Text>paddingX=2</Text>
          </Box>
          <Box borderStyle="single" borderColor="cyan" paddingY={1} paddingX={3}>
            <Text>paddingX=3 paddingY=1</Text>
          </Box>
        </Box>
      </Box>

      <Box marginTop={1} borderStyle="single" borderColor="gray" paddingX={1}>
        <Text color="gray">ESC / ← to go back</Text>
      </Box>
    </Box>
  );
};
