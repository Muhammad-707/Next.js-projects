import { type Instrumentation } from "next";

// instrumentation.ts — барои мониторинги СЕРВЕР.
// register() як маротиба ҳангоми оғози ҳар як instance-и сервер даъват мешавад.
export function register() {
  console.log(
    `[instrumentation] server registered on runtime: ${process.env.NEXT_RUNTIME}`,
  );
}

// onRequestError — хатогиҳои серверро ба сервиси мониторинг мефиристад.
export const onRequestError: Instrumentation.onRequestError = async (
  err,
  request,
  context,
) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(
    `[instrumentation] server error at ${request.path} (${context.routeType}): ${message}`,
  );
};
