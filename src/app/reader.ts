import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '@/keystatic-config/keystatic.config';

export const reader = createReader(process.cwd(), keystaticConfig);
