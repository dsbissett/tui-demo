import React, {useState, useEffect} from 'react';
import {Box, Text, useInput} from 'ink';

type Props = {
  onBack: () => void;
};

const SPINNER_FRAMES: Record<string, string[]> = {
  dots:    ['⠋','⠙','⠹','⠸','⠼','⠴','⠦','⠧','⠇','⠏'],
  line:    ['─','\\','|','/'],
  arc:     ['◜','◠','◝','◞','◡','◟'],
  bounce:  ['⠁','⠂','⠄','⠂'],
  clock:   ['🕛','🕐','🕑','🕒','🕓','🕔','🕕','🕖','🕗','🕘','🕙','🕚'],
  arrows:  ['←','↖','↑','↗','→','↘','↓','↙'],
  star:    ['✶','✸','✹','✺','✹','✷'],
  hearts:  ['💛','💙','💜','💚','❤️ '],
};

const SPINNER_COLORS: Record<string, string> = {
  dots:   'cyan',
  line:   'green',
  arc:    'magenta',
  bounce: 'yellow',
  clock:  'white',
  arrows: 'blue',
  star:   'yellowBright',
  hearts: 'red',
};

type UseSpinnerResult = {frame: string};

const useSpinner = (frames: string[], interval = 80): UseSpinnerResult => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % frames.length), interval);
    return () => clearInterval(t);
  }, [frames, interval]);
  return {frame: frames[idx] ?? frames[0] ?? ''};
};

type SpinnerRowProps = {name: string; frames: string[]; color: string; label: string};
const SpinnerRow: React.FC<SpinnerRowProps> = ({name, frames, color, label}) => {
  const {frame} = useSpinner(frames, name === 'clock' ? 150 : name === 'hearts' ? 300 : 80);
  return (
    <Box gap={1}>
      <Text color={color}>{frame}</Text>
      <Text color="gray">{label}</Text>
    </Box>
  );
};

type ProgressBarProps = {progress: number; width?: number; color?: string};
const ProgressBar: React.FC<ProgressBarProps> = ({progress, width = 30, color = 'green'}) => {
  const filled = Math.round((progress / 100) * width);
  const empty = width - filled;
  return (
    <Box>
      <Text color="gray">[</Text>
      <Text color={color}>{'█'.repeat(filled)}</Text>
      <Text color="gray">{'░'.repeat(empty)}</Text>
      <Text color="gray">]</Text>
      <Text color="white"> {String(progress).padStart(3)}%</Text>
    </Box>
  );
};

export const Spinners: React.FC<Props> = ({onBack}) => {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setProgress(p => p >= 100 ? 0 : p + 2);
    }, 60);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setStep(s => (s + 1) % 4);
    }, 800);
    return () => clearInterval(t);
  }, []);

  useInput((_, key) => {
    if (key.escape || key.leftArrow) onBack();
  });

  const stages = ['Installing packages', 'Compiling sources', 'Linking binaries', 'Done!'];
  const stageColors = ['cyan', 'yellow', 'magenta', 'green'];

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyanBright">
          ── Spinners &amp; Progress Demo ───────────────────────────
        </Text>
      </Box>

      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Spinner Styles</Text>
        <Box marginTop={1} flexDirection="column" gap={0}>
          {Object.entries(SPINNER_FRAMES).map(([name, frames]) => (
            <SpinnerRow
              key={name}
              name={name}
              frames={frames}
              color={SPINNER_COLORS[name] ?? 'white'}
              label={name}
            />
          ))}
        </Box>
      </Box>

      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Progress Bars</Text>
        <Box marginTop={1} flexDirection="column" gap={1}>
          <Box gap={2} alignItems="center">
            <ProgressBar progress={progress} color="green" />
            <Text color="gray">continuous</Text>
          </Box>
          <Box gap={2} alignItems="center">
            <ProgressBar progress={Math.min(100, progress * 1.5)} color="cyan" width={20} />
            <Text color="gray">faster (20 wide)</Text>
          </Box>
          <Box gap={2} alignItems="center">
            <ProgressBar progress={Math.max(0, 100 - progress)} color="magenta" />
            <Text color="gray">reverse</Text>
          </Box>
        </Box>
      </Box>

      <Box marginBottom={1} flexDirection="column">
        <Text bold underline color="white">Step Progress</Text>
        <Box marginTop={1} flexDirection="column">
          {stages.map((label, i) => (
            <Box key={label} gap={2}>
              <Text color={i < step ? 'green' : i === step ? (stageColors[i] ?? 'white') : 'gray'}>
                {i < step ? '✓' : i === step ? '›' : '○'}
              </Text>
              <Text color={i < step ? 'green' : i === step ? (stageColors[i] ?? 'white') : 'gray'}>
                {label}
              </Text>
            </Box>
          ))}
        </Box>
      </Box>

      <Box marginTop={1} borderStyle="single" borderColor="gray" paddingX={1}>
        <Text color="gray">ESC / ← to go back</Text>
      </Box>
    </Box>
  );
};
