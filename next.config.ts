import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Файлҳои .md/.mdx метавонанд ҳамчун саҳифа кор кунанд (барои mdx-components.tsx)
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  experimental: {
    // Лозим барои функсияҳои forbidden() ва unauthorized()
    authInterrupts: true,
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
