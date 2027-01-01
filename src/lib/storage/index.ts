import { demoMode } from '@/lib/demo';
import { createLocalStorageAdapter } from './localStorageAdapter';
import { createTelegramCloudAdapter } from './telegramCloudAdapter';
import type { StorageAdapter } from './types';

export function createStorageAdapter(): StorageAdapter {
  if (demoMode) {
    return {
      kind: 'memory',
      isAvailable: () => true,
      async load() { return null; },
      async save() {},
    };
  }
  const telegram = createTelegramCloudAdapter();
  if (telegram.isAvailable()) {
    return telegram;
  }

  return createLocalStorageAdapter();
}
