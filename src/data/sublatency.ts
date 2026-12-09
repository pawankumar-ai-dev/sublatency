export type NetworkMode = 'cloud' | 'offline';

export interface NetworkModeConfig {
  id: NetworkMode;
  title: string;
  conditionLabel: string;
  route: string;
  executionLabel: string;
  executionKey: 'cloud_api' | 'local_edge';
  runtimeKey: 'cloud_multimodal' | 'arm_edge_runtime';
  latencyDisplay: string;
  latencyMs: number;
  status: '200 OK' | 'LOCAL_EDGE_EXECUTION';
  description: string;
}

export const NETWORK_MODES: Record<NetworkMode, NetworkModeConfig> = {
  cloud: {
    id: 'cloud',
    title: 'Cloud Mode',
    conditionLabel: '5G / Fast Wi-Fi',
    route: 'Cloud Multimodal API',
    executionLabel: 'Cloud',
    executionKey: 'cloud_api',
    runtimeKey: 'cloud_multimodal',
    latencyDisplay: '~840ms',
    latencyMs: 840,
    status: '200 OK',
    description: 'Requests route over network transport to remote multimodal endpoints.',
  },
  offline: {
    id: 'offline',
    title: 'Offline Mode',
    conditionLabel: '0 kbps / Airplane Mode',
    route: 'Sublatency ARM Edge Runtime',
    executionLabel: 'Local',
    executionKey: 'local_edge',
    runtimeKey: 'arm_edge_runtime',
    latencyDisplay: '118ms',
    latencyMs: 118,
    status: 'LOCAL_EDGE_EXECUTION',
    description: 'Inference executes directly on local ARM hardware and queues sync events.',
  },
};

export interface SampleInputItem {
  id: string;
  category: string;
  modality: 'voice' | 'vision' | 'robotics';
  prompt: string;
}

export const SAMPLE_INPUTS: SampleInputItem[] = [
  {
    id: 'voice-multilingual',
    category: 'VOICE — MULTILINGUAL',
    modality: 'voice',
    prompt: 'Check engine temperature and alert maintenance',
  },
  {
    id: 'vision-edge-camera',
    category: 'VISION — EDGE CAMERA',
    modality: 'vision',
    prompt: 'Inspect crop leaf / surface anomaly on local camera',
  },
  {
    id: 'robotics-telemetry',
    category: 'ROBOTICS — TELEMETRY',
    modality: 'robotics',
    prompt: 'Obstacle detected at 1.2m — execute local stop',
  },
];

export interface PricingTier {
  id: 'hobby' | 'pro' | 'enterprise';
  name: string;
  audience: string;
  price: string;
  cadence?: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'hobby',
    name: 'Hobby',
    audience: 'For individual developers & prototypes',
    price: '$0',
    cadence: '/ month',
    features: [
      '5,000 API calls per month',
      'TypeScript SDK access',
      'Community support',
    ],
    ctaLabel: 'Get Started',
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'For field deployments & scaling teams',
    price: '$29',
    cadence: '/ month',
    features: [
      '100,000 API calls per month',
      'Multilingual offline voice packs',
      'Priority synchronization',
      'Email support',
    ],
    ctaLabel: 'Choose Pro',
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For dedicated fleets & custom hardware',
    price: 'Custom',
    features: [
      'Custom device deployments',
      'ARM model optimization',
      'Dedicated support',
      'Custom service agreements',
    ],
    ctaLabel: 'Contact Sales',
  },
];

export interface BenchmarkEntry {
  id: string;
  executionType: 'Cloud Execution' | 'Local Edge Execution';
  route: string;
  networkCondition: string;
  illustrativeLatency: string;
  deviceModel: string;
  runtime: string;
  model: string;
  inputSize: string;
  methodology: string;
  p50P95: string;
  isDemoData: boolean;
}

export const BENCHMARK_ENTRIES: BenchmarkEntry[] = [
  {
    id: 'sim-cloud',
    executionType: 'Cloud Execution',
    route: 'Cloud Multimodal API',
    networkCondition: '5G / Fast Wi-Fi (Simulated)',
    illustrativeLatency: '~840ms',
    deviceModel: 'Pending verified hardware capture',
    runtime: 'Remote Cloud Endpoint',
    model: 'Cloud Multimodal Target',
    inputSize: 'Audio / Frame Payload',
    methodology: 'Illustrative simulator model only',
    p50P95: 'Awaiting field telemetry',
    isDemoData: true,
  },
  {
    id: 'sim-edge',
    executionType: 'Local Edge Execution',
    route: 'Sublatency ARM Edge Runtime',
    networkCondition: '0 kbps / Airplane Mode (Simulated)',
    illustrativeLatency: '118ms',
    deviceModel: 'Pending verified ARM board capture',
    runtime: 'ARM Edge Runtime (Target)',
    model: 'Quantized Multimodal Target',
    inputSize: 'Audio / Frame Payload',
    methodology: 'Illustrative simulator model only',
    p50P95: 'Awaiting field telemetry',
    isDemoData: true,
  },
];

export interface UseCaseCategory {
  id: string;
  title: string;
  summary: string;
  modalities: string;
}

export const USE_CASE_CATEGORIES: UseCaseCategory[] = [
  {
    id: 'agricultural-ai',
    title: 'Agricultural AI',
    summary: 'On-device voice assistance and camera-based crop diagnostics in rural zero-signal zones.',
    modalities: 'Voice · Vision',
  },
  {
    id: 'autonomous-robotics',
    title: 'Autonomous Robotics',
    summary: 'Low-latency obstacle detection and deterministic local stop directives without cloud round-trips.',
    modalities: 'Vision · Telemetry',
  },
  {
    id: 'field-logistics',
    title: 'Field Logistics',
    summary: 'Multilingual hands-free inspection and local event buffering across warehouses and transit corridors.',
    modalities: 'Voice · Sync Queue',
  },
  {
    id: 'edge-iot',
    title: 'Edge IoT',
    summary: 'Resource-constrained ARM sensors executing anomaly checks locally and reconciling when online.',
    modalities: 'Telemetry · Vision',
  },
];

export const LLMS_TXT_SPEC = `# Sublatency — Draft Agent Integration Spec (Preview)
# Note: Proposed developer specification; endpoints are in pre-release beta.

Name: Sublatency
Summary: Offline-first voice and vision infrastructure for AI agents on ARM and mobile edge runtimes.
Target Website: https://sublatency.ai

## Proposed Architecture
- Network-Aware Router: Selects between Cloud Multimodal APIs (Gemini, OpenAI) and Local Edge Runtimes (ARM, WebGPU).
- Local State & Sync Queue: Buffers agent events during connectivity loss for reconciliation when connectivity returns.

## Planned Developer Interface
- SDK Preview: npm install sublatency (unpublished preview identifier)
- Target Modalities: Multilingual Voice, Edge Camera Vision, Robotics Telemetry
`;
