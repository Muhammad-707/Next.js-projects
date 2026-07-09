// instrumentation-client.ts — барои мониторинги КЛИЕНТ (браузер).
// Пеш аз hydration-и React иҷро мешавад. Нияти функсия содир кардан лозим нест —
// код бевосита иҷро мешавад. Онро сабук нигоҳ доред (< 16ms).
performance.mark("app-init");
console.log("[instrumentation-client] analytics initialized");

// onRouterTransitionStart — ҳангоми оғози навигатсияи client-side даъват мешавад.
export function onRouterTransitionStart(
  url: string,
  navigationType: "push" | "replace" | "traverse",
) {
  console.log(`[instrumentation-client] navigation ${navigationType} → ${url}`);
}
