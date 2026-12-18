import { describe, expect, it } from 'vitest';
import {
  aiSettingsProviderFromConfig,
  isDefaultAiSettingsModel,
  serializeAiProvider,
} from './provider-settings';

describe('DeepSeek settings', () => {
  it('uses the compatible API configuration and restores DeepSeek from its saved endpoint', () => {
    const config = serializeAiProvider('deepseek', '');

    expect(config).toEqual({
      provider: 'openai_compatible',
      base_url: 'https://api.deepseek.com',
    });
    expect(aiSettingsProviderFromConfig(config.provider, config.base_url)).toBe(
      'deepseek'
    );
  });

  it('keeps other compatible providers distinct', () => {
    expect(
      aiSettingsProviderFromConfig(
        'openai_compatible',
        'https://api.groq.com/openai/v1'
      )
    ).toBe('openai_compatible');
    expect(
      serializeAiProvider('openai_compatible', 'https://api.groq.com/v1/')
    ).toEqual({
      provider: 'openai_compatible',
      base_url: 'https://api.groq.com/v1/',
    });
  });

  it('recognizes the default DeepSeek model without treating custom models as defaults', () => {
    expect(isDefaultAiSettingsModel('deepseek-chat')).toBe(true);
    expect(isDefaultAiSettingsModel('custom-deepseek-model')).toBe(false);
  });
});
