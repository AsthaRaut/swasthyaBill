import { useCallback, useEffect, useRef, useState } from 'react';

// phase: -1 idle, 0 reading, 1 checking rates, 2 preparing summary, 3 done.
// The animation lasts at least ~2.4 seconds; if the server is slower, it waits on the last step.
export default function useBillScan() {
  const [bill, setBill] = useState(null);
  const [file, setFile] = useState(null); // preview info for an uploaded file
  const [phase, setPhase] = useState(-1);
  const [error, setError] = useState('');
  const runId = useRef(0);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  // Free the temporary preview URL when the file changes or the page closes.
  useEffect(() => {
    const url = file && file.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [file]);

  const run = useCallback(async (task, preview = null) => {
    const id = ++runId.current;
    clearTimers();
    setError('');
    setBill(null);
    setFile(preview);
    setPhase(0);
    timers.current = [setTimeout(() => setPhase(1), 900), setTimeout(() => setPhase(2), 1900)];

    const minWait = new Promise((resolve) => setTimeout(resolve, 2400));
    try {
      const [result] = await Promise.all([task(), minWait]);
      if (id !== runId.current) return; // a newer scan was started
      setBill(result);
      setPhase(3);
    } catch (err) {
      if (id !== runId.current) return;
      setError(err.message);
      setPhase(-1);
      setFile(null);
    } finally {
      if (id === runId.current) clearTimers();
    }
  }, []);

  const reset = useCallback(() => {
    runId.current += 1;
    clearTimers();
    setBill(null);
    setFile(null);
    setError('');
    setPhase(-1);
  }, []);

  return { bill, file, phase, error, setError, run, reset };
}
