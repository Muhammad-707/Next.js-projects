import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// proxy.ts — конвенсияи нави Next.js 16 (пеш аз ин "middleware" ном дошт).
// Пеш аз коркарди дархост дар сервер иҷро мешавад: rewrite, redirect,
// тағйири header/cookie ва ғайра. Пешфарз дар Node.js runtime кор мекунад.
export function proxy(request: NextRequest) {
  // Ба ҳар посух як header-и намоишӣ илова мекунем, то дар тестҳо дида шавад.
  const response = NextResponse.next();
  response.headers.set("x-powered-by-proxy", "next-16-demo");

  // Намунаи redirect: /old-home → /
  if (request.nextUrl.pathname === "/old-home") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return response;
}

// matcher муайян мекунад, ки proxy дар кадом роҳҳо иҷро шавад.
// Файлҳои статикӣ ва оптимизатсияи расмҳоро истисно мекунем.
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
