import type { ExecutionModeKey } from './edgeRuntime';
import { getConfiguredSyncEndpoint } from './offlineQueue';

export interface NetworkExecutionDecision {
  browserOnline: boolean;
  manualOfflineMode: boolean;
  effectiveExecutionMode: ExecutionModeKey;
  networkBadgeLabel: 'REAL DEVICE NETWORK: ONLINE' | 'REAL DEVICE NETWORK: OFFLINE (AIRPLANE MODE)';
  executionBadgeLabel: 'EXECUTION: CLOUD MODE' | 'EXECUTION: LOCAL BROWSER EDGE ENGINE';
  cloudEndpointConfigured: boolean;
  reason: string;
}

export interface CloudHealthResult {
  configured: boolean;
  reachable: boolean | null;
  checkedAt: string;
  message: string;
}

export function getBrowserOnlineStatus(): boolean {
  if (typeof navigator === 'undefined') {
    return true;
  }
  return navigator.onLine;
}

export function subscribeToBrowserNetwork(onChange: (browserOnline: boolean) => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleOnline = () => onChange(true);
  const handleOffline = () => onChange(false);

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}

export function getConfiguredHealthEndpoint(): string | null {
  try {
    const env = import.meta.env as Record<string, unknown> | undefined;
    const explicit =
      typeof env?.VITE_SUBLATENCY_HEALTH_ENDPOINT === 'string'
        ? env.VITE_SUBLATENCY_HEALTH_ENDPOINT.trim()
        : '';
    if (explicit.length > 0) return explicit;
  } catch {
    // Ignore env read errors
  }
  return null;
}

export function resolveExecutionDecision(
  browserOnline: boolean,
  manualOfflineMode: boolean,
): NetworkExecutionDecision {
  const cloudEndpointConfigured = Boolean(getConfiguredSyncEndpoint());
  const networkBadgeLabel = browserOnline
    ? 'REAL DEVICE NETWORK: ONLINE'
    : 'REAL DEVICE NETWORK: OFFLINE (AIRPLANE MODE)';

  // Browser disconnection always takes priority over Cloud Mode.
  if (!browserOnline) {
    return {
      browserOnline,
      manualOfflineMode,
      effectiveExecutionMode: 'LOCAL_EDGE',
      networkBadgeLabel,
      executionBadgeLabel: 'EXECUTION: LOCAL BROWSER EDGE ENGINE',
      cloudEndpointConfigured,
      reason: 'Browser network is offline; execution automatically routed to Local Browser Edge Engine.',
    };
  }

  if (manualOfflineMode) {
    return {
      browserOnline,
      manualOfflineMode,
      effectiveExecutionMode: 'LOCAL_EDGE',
      networkBadgeLabel,
      executionBadgeLabel: 'EXECUTION: LOCAL BROWSER EDGE ENGINE',
      cloudEndpointConfigured,
      reason: 'Manual Offline Mode enabled; forcing execution on Local Browser Edge Engine.',
    };
  }

  return {
    browserOnline,
    manualOfflineMode,
    effectiveExecutionMode: 'CLOUD_MODE',
    networkBadgeLabel,
    executionBadgeLabel: 'EXECUTION: CLOUD MODE',
    cloudEndpointConfigured,
    reason: cloudEndpointConfigured
      ? 'Browser is online and Cloud Mode is enabled.'
      : 'Browser is online and Cloud Mode is selected (no remote cloud endpoint configured; requests fall back cleanly to Local Browser Edge Engine).',
  };
}

export async function checkCloudAvailability(): Promise<CloudHealthResult> {
  const checkedAt = new Date().toISOString();

  if (!getBrowserOnlineStatus()) {
    return {
      configured: Boolean(getConfiguredHealthEndpoint()),
      reachable: false,
      checkedAt,
      message: 'Browser reports offline status (navigator.onLine === false).',
    };
  }

  const healthEndpoint = getConfiguredHealthEndpoint();
  if (!healthEndpoint) {
    return {
      configured: false,
      reachable: null,
      checkedAt,
      message:
        'navigator.onLine reports browser interface connectivity, but no backend health-check endpoint is configured in this client-only build.',
    };
  }

  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 3000);
    const response = await fetch(healthEndpoint, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    window.clearTimeout(timeoutId);

    return {
      configured: true,
      reachable: response.ok,
      checkedAt,
      message: response.ok
        ? 'Cloud health-check endpoint responded HTTP 200.'
        : `Cloud health-check returned HTTP ${response.status}.`,
    };
  } catch (err) {
    return {
      configured: true,
      reachable: false,
      checkedAt,
      message: err instanceof Error ? err.message : 'Cloud health-check request failed.',
    };
  }
}
