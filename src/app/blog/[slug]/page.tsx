import { notFound } from "next/navigation";
import { PageHeader, Card, Note, Pill } from "@/components/ui";

export const dynamicParams = true;
export const revalidate = 3600;

export function generateStaticParams() {
  return [{ slug: "hello-world" }, { slug: "next-16" }];
}

const posts: Record<string, { title: string; body: string }> = {
  "hello-world": { title: "Салом, Дунё!", body: "Ин аввалин мақолаи демо аст." },
  "next-16": { title: "Навигариҳои Next.js 16", body: "proxy, forbidden, unauthorized ва ғ." },
};

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) notFound();

  return (
    <div data-testid="blog-post">
      <PageHeader
        title={post.title}
        subtitle={`Роути динамикӣ · slug = "${slug}"`}
        category="pattern"
        file="app/blog/[slug]/page.tsx"
      />
      <Card>
        <p className="text-zinc-200">{post.body}</p>
      </Card>

      <div className="mt-6">
        <Note>
          Ин саҳифа <strong>Route Segment Config</strong>-ро низ намоиш медиҳад:
          <code>dynamicParams = true</code> ва <code>revalidate = 3600</code>. Ду
          slug (hello-world, next-16) дар вақти build пешакӣ тавлид мешаванд (SSG).
        </Note>
      </div>

      <div className="mt-6 flex gap-3">
        <Pill href="/blog/next-16">→ Мақолаи дигар</Pill>
        <Pill href="/blog/no-such">→ Slug-и номавҷуд (404)</Pill>
      </div>
    </div>
  );
}
