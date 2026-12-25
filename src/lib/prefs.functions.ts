import { createServerFn } from "@tanstack/react-start";
import { parsePrefs, type Prefs } from "./prefs";

const getPrefsFn = createServerFn({ method: "GET" }).handler(async (): Promise<Prefs> => {
  const { getRequestHeader } = await import("@tanstack/react-start/server");
  return parsePrefs(getRequestHeader("cookie"), getRequestHeader("accept-language"));
});

export async function loadPrefs(): Promise<Prefs> {
  if (typeof document !== "undefined") {
    return parsePrefs(document.cookie, navigator.language);
  }
  try {
    return await getPrefsFn();
  } catch {
    return { lang: "pt", theme: "dark" };
  }
}
