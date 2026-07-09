import type { MDXComponents } from "mdx/types";

// mdx-components.tsx — барои истифодаи @next/mdx дар App Router ҲАТМӢ аст.
// Дар инҷо услуби ҳамаи элементҳои Markdown-ро бо Tailwind танзим мекунем.
const components: MDXComponents = {
  h1: (props) => (
    <h1
      className="bg-gradient-to-r from-sky-300 to-fuchsia-300 bg-clip-text text-3xl font-bold text-transparent"
      {...props}
    />
  ),
  h2: (props) => (
    <h2 className="mt-8 text-xl font-semibold text-white" {...props} />
  ),
  p: (props) => <p className="mt-4 leading-7 text-zinc-300" {...props} />,
  ul: (props) => (
    <ul className="mt-4 list-disc space-y-1 pl-6 text-zinc-300" {...props} />
  ),
  code: (props) => (
    <code
      className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-sky-300"
      {...props}
    />
  ),
  a: (props) => (
    <a className="text-fuchsia-300 underline underline-offset-4" {...props} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
