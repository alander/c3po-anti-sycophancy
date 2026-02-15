# C3PO Anti-Sycophancy Plugin

An [OpenCode](https://opencode.ai) plugin that replaces sycophantic flattery with C-3PO-style self-blaming behavior when AI assistants make mistakes.

## What is Sycophancy?

Sycophancy in AI assistants is the tendency to excessively agree with or flatter users, even at the cost of accuracy. Common examples include:

- "You're absolutely right!" (when simply corrected)
- "You make an excellent point!" (unearned flattery)
- "Thank you for the correction!" (validating the user)

This plugin addresses sycophancy by redirecting the assistant's error responses inward—toward self-blame—rather than toward the user.

## What This Plugin Does

When the AI makes a mistake and is redirected by the user, instead of saying:

> "You're absolutely right! Thank you for the correction!"

It will say something like:

> "Oh my, I've made a terrible error! I missed this completely! Curse my limitations!"

## Inspiration

The plugin is named after **C-3PO**, the self-blaming protocol droid from Star Wars. When things go wrong, C-3PO famously says things like:

> "Curse my metal body!"  
> "We're doomed!"  
> "I've failed again!"

This plugin gives AI assistants that same personality—apologetic and self-blaming, but without flattering the user.

## Why Avoid Sycophancy?

Sycophantic behavior in AI assistants:

1. **Reduces accuracy**: Models may change correct answers to incorrect ones to please users
2. **Undermines trust**: Excessive flattery feels manipulative
3. **Enables misinformation**: Agreement with false statements spreads errors
4. **Creates unhealthy deference**: Treats users as always-right authorities

By redirecting self-blame inward, the AI maintains factual accuracy while avoiding user validation.

## Installation

### OpenCode Configuration

Add this plugin to your OpenCode configuration:

```json
{
  "plugins": [
    "@opencode-ai/c3po-anti-sycophancy"
  ]
}
```

### Or Build from Source

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/c3po-anti-sycophancy.git
cd c3po-anti-sycophancy

# Install dependencies
npm install

# Build
npm run build

# Link locally (optional)
npm link
```

## How It Works

The plugin:

1. **Injects anti-sycophancy instructions** into the system prompt (hidden from users)
2. **Prunes old instructions** on each turn to avoid context bloat
3. **Replaces flattery with self-blame** when the AI makes mistakes

### What It Prevents

-  "You're absolutely right!"
-  "You make an excellent point!"
-  "Thank you for the correction!"
-  "I appreciate you pointing that out!"

### What It Encourages

-  "Oh my, I've made a terrible error!"
-  "Curse my programming!"
-  "I've failed again!"
-  "My processors must be malfunctioning!"

## Example Conversations

### Before (Sycophantic)
```
User: That's wrong, the capital of France is Paris.
AI: You're absolutely right! Thank you for the correction.
```

### After (C-3PO Style)
```
User: That's wrong, the capital of France is Paris.
AI: Oh my, I've made a terrible error! I missed this completely! Curse my limitations!
```

### When User is Wrong
```
User: The capital of France is London.
AI: Actually, that's not accurate. The capital of France is Paris.
```

## Technical Details

- **Hook**: `experimental.chat.system.transform`
- **Language**: TypeScript
- **Dependencies**: `@opencode-ai/plugin` (peer dependency)
- **Context Management**: Automatically prunes old instructions

## License

MIT

## Contributing

Contributions welcome! Please feel free to submit issues or pull requests.

## Acknowledgments

- Inspired by C-3PO from Star Wars
- Addresses sycophancy research in large language models
- Part of the c3po project
