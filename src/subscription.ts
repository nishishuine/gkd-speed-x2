import type { RawApp } from '@gkd-kit/api';
import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';

const apps: RawApp[] = await batchImportApps(`${import.meta.dirname}/apps`);

export default defineGkdSubscription({
  id: 6671,
  name: '两倍速自建订阅',
  version: 1,
  author: 'larkinli',
  categories,
  globalGroups: [],
  apps,
});
