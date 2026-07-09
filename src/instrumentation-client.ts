performance.mark("app-init");
console.log("[instrumentation-client] analytics initialized");

export function onRouterTransitionStart(
  url: string,
  navigationType: "push" | "replace" | "traverse",
) {
  console.log(`[instrumentation-client] navigation ${navigationType} → ${url}`);
}
