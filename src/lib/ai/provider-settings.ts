import { AI_PROVIDER_DEFAULT_MODEL } from './defaults';
import type { AiProvider } from './types';

export type AiSettingsProvider = AiProvider | 'deepseek';

const DEEPSEEK_HOST = 'api.deepseek.com';
const DEEPSEEK_BASE_URL = `https://${DEEPSEEK_HOST}`;

export function aiSettingsProviderFromConfig(
  provider: AiProvider,
  baseUrl: string | null
): AiSettingsProvider {
  if (provider !== 'openai_compatible' || !baseUrl) return provider;

  try {
    if (new URL(baseUrl).hostname.toLowerCase() === DEEPSEEK_HOST)
      return 'deepseek';
  } catch {
    return provider;
  }

  return provider;
}

export function serializeAiProvider(
  provider: AiSettingsProvider,
  baseUrl: string
): { provider: AiProvider; base_url: string | null } {
  if (provider === 'deepseek') {
    return { provider: 'openai_compatible', base_url: DEEPSEEK_BASE_URL };
  }

  return {
    provider,
    base_url: provider === 'openai_compatible' ? baseUrl.trim() : null,
  };
}

export function isDefaultAiSettingsModel(model: string): boolean {
  return (
    model.trim() === '' ||
    Object.values(AI_PROVIDER_DEFAULT_MODEL).includes(model) ||
    model === 'deepseek-chat'
  );
}
