import { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import { SAMPLE_INPUTS, type SampleInputItem } from '../data/sublatency';
import type { EdgeInputType } from '../engine/edgeRuntime';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface VisionTelemetryPreset {
  id: string;
  label: string;
  payload: string;
}

const VISION_TELEMETRY_PRESETS: VisionTelemetryPreset[] = [
  {
    id: 'telemetry-crop',
    label: 'Crop / Leaf Anomaly Telemetry',
    payload: JSON.stringify({
      sensor: 'edge_cam_01',
      signalType: 'crop_anomaly',
      cropAnomaly: true,
      leafCondition: 'early leaf spot lesion pattern',
    }),
  },
  {
    id: 'telemetry-obstacle',
    label: 'Obstacle 1.2m Telemetry',
    payload: JSON.stringify({
      sensor: 'front_stereo_02',
      signalType: 'obstacle_detection',
      obstacleDetected: true,
      obstacleDistanceMeters: 1.2,
    }),
  },
  {
    id: 'telemetry-engine',
    label: 'Engine Temp 108°C Telemetry',
    payload: JSON.stringify({
      sensor: 'thermal_bay_01',
      signalType: 'engine_temperature',
      engineTemperatureC: 108,
      overheating: true,
    }),
  },
];

interface SampleInputChipsProps {
  selectedSampleId: string | null;
  inputValue: string;
  inputType: EdgeInputType;
  onSelectSample: (sample: SampleInputItem) => void;
  onSelectInputType: (type: EdgeInputType) => void;
  onInputChange: (value: string) => void;
  onRunSimulation: (override?: { value?: string; inputType?: EdgeInputType }) => void;
  isRunning: boolean;
  isLocalMode: boolean;
}

export function SampleInputChips({
  selectedSampleId,
  inputValue,
  inputType,
  onSelectSample,
  onSelectInputType,
  onInputChange,
  onRunSimulation,
  isRunning,
  isLocalMode,
}: SampleInputChipsProps) {
  const [isListening, setIsListening] = useState(false);
  const [micStatus, setMicStatus] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup failure
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  const getSpeechRecognitionCtor = (): SpeechRecognitionConstructor | null => {
    if (typeof window === 'undefined') return null;
    const w = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    setIsListening(false);
  };

  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
      setMicStatus('Speech recognition stopped.');
      return;
    }

    setMicError(null);
    setMicStatus(null);

    const RecognitionCtor = getSpeechRecognitionCtor();
    if (!RecognitionCtor) {
      setMicError(
        'Browser SpeechRecognition is not supported in this browser. Manual text and telemetry inference remain 100% functional offline.',
      );
      return;
    }

    try {
      const recognition = new RecognitionCtor();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setIsListening(true);
        setMicError(null);
        setMicStatus(
          isLocalMode
            ? 'Listening... Recognized speech will run directly on the Local Browser Edge Engine.'
            : 'Listening... Speak a command to transcribe into the input.',
        );
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        const transcripts: string[] = [];
        let hasFinal = false;

        for (let i = 0; i < event.results.length; i += 1) {
          const result = event.results[i];
          if (result?.[0]?.transcript) {
            transcripts.push(result[0].transcript);
          }
          if (result?.isFinal) {
            hasFinal = true;
          }
        }

        const combined = transcripts.join(' ').trim();
        if (!combined) return;

        onSelectInputType('voice');
        onInputChange(combined);

        if (hasFinal) {
          setMicStatus(`Transcribed voice command: "${combined}"`);
          onRunSimulation({ value: combined, inputType: 'voice' });
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        setIsListening(false);
        const code = event?.error ?? 'unknown';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setMicError(
            'Microphone permission was denied. Allow mic access in browser settings or use manual text input offline.',
          );
        } else if (code === 'network') {
          setMicError(
            'This browser’s SpeechRecognition engine requires an active speech service connection and cannot run offline here. Type a command manually to run local inference offline.',
          );
        } else if (code === 'no-speech') {
          setMicError('No speech was detected. Try speaking closer to your microphone.');
        } else if (code === 'audio-capture') {
          setMicError('No microphone input device was detected.');
        } else {
          setMicError(
            `Speech recognition unavailable (${code}). Manual text-based local inference remains available offline.`,
          );
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      setMicError(
        'Could not start browser SpeechRecognition. Use manual text input for guaranteed offline local inference.',
      );
    }
  };

  const handleSelectTelemetryPreset = (preset: VisionTelemetryPreset) => {
    onSelectInputType('vision');
    onInputChange(preset.payload);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="block text-xs font-medium text-[#52525B]">
            Multimodal Sample Inputs
          </span>

          <div className="inline-flex items-center gap-1 p-0.5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg">
            <button
              type="button"
              onClick={() => onSelectInputType('text')}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer ${
                inputType === 'text' || inputType === 'voice'
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-[#52525B] hover:text-[#0A0A0A]'
              }`}
            >
              Text / Voice
            </button>
            <button
              type="button"
              onClick={() => onSelectInputType('vision')}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer ${
                inputType === 'vision'
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-[#52525B] hover:text-[#0A0A0A]'
              }`}
            >
              Vision Telemetry
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {SAMPLE_INPUTS.map((sample) => {
            const isActive = selectedSampleId === sample.id && inputValue === sample.prompt;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => onSelectSample(sample)}
                className={`text-left p-3 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                  isActive
                    ? 'bg-[#F3F4F6] border-[#0A0A0A] text-[#0A0A0A]'
                    : 'bg-white border-[#E5E7EB] text-[#52525B] hover:bg-[#F9FAFB] hover:border-[#D4D4D8]'
                }`}
              >
                <span className="block font-mono text-[11px] font-medium text-[#0A0A0A] tracking-tight">
                  {sample.category}
                </span>
                <span className="mt-1 block text-xs text-[#52525B] line-clamp-2 leading-snug">
                  “{sample.prompt}”
                </span>
              </button>
            );
          })}
        </div>

        {inputType === 'vision' && (
          <div className="pt-1 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-[#52525B]">
                Structured Vision Telemetry Presets (rule-based telemetry, no browser CV model):
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {VISION_TELEMETRY_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectTelemetryPreset(preset)}
                  className={`px-2.5 py-1.5 text-[11px] font-mono rounded-md border transition-colors cursor-pointer ${
                    inputValue === preset.payload
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-[#FAFAFA] text-[#0A0A0A] border-[#E5E7EB] hover:border-[#0A0A0A]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onRunSimulation();
        }}
        className="flex flex-col sm:flex-row gap-2.5"
      >
        <label htmlFor="simulator-custom-input" className="sr-only">
          Agent prompt or structured telemetry payload
        </label>
        <input
          id="simulator-custom-input"
          type="text"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={
            inputType === 'vision'
              ? 'Enter structured JSON telemetry (e.g. {"cropAnomaly": true})...'
              : 'Enter agent command, voice transcript, or telemetry instruction...'
          }
          className="flex-1 min-w-0 px-3.5 py-2.5 text-sm text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-lg placeholder:text-[#71717A] focus:outline-none focus:border-[#0A0A0A] transition-colors"
        />

        <button
          type="button"
          onClick={handleToggleMic}
          aria-pressed={isListening}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
            isListening
              ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
              : 'bg-white text-[#0A0A0A] border-[#E5E7EB] hover:border-[#0A0A0A] hover:bg-[#FAFAFA]'
          }`}
        >
          {isListening ? (
            <>
              <Square className="w-3 h-3 fill-current" />
              <span>Stop Listening</span>
            </>
          ) : (
            <span>🎙️ Speak (Offline Mic)</span>
          )}
        </button>

        <button
          type="submit"
          disabled={!inputValue.trim() || isRunning}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0A0A0A] rounded-lg hover:bg-[#27272A] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{isRunning ? 'Executing...' : 'Run Inference'}</span>
        </button>
      </form>

      <div className="space-y-1">
        {micStatus && !micError && (
          <p className="text-xs font-mono text-[#0A0A0A]" role="status">
            {micStatus}
          </p>
        )}
        {micError && (
          <p className="text-xs text-[#0A0A0A] bg-[#FAFAFA] border border-[#E5E7EB] rounded-md px-3 py-2" role="alert">
            {micError}
          </p>
        )}
        <p className="text-[11px] text-[#71717A]">
          Offline SpeechRecognition availability depends on browser and OS voice packs; text commands and structured telemetry always execute locally offline.
        </p>
      </div>
    </div>
  );
}
