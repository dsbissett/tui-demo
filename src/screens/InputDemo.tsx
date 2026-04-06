import React, {useState} from 'react';
import {Box, Text, useInput} from 'ink';

type Props = {
  onBack: () => void;
};

type Field = 'name' | 'email' | 'message';
const FIELDS: Field[] = ['name', 'email', 'message'];

const FIELD_LABELS: Record<Field, string> = {
  name:    'Name    ',
  email:   'Email   ',
  message: 'Message ',
};

export const InputDemo: React.FC<Props> = ({onBack}) => {
  const [focused, setFocused] = useState<Field>('name');
  const [values, setValues] = useState<Record<Field, string>>({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  // cursor blink via state toggling — simple approach using key events
  useInput((input, key) => {
    if (key.escape) {
      onBack();
      return;
    }

    if (submitted) {
      if (key.return) {
        setSubmitted(false);
        setValues({name: '', email: '', message: ''});
        setFocused('name');
      }
      return;
    }

    if (key.tab || key.downArrow) {
      const idx = FIELDS.indexOf(focused);
      setFocused(FIELDS[(idx + 1) % FIELDS.length] ?? 'name');
      return;
    }

    if (key.upArrow) {
      const idx = FIELDS.indexOf(focused);
      setFocused(FIELDS[(idx - 1 + FIELDS.length) % FIELDS.length] ?? 'name');
      return;
    }

    if (key.return) {
      setSubmitted(true);
      return;
    }

    if (key.backspace || key.delete) {
      setValues(v => ({...v, [focused]: v[focused].slice(0, -1)}));
      return;
    }

    if (input && !key.ctrl && !key.meta) {
      setValues(v => ({...v, [focused]: v[focused] + input}));
    }
  });

  if (submitted) {
    return (
      <Box flexDirection="column" padding={1}>
        <Box marginBottom={1}>
          <Text bold color="cyanBright">
            ── Input Demo ────────────────────────────────────────
          </Text>
        </Box>
        <Box borderStyle="round" borderColor="green" flexDirection="column" padding={2} marginBottom={1}>
          <Text bold color="green">✓ Form Submitted!</Text>
          <Box marginTop={1} flexDirection="column" gap={0}>
            {FIELDS.map(f => (
              <Box key={f} gap={1}>
                <Text color="gray">{FIELD_LABELS[f]}:</Text>
                <Text color="white">{values[f] || '(empty)'}</Text>
              </Box>
            ))}
          </Box>
        </Box>
        <Text color="gray">Press Enter to reset · ESC to go back</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyanBright">
          ── Input Demo ────────────────────────────────────────
        </Text>
      </Box>

      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Text Form</Text>
        <Text color="gray" dimColor>Tab / ↑↓ to switch fields · Enter to submit</Text>
      </Box>

      <Box flexDirection="column" gap={1} marginBottom={1}>
        {FIELDS.map(field => {
          const isFocused = focused === field;
          return (
            <Box key={field} gap={1} alignItems="flex-start">
              <Text color={isFocused ? 'cyanBright' : 'gray'}>
                {isFocused ? '›' : ' '}
              </Text>
              <Box flexDirection="column">
                <Text color={isFocused ? 'cyanBright' : 'gray'} bold={isFocused}>
                  {FIELD_LABELS[field]}
                </Text>
                <Box
                  borderStyle="single"
                  borderColor={isFocused ? 'cyan' : 'gray'}
                  paddingX={1}
                  width={40}
                >
                  <Text color={isFocused ? 'white' : 'gray'}>
                    {values[field]}
                    {isFocused ? <Text color="cyan">█</Text> : ''}
                  </Text>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Key hints */}
      <Box flexDirection="column" marginBottom={1}>
        <Box gap={3}>
          <Text color="gray" dimColor>Tab / ↓  next field</Text>
          <Text color="gray" dimColor>↑  prev field</Text>
          <Text color="gray" dimColor>Enter  submit</Text>
          <Text color="gray" dimColor>ESC  back</Text>
        </Box>
      </Box>

      {/* Character map hint */}
      <Box borderStyle="round" borderColor="gray" padding={1} flexDirection="column">
        <Text bold color="yellow">Tip</Text>
        <Text color="gray">This demo captures raw keystrokes via useInput().</Text>
        <Text color="gray">Backspace deletes the last character.</Text>
      </Box>

      <Box marginTop={1} borderStyle="single" borderColor="gray" paddingX={1}>
        <Text color="gray">ESC to go back</Text>
      </Box>
    </Box>
  );
};
