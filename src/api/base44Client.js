import { createClient } from "@base44/sdk";
import { getAppParams } from "@/lib/app-params";

const { appId, token, functionsVersion, appBaseUrl } = getAppParams();

export const base44 = createClient({
  appId: appId || "6b0f0d7dd53d31da0aaa003d",
  token: token ?? undefined,
  functionsVersion,
  serverUrl: "",
  appBaseUrl: appBaseUrl || "https://app.base44.com",
});