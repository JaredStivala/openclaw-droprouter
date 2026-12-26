import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { buildProviderReplayFamilyHooks } from "openclaw/plugin-sdk/provider-model-shared";
import manifest from "./openclaw.plugin.json" with { type: "json" };

export default defineSingleProviderPluginEntry({
  id: "droprouter",
  name: "DropRouter",
  description: manifest.description,
  manifest,
  provider: {
    label: "DropRouter",
    docsPath: "/plugins/community",
    manifestAuth: {
      noteTitle: "DropRouter",
      noteMessage: "Create a key at https://droprouter.com/#api-keys",
    },
    catalog: {
      discoveryMode: "strict",
      liveModelDiscovery: {
        // The list also has image, video and embedding models.
        readRows: (body) => (Array.isArray(body?.data) ? body.data.filter((row) => row.type === "chat") : []),
      },
    },
    ...buildProviderReplayFamilyHooks({ family: "openai-compatible" }),
  },
});
