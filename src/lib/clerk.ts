import type { StartSSOFlowParams, StartSSOFlowReturnType } from "@clerk/expo";
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";

WebBrowser.maybeCompleteAuthSession();

export type SocialStrategy = "oauth_google" | "oauth_apple";

interface ClerkErrorLike {
  longMessage?: string;
  message?: string;
}

export function getClerkErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (!error || typeof error !== "object") {
    return fallback;
  }

  const clerkError = error as ClerkErrorLike;
  return clerkError.longMessage || clerkError.message || fallback;
}

export async function authenticateWithSSO(
  startSSOFlow: (params: StartSSOFlowParams) => Promise<StartSSOFlowReturnType>,
  strategy: SocialStrategy,
): Promise<boolean> {
  const redirectUrl = Linking.createURL("/", { scheme: "duolingoclone" });
  const { createdSessionId, setActive } = await startSSOFlow({
    strategy,
    redirectUrl,
  });

  if (createdSessionId && setActive) {
    await setActive({ session: createdSessionId });
    return true;
  }

  return false;
}
