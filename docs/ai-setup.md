# AI provider setup

TechPlus CRM lets each account administrator configure an AI provider from
**Settings → AI**. The assistant uses your provider API key for drafted and
automatic replies; keys are encrypted before they are stored.

## DeepSeek

1. Open **Settings → AI** and choose **DeepSeek**.
2. Enter your DeepSeek API key.
3. Keep the suggested `deepseek-chat` model, or enter a model available to
   your API key.
4. Choose **Test key**, then save the configuration.

DeepSeek uses its OpenAI-compatible chat API at `https://api.deepseek.com`.
The app routes the request through the same secured compatible-provider
adapter used for other OpenAI-compatible services.

Changing from another compatible provider to DeepSeek requires entering the
DeepSeek API key again. A key saved for a different API endpoint is not reused.

## Other providers

OpenAI and Anthropic have dedicated provider options. Choose **OpenAI-compatible
API** for another compatible service and enter its base URL and model. The
`/chat/completions` path is added automatically when needed.

The optional embeddings key is configured separately and is used for semantic
search in the knowledge base.
