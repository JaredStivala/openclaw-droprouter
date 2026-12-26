# DropRouter for OpenClaw

Use [DropRouter](https://droprouter.com) models in OpenClaw. DropRouter is a prepaid API for models from several labs on one key. It is made by the people who run DropRouter, not by OpenClaw.

## Setup

You need OpenClaw 2026.12.21 or later and a [DropRouter key](https://droprouter.com/#api-keys).

```sh
openclaw plugins install git:github.com/JaredStivala/openclaw-droprouter@v1.0.0
openclaw onboard --auth-choice droprouter-api-key
```

OpenClaw asks you to approve the plugin before it installs.

Choose a model:

```sh
openclaw models list --provider droprouter --all --refresh
openclaw models set droprouter/glm-5.4
```

The list comes live from DropRouter and has chat models only. If OpenClaw says a model is unknown, run the list command once.

## Your data

Messages, tool definitions and your key go to `https://droprouter.com`. DropRouter passes each request to a third-party supplier that runs the model. See the [privacy policy](https://droprouter.com/privacy).

## Tested

With OpenClaw 2026.12.21 on macOS: install, key setup, the live model list, a wrong key, and an agent turn with a tool call against a local test server. No paid request was made.

Questions: support@droprouter.com
