import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store';

interface Station {
  name: string;
  url: string;
}

const PRESETS = [
  { key: 'lofi', label: 'Lo-Fi', tag: 'lofi' },
  { key: 'ambient', label: 'Ambient', tag: 'ambient' },
  { key: 'classical', label: 'Classical', tag: 'classical' }
] as const;

type PresetKey = (typeof PRESETS)[number]['key'];

const API = (tag: string) =>
  `https://de1.api.radio-browser.info/json/stations/bytag/${tag}?limit=5&hidebroken=true`;

/**
 * Optional Focus Radio. OFF by default, never autoplays.
 * Streams come from the free Radio Browser API over HTTPS and play in a plain <audio> element.
 */
export default function FocusRadio() {
  const { online } = useStore();
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<PresetKey>('lofi');
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [volume, setVolume] = useState(0.5);
  const [stationName, setStationName] = useState('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cache = useRef<Record<string, Station[]>>({});

  /* the phone header button opens the same player */
  useEffect(() => {
    const toggle = () => setOpen((v) => !v);
    window.addEventListener('paulie:radio-toggle', toggle);
    return () => window.removeEventListener('paulie:radio-toggle', toggle);
  }, []);

  /* volume */
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  /* never keep playing when the connection drops */
  useEffect(() => {
    if (!online && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [online]);

  const loadStations = useCallback(async (key: PresetKey): Promise<Station[]> => {
    if (key === "classical") {
      return [
        { name: "Radio Swiss Classic", url: "https://stream.srg-ssr.ch/srgssr/rsc_de/mp3/128" },
        { name: "Radio Swiss Classic (alt)", url: "https://stream.srg-ssr.ch/srgssr/rsc_fr/mp3/128" }
      ];
    }
    if (cache.current[key]) return cache.current[key];
    const presetDef = PRESETS.find((p) => p.key === key);
    if (!presetDef) return [];

    setLoading(true);
    setError('');
    try {
      const res = await fetch(API(presetDef.tag), { headers: { accept: 'application/json' } });
      if (!res.ok) throw new Error(`Radio Browser returned ${res.status}`);

      const raw = (await res.json()) as { name?: string; url?: string }[];
      const list: Station[] = (Array.isArray(raw) ? raw : [])
        .filter((s) => typeof s.url === 'string' && s.url.startsWith('https://'))
        .slice(0, 5)
        .map((s) => ({ name: (s.name ?? 'Station').trim(), url: s.url as string }));

      if (list.length === 0) throw new Error('No HTTPS stream available right now');

      cache.current[key] = list;
      return list;
    } catch (err) {
      setError((err as Error).message || 'Could not load stations');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const play = useCallback(
    async (key: PresetKey) => {
      if (!navigator.onLine) {
        setError('Radio requires internet');
        return;
      }
      const list = await loadStations(key);
      if (list.length === 0) return;

      const audio = audioRef.current;
      if (!audio) return;

      audio.src = list[0].url;
      audio.volume = volume;
      setStationName(list[0].name);
      try {
        await audio.play();
        setPlaying(true);
        setError('');
      } catch {
        setError('This stream could not start. Try another station.');
        setPlaying(false);
      }
    },
    [loadStations, volume]
  );

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    void play(preset);
  };

  const switchPreset = (key: PresetKey) => {
    setPreset(key);
    setError('');
    if (playing) {
      const audio = audioRef.current;
      if (audio) audio.pause();
      setPlaying(false);
      void play(key);
    }
  };

  return (
    <>
      <audio ref={audioRef} preload="none" />

      {!open && (
        <button className="radio-fab" style={{ display: "none" }} onClick={() => setOpen(true)} aria-label="Open Focus Radio">
          <span aria-hidden="true">🎧</span>
          <span>Focus Radio</span>
        </button>
      )}

      {open && (
        <section className="radio-panel" style={{ position: "fixed", left: "auto", right: "20px", bottom: "20px", transform: "none", margin: 0, zIndex: 60 }} aria-label="Focus Radio">
          <div className="radio-head">
            <strong>
              <span aria-hidden="true">🎧</span> Focus Radio
            </strong>
            <button
              className="radio-close"
              onClick={() => setOpen(false)}
              aria-label="Close Focus Radio"
            >
              ✕
            </button>
          </div>

          <div className="radio-stations" role="group" aria-label="Station">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                className={`radio-station ${preset === p.key ? 'active' : ''}`}
                onClick={() => switchPreset(p.key)}
                aria-pressed={preset === p.key}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="radio-controls">
            <button
              className="radio-play"
              onClick={togglePlay}
              disabled={!online || loading}
              aria-label={playing ? 'Pause radio' : 'Play radio'}
            >
              {loading ? '…' : playing ? '❚❚' : '▶'}
            </button>

            <label className="radio-volume">
              <span className="sr-only">Volume</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Volume"
              />
            </label>
          </div>

          <p className="radio-status">
            {!online
              ? 'Radio requires internet'
              : error
                ? error
                : playing
                  ? `Playing · ${stationName}`
                  : 'Off · tap play to start'}
          </p>

          <p className="radio-note">
            Optional ambience for focus. Streams come from the free Radio Browser directory and may
            change without notice.
          </p>
        </section>
      )}
    </>
  );
}
