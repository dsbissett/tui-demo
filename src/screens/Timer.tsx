import React, {useState, useEffect, useCallback} from 'react';
import {Box, Text, useInput} from 'ink';

type Props = {
  onBack: () => void;
};

const fmt2 = (n: number) => String(n).padStart(2, '0');
const fmt3 = (n: number) => String(n).padStart(3, '0');

type LapEntry = {n: number; ms: number; split: number};

const msToHMS = (ms: number) => ({
  h:   Math.floor(ms / 3_600_000),
  m:   Math.floor((ms % 3_600_000) / 60_000),
  s:   Math.floor((ms % 60_000) / 1_000),
  cs:  Math.floor((ms % 1_000) / 10),
});

const BAR_CHARS = ['▏','▎','▍','▌','▋','▊','▉','█'];

const BarChart: React.FC<{laps: LapEntry[]}> = ({laps}) => {
  if (laps.length === 0) return <Text color="gray">(no laps yet)</Text>;
  const max = Math.max(...laps.map(l => l.ms));
  return (
    <Box flexDirection="column">
      {laps.slice(-6).map(lap => {
        const ratio = max > 0 ? lap.ms / max : 0;
        const totalCols = 24;
        const filled = Math.floor(ratio * totalCols);
        const partial = Math.floor((ratio * totalCols - filled) * 8);
        const bar =
          '█'.repeat(filled) +
          (filled < totalCols && partial > 0 ? (BAR_CHARS[partial - 1] ?? '') : '') +
          '░'.repeat(Math.max(0, totalCols - filled - (partial > 0 ? 1 : 0)));
        const color = lap.ms === max ? 'red' : lap.ms === Math.min(...laps.map(l => l.ms)) ? 'green' : 'cyan';
        return (
          <Box key={lap.n} gap={1}>
            <Text color="gray">{fmt2(lap.n)}│</Text>
            <Text color={color}>{bar}</Text>
            <Text color="gray">{(lap.ms / 1000).toFixed(2)}s</Text>
          </Box>
        );
      })}
    </Box>
  );
};

export const Timer: React.FC<Props> = ({onBack}) => {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [lastLapTime, setLastLapTime] = useState(0);
  const [laps, setLaps] = useState<LapEntry[]>([]);
  const [countdown, setCountdown] = useState(10);
  const [countdownRunning, setCountdownRunning] = useState(false);

  // Stopwatch tick
  useEffect(() => {
    if (!running || startTime === null) return;
    const id = setInterval(() => {
      setElapsed(Date.now() - startTime);
    }, 10);
    return () => clearInterval(id);
  }, [running, startTime]);

  // Countdown tick
  useEffect(() => {
    if (!countdownRunning || countdown <= 0) return;
    const id = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { setCountdownRunning(false); return 0; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [countdownRunning, countdown]);

  const toggle = useCallback(() => {
    if (running) {
      setRunning(false);
      setStartTime(null);
    } else {
      const now = Date.now();
      setStartTime(now - elapsed);
      setRunning(true);
    }
  }, [running, elapsed]);

  const lap = useCallback(() => {
    if (!running) return;
    const split = elapsed - lastLapTime;
    setLaps(ls => [...ls, {n: ls.length + 1, ms: split, split}]);
    setLastLapTime(elapsed);
  }, [running, elapsed, lastLapTime]);

  const reset = useCallback(() => {
    setRunning(false);
    setStartTime(null);
    setElapsed(0);
    setLastLapTime(0);
    setLaps([]);
  }, []);

  const resetCountdown = useCallback(() => {
    setCountdownRunning(false);
    setCountdown(10);
  }, []);

  useInput((input, key) => {
    if (key.escape || key.leftArrow) { onBack(); return; }
    if (input === ' ') toggle();
    if (input === 'l') lap();
    if (input === 'r') reset();
    if (input === 'c') setCountdownRunning(r => !r);
    if (input === 'x') resetCountdown();
  });

  const {h, m, s, cs} = msToHMS(elapsed);
  const countdownColor = countdown === 0 ? 'red' : countdown <= 3 ? 'yellow' : 'green';

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyanBright">
          ── Live Updates &amp; Timer Demo ───────────────────────────
        </Text>
      </Box>

      <Box gap={3} marginBottom={1} alignItems="flex-start">
        {/* Stopwatch */}
        <Box borderStyle="round" borderColor="cyan" flexDirection="column" padding={1} width={34}>
          <Text bold color="cyan">Stopwatch</Text>
          <Box marginTop={1}>
            <Text bold color="white">
              {fmt2(h)}:{fmt2(m)}:{fmt2(s)}
            </Text>
            <Text color="gray">.{fmt2(cs)}</Text>
          </Box>
          <Box marginTop={1} gap={2}>
            <Text color={running ? 'yellow' : 'green'}>
              [{running ? '■ STOP' : '▶ START'}]
            </Text>
            {running && <Text color="magenta">[L LAP]</Text>}
            <Text color="gray">[R RST]</Text>
          </Box>
          {laps.length > 0 && (
            <Box marginTop={1} flexDirection="column">
              <Text color="gray" dimColor>Last lap: {(laps[laps.length-1]?.ms ?? 0 / 1000).toFixed(2)}s</Text>
              <Text color="gray" dimColor>Total laps: {laps.length}</Text>
            </Box>
          )}
        </Box>

        {/* Countdown */}
        <Box borderStyle="round" borderColor="magenta" flexDirection="column" padding={1} width={28}>
          <Text bold color="magenta">Countdown (10s)</Text>
          <Box marginTop={1}>
            <Text bold color={countdownColor}>
              {'█'.repeat(countdown)}{'░'.repeat(10 - countdown)} {fmt2(countdown)}s
            </Text>
          </Box>
          <Box marginTop={1} gap={2}>
            <Text color={countdownRunning ? 'yellow' : 'green'}>
              [C {countdownRunning ? 'PAUSE' : 'START'}]
            </Text>
            <Text color="gray">[X RST]</Text>
          </Box>
          {countdown === 0 && (
            <Box marginTop={1}>
              <Text bold color="red">⏰ TIME'S UP!</Text>
            </Box>
          )}
        </Box>
      </Box>

      {/* Lap chart */}
      <Box flexDirection="column" marginBottom={1}>
        <Text bold underline color="white">Lap Times</Text>
        <Box marginTop={1}>
          <BarChart laps={laps} />
        </Box>
      </Box>

      {/* System clock */}
      <Box flexDirection="column" marginBottom={1}>
        <Text bold underline color="white">System Clock</Text>
        <SystemClock />
      </Box>

      <Box marginTop={1} gap={3}>
        <Text color="gray" dimColor>Space start/stop</Text>
        <Text color="gray" dimColor>L lap</Text>
        <Text color="gray" dimColor>R reset</Text>
        <Text color="gray" dimColor>C countdown</Text>
        <Text color="gray" dimColor>ESC back</Text>
      </Box>
    </Box>
  );
};

const SystemClock: React.FC = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  return (
    <Box gap={2} marginTop={1}>
      <Text color="yellowBright" bold>
        {days[now.getDay()]} {months[now.getMonth()]} {now.getDate()}
      </Text>
      <Text color="cyanBright" bold>
        {fmt2(now.getHours())}:{fmt2(now.getMinutes())}:{fmt2(now.getSeconds())}
      </Text>
      <Text color="gray">{Intl.DateTimeFormat().resolvedOptions().timeZone}</Text>
    </Box>
  );
};
