export type EdgeIntent =
  | 'ENGINE_DIAGNOSTICS'
  | 'CROP_ANALYSIS'
  | 'SAFETY_ALERT'
  | 'GENERAL_QUERY';

export type EdgeInputType = 'text' | 'voice' | 'vision';

export type ExecutionModeKey = 'LOCAL_EDGE' | 'CLOUD_MODE';

export interface VisionTelemetryPayload {
  sensor?: string;
  signalType?: string;
  cropAnomaly?: boolean;
  leafCondition?: string;
  surfaceAnomaly?: string;
  obstacleDetected?: boolean;
  obstacleDistanceMeters?: number;
  engineTemperatureC?: number;
  overheating?: boolean;
  notes?: string;
  [key: string]: unknown;
}

export interface EdgeRuntimeInput {
  inputType: EdgeInputType;
  text?: string;
  telemetry?: VisionTelemetryPayload | string;
  offline?: boolean;
  executionMode?: ExecutionModeKey;
}

export interface EdgeInferenceResult {
  intent: EdgeIntent;
  inputType: EdgeInputType;
  executionMode: ExecutionModeKey;
  detectedKeywords: string[];
  confidence: number;
  action: string;
  insight: string;
  timestamp: string;
  executionTimeMs: number;
  offline: boolean;
}

const INTENT_KEYWORDS: Record<Exclude<EdgeIntent, 'GENERAL_QUERY'>, readonly string[]> = {
  SAFETY_ALERT: ['obstacle', 'stop', 'collision', 'safety'],
  ENGINE_DIAGNOSTICS: ['engine', 'temperature', 'overheating', 'motor'],
  CROP_ANALYSIS: ['crop', 'leaf', 'plant', 'disease', 'anomaly'],
};

interface ParsedTelemetryResult {
  data: VisionTelemetryPayload | null;
  malformed: boolean;
  rawText: string;
}

function parseTelemetryInput(
  telemetry?: VisionTelemetryPayload | string,
  text?: string,
): ParsedTelemetryResult {
  if (telemetry && typeof telemetry === 'object' && !Array.isArray(telemetry)) {
    return {
      data: telemetry,
      malformed: false,
      rawText: JSON.stringify(telemetry),
    };
  }

  const candidate = typeof telemetry === 'string' ? telemetry.trim() : (text ?? '').trim();
  if (!candidate) {
    return { data: null, malformed: false, rawText: '' };
  }

  if (candidate.startsWith('{') || candidate.startsWith('[')) {
    try {
      const parsed: unknown = JSON.parse(candidate);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return {
          data: parsed as VisionTelemetryPayload,
          malformed: false,
          rawText: candidate,
        };
      }
      return { data: null, malformed: true, rawText: candidate };
    } catch {
      return { data: null, malformed: true, rawText: candidate };
    }
  }

  return { data: null, malformed: false, rawText: candidate };
}

function extractMatchedKeywords(normalizedText: string, keywords: readonly string[]): string[] {
  if (!normalizedText) return [];
  const matches: string[] = [];
  for (const kw of keywords) {
    const pattern = new RegExp(`\\b${kw}\\b`, 'i');
    if (pattern.test(normalizedText) || normalizedText.includes(kw)) {
      matches.push(kw);
    }
  }
  return matches;
}

function roundConfidence(score: number): number {
  return Number(Math.min(0.98, Math.max(0, score)).toFixed(2));
}

export function runLocalInference(input: EdgeRuntimeInput): EdgeInferenceResult {
  const startMs = performance.now();

  const inputType: EdgeInputType = input.inputType ?? 'text';
  const offline = input.offline ?? true;
  const executionMode: ExecutionModeKey = input.executionMode ?? 'LOCAL_EDGE';

  const textValue = typeof input.text === 'string' ? input.text.trim() : '';
  const parsedTelemetry = parseTelemetryInput(input.telemetry, textValue);
  const telemetryData = parsedTelemetry.data;

  // Combine readable text and telemetry string representation safely for keyword matching
  const combinedSource = [
    textValue,
    parsedTelemetry.rawText !== textValue ? parsedTelemetry.rawText : '',
  ]
    .filter(Boolean)
    .join(' ')
    .trim();

  const normalized = combinedSource.toLowerCase();

  if (!combinedSource) {
    const elapsedMs = Number(Math.max(0, performance.now() - startMs).toFixed(3));
    return {
      intent: 'GENERAL_QUERY',
      inputType,
      executionMode,
      detectedKeywords: [],
      confidence: 0,
      action: 'NO_OP_EMPTY_INPUT',
      insight: 'Empty input received; provide text, voice transcript, or structured telemetry.',
      timestamp: new Date().toISOString(),
      executionTimeMs: elapsedMs,
      offline,
    };
  }

  const safetyKeywords = extractMatchedKeywords(normalized, INTENT_KEYWORDS.SAFETY_ALERT);
  const engineKeywords = extractMatchedKeywords(normalized, INTENT_KEYWORDS.ENGINE_DIAGNOSTICS);
  const cropKeywords = extractMatchedKeywords(normalized, INTENT_KEYWORDS.CROP_ANALYSIS);

  // Evaluate structured telemetry signals explicitly
  const safetyTelemetrySignals: string[] = [];
  const engineTelemetrySignals: string[] = [];
  const cropTelemetrySignals: string[] = [];

  if (telemetryData) {
    const signalType = String(telemetryData.signalType ?? '').toLowerCase();

    if (
      telemetryData.obstacleDetected === true ||
      signalType.includes('obstacle') ||
      signalType.includes('safety') ||
      typeof telemetryData.obstacleDistanceMeters === 'number'
    ) {
      safetyTelemetrySignals.push('telemetry:obstacle_signal');
    }

    if (
      telemetryData.overheating === true ||
      signalType.includes('engine') ||
      signalType.includes('temperature') ||
      typeof telemetryData.engineTemperatureC === 'number'
    ) {
      engineTelemetrySignals.push('telemetry:engine_temperature');
    }

    if (
      telemetryData.cropAnomaly === true ||
      signalType.includes('crop') ||
      signalType.includes('leaf') ||
      typeof telemetryData.leafCondition === 'string' ||
      typeof telemetryData.surfaceAnomaly === 'string'
    ) {
      cropTelemetrySignals.push('telemetry:crop_anomaly');
    }
  }

  const safetyScore = safetyKeywords.length + safetyTelemetrySignals.length * 1.5;
  const engineScore = engineKeywords.length + engineTelemetrySignals.length * 1.5;
  const cropScore = cropKeywords.length + cropTelemetrySignals.length * 1.5;

  let intent: EdgeIntent = 'GENERAL_QUERY';
  let detectedKeywords: string[] = [];
  let confidence = 0.58;
  let action = 'PROCESS_LOCAL_GENERAL_RESPONSE';
  let insight =
    'Processed natural-language command locally via deterministic browser rule engine without cloud API calls.';

  const visionDisclaimer =
    inputType === 'vision'
      ? ' Note: evaluated from structured vision telemetry rules locally (no browser computer-vision model is running).'
      : '';

  const malformedNote = parsedTelemetry.malformed
    ? ' Input contained malformed JSON telemetry and was safely evaluated using fallback text rules.'
    : '';

  // Deterministic tie-breaking: SAFETY_ALERT > ENGINE_DIAGNOSTICS > CROP_ANALYSIS
  if (safetyScore > 0 && safetyScore >= engineScore && safetyScore >= cropScore) {
    intent = 'SAFETY_ALERT';
    detectedKeywords = Array.from(new Set([...safetyKeywords, ...safetyTelemetrySignals]));
    confidence = roundConfidence(0.76 + detectedKeywords.length * 0.06);
    action = 'EXECUTE_LOCAL_STOP_AND_HOLD';

    const dist =
      telemetryData && typeof telemetryData.obstacleDistanceMeters === 'number'
        ? `${telemetryData.obstacleDistanceMeters}m`
        : null;

    insight = dist
      ? `Safety threshold triggered by obstacle proximity (${dist}); immediate local stop directive issued without waiting for cloud round-trip.${visionDisclaimer}${malformedNote}`
      : `Safety/obstacle signal detected locally (${detectedKeywords.join(', ')}); deterministic local stop and hazard hold activated.${visionDisclaimer}${malformedNote}`;
  } else if (engineScore > 0 && engineScore >= cropScore) {
    intent = 'ENGINE_DIAGNOSTICS';
    detectedKeywords = Array.from(new Set([...engineKeywords, ...engineTelemetrySignals]));
    confidence = roundConfidence(0.74 + detectedKeywords.length * 0.06);

    const tempC =
      telemetryData && typeof telemetryData.engineTemperatureC === 'number'
        ? telemetryData.engineTemperatureC
        : null;

    if (tempC !== null && tempC >= 95) {
      action = 'DERATE_OUTPUT_AND_QUEUE_CRITICAL_MAINTENANCE';
      insight = `Critical engine temperature (${tempC}°C >= 95°C threshold) detected via local diagnostic rules; thermal derating and maintenance log queued.${visionDisclaimer}${malformedNote}`;
    } else if (tempC !== null) {
      action = 'RECORD_NOMINAL_THERMAL_TELEMETRY';
      insight = `Engine temperature telemetry (${tempC}°C) evaluated locally; nominal thermal profile logged for maintenance sync.${visionDisclaimer}${malformedNote}`;
    } else {
      action = 'RUN_LOCAL_THERMAL_DIAGNOSTIC_CHECK';
      insight = `Engine/motor diagnostic intent matched locally (${detectedKeywords.join(', ')}); thermal inspection checklist and maintenance alert queued.${visionDisclaimer}${malformedNote}`;
    }
  } else if (cropScore > 0) {
    intent = 'CROP_ANALYSIS';
    detectedKeywords = Array.from(new Set([...cropKeywords, ...cropTelemetrySignals]));
    confidence = roundConfidence(0.72 + detectedKeywords.length * 0.06);
    action = 'TAG_FIELD_ZONE_AND_BUFFER_INSPECTION';

    const condition =
      telemetryData && typeof telemetryData.leafCondition === 'string'
        ? telemetryData.leafCondition
        : telemetryData && typeof telemetryData.surfaceAnomaly === 'string'
          ? telemetryData.surfaceAnomaly
          : null;

    insight = condition
      ? `Structured crop telemetry indicates "${condition}"; flagged field zone locally for agronomic review.${visionDisclaimer}${malformedNote}`
      : `Crop/leaf anomaly keywords detected (${detectedKeywords.join(', ')}); local agricultural telemetry record prepared.${visionDisclaimer}${malformedNote}`;
  } else {
    intent = 'GENERAL_QUERY';
    detectedKeywords = [];
    confidence = parsedTelemetry.malformed ? 0.35 : 0.55;
    action = parsedTelemetry.malformed
      ? 'LOG_MALFORMED_TELEMETRY_FALLBACK'
      : 'STORE_LOCAL_AGENT_QUERY';
    insight = parsedTelemetry.malformed
      ? `Malformed telemetry payload safely handled locally without crashing.${visionDisclaimer}`
      : `No specialized diagnostic, crop, or safety rules matched; input handled deterministically as GENERAL_QUERY locally.${visionDisclaimer}`;
  }

  const endMs = performance.now();
  const executionTimeMs = Number(Math.max(0, endMs - startMs).toFixed(3));

  return {
    intent,
    inputType,
    executionMode,
    detectedKeywords,
    confidence,
    action,
    insight,
    timestamp: new Date().toISOString(),
    executionTimeMs,
    offline,
  };
}
