export type DashboardBridgeEvent = {
  id: string;
  source: string;
  app: string;
  type: string;
  payload: Record<string, any>;
  createdAt: string;
};

const CHANNEL_NAME = 'onec_dashboard_bridge';
const STORAGE_PREFIX = 'onec_dashboard_event_';

export const publishDashboardEvent = (
  app: string,
  type: string,
  payload: Record<string, any> = {},
  source = app
) => {
  if (typeof window === 'undefined') {
    return null;
  }

  const event: DashboardBridgeEvent = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    source,
    app,
    type,
    payload,
    createdAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(`${STORAGE_PREFIX}${event.id}`, JSON.stringify(event));
  } catch (error) {
    console.warn('[DashboardBridge] localStorage write failed:', error);
  }

  window.dispatchEvent(new CustomEvent('onec-dashboard-bridge-event', { detail: event }));

  if ('BroadcastChannel' in window) {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.postMessage(event);
    channel.close();
  }

  return event;
};

export const subscribeDashboardEvents = (
  onEvent: (event: DashboardBridgeEvent) => void,
  options?: { source?: string; app?: string }
) => {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleCustomEvent = (event: Event) => {
    const detail = (event as CustomEvent<DashboardBridgeEvent>).detail;
    if (!detail) return;
    if (options?.source && detail.source !== options.source) return;
    if (options?.app && detail.app !== options.app) return;
    onEvent(detail);
  };

  const handleStorage = (event: StorageEvent) => {
    if (!event.key || !event.key.startsWith(STORAGE_PREFIX) || !event.newValue) return;
    try {
      const detail = JSON.parse(event.newValue) as DashboardBridgeEvent;
      if (options?.source && detail.source !== options.source) return;
      if (options?.app && detail.app !== options.app) return;
      onEvent(detail);
    } catch {
      // ignore malformed payloads
    }
  };

  const handleBroadcast = (event: MessageEvent<DashboardBridgeEvent>) => {
    const detail = event.data;
    if (!detail) return;
    if (options?.source && detail.source !== options.source) return;
    if (options?.app && detail.app !== options.app) return;
    onEvent(detail);
  };

  window.addEventListener('onec-dashboard-bridge-event', handleCustomEvent);
  window.addEventListener('storage', handleStorage);
  const channel = 'BroadcastChannel' in window ? new BroadcastChannel(CHANNEL_NAME) : null;
  channel?.addEventListener('message', handleBroadcast);

  return () => {
    window.removeEventListener('onec-dashboard-bridge-event', handleCustomEvent);
    window.removeEventListener('storage', handleStorage);
    channel?.removeEventListener('message', handleBroadcast);
    channel?.close();
  };
};
