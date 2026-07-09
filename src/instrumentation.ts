import { type Instrumentation } from "next";

export function register() {
  console.log(
    `[instrumentation] server registered on runtime: ${process.env.NEXT_RUNTIME}`,
  );
}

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
