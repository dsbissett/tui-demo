import React from 'react';
import {Box, Text, useInput} from 'ink';

type Props = {
  onBack: () => void;
};

export const TextStyles: React.FC<Props> = ({onBack}) => {
  useInput((_, key) => {
    if (key.escape || key.leftArrow) {
      onBack();
    }
  });

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyanBright">
          ── Text Styles Demo ──────────────────────────────────
        </Text>
      </Box>

      {/* Colors */}
      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Colors</Text>
        <Box marginTop={1} gap={2}>
          <Text color="red">red</Text>
          <Text color="green">green</Text>
          <Text color="yellow">yellow</Text>
          <Text color="blue">blue</Text>
          <Text color="magenta">magenta</Text>
          <Text color="cyan">cyan</Text>
          <Text color="white">white</Text>
          <Text color="gray">gray</Text>
        </Box>
        <Box gap={2} marginTop={1}>
          <Text color="redBright">redBright</Text>
          <Text color="greenBright">greenBright</Text>
          <Text color="yellowBright">yellowBright</Text>
          <Text color="blueBright">blueBright</Text>
          <Text color="magentaBright">magentaBright</Text>
          <Text color="cyanBright">cyanBright</Text>
        </Box>
        <Box gap={2} marginTop={1}>
          <Text color="#FF6B6B">hex #FF6B6B</Text>
          <Text color="#4ECDC4">hex #4ECDC4</Text>
          <Text color="rgb(255,165,0)">rgb(255,165,0)</Text>
        </Box>
      </Box>

      {/* Background Colors */}
      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Background Colors</Text>
        <Box marginTop={1} gap={1}>
          <Text backgroundColor="red" color="white"> red </Text>
          <Text backgroundColor="green" color="black"> green </Text>
          <Text backgroundColor="yellow" color="black"> yellow </Text>
          <Text backgroundColor="blue" color="white"> blue </Text>
          <Text backgroundColor="magenta" color="white"> magenta </Text>
          <Text backgroundColor="cyan" color="black"> cyan </Text>
          <Text backgroundColor="#FF6B6B" color="white"> #FF6B6B </Text>
        </Box>
      </Box>

      {/* Modifiers */}
      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Text Modifiers</Text>
        <Box marginTop={1} gap={3}>
          <Text bold>bold</Text>
          <Text italic>italic</Text>
          <Text underline>underline</Text>
          <Text strikethrough>strikethrough</Text>
          <Text dimColor>dimColor</Text>
          <Text inverse>inverse</Text>
        </Box>
        <Box marginTop={1} gap={2}>
          <Text bold italic color="cyan">bold + italic</Text>
          <Text bold underline color="yellow">bold + underline</Text>
          <Text bold color="magenta" backgroundColor="black"> bold on black </Text>
        </Box>
      </Box>

      <Box marginTop={1} borderStyle="single" borderColor="gray" paddingX={1}>
        <Text color="gray">ESC / ← to go back</Text>
      </Box>
    </Box>
  );
};
