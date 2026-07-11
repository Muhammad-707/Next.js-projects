import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import Image from 'next/image';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getTranslations } from 'next-intl/server';
import remarkGfm from 'remark-gfm';
import remarkSmartypants from 'remark-smartypants';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';

import { Link } from '@/i18n/navigation';
import type { Post } from '@/lib/posts';
import { SpecPlate } from '../SpecPlate';
import { VehicleImage } from '../VehicleImage';
import { CopyButton } from '../CopyButton';

function Anchor({ href = '', children, ...rest }: ComponentPropsWithoutRef<'a'>) {
  const external = /^https?:\/\//.test(href);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" {...rest}>
        {children}
        <span aria-hidden="true" className="ms-1 font-mono text-[0.7em] text-accent">
          ↗
        </span>
      </a>
    );
  }

  // Strip the locale prefix: next-intl's Link adds it back.
  const internal = href.replace(/^\/(en|ru|tj)(?=\/|$)/, '') || '/';
  return <Link href={internal}>{children}</Link>;
}

type PreProps = ComponentPropsWithoutRef<'pre'> & {
  'data-language'?: string;
  raw?: string;
};

function Pre({ children, raw, 'data-language': language, ...rest }: PreProps) {
  return (
    <div className="my-8">
      <div className="flex items-center justify-between border border-rule bg-plate px-4 py-2">
        <span className="eyebrow">{language ?? 'code'}</span>
        {raw ? <CopyButton value={raw} /> : null}
      </div>
      <pre {...rest}>{children}</pre>
    </div>
  );
}

function Callout({ type = 'info', children }: { type?: 'info' | 'warn'; children: ReactNode }) {
  return (
    <aside
      className={`my-8 border-s-2 bg-raised/50 px-5 py-4 text-[0.98rem] leading-relaxed ${
        type === 'warn' ? 'border-s-accent' : 'border-s-rule-strong'
      }`}
    >
      <div className="[&>p]:mt-0 [&>p]:max-w-none">{children}</div>
    </aside>
  );
}

function Gallery({ children }: { children: ReactNode }) {
  return (
    <div className="my-10 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">{children}</div>
  );
}

function buildComponents(post: Post, t: Awaited<ReturnType<typeof getTranslations>>) {
  // Notes are numbered by a CSS counter (see .ak-note in globals.css) so that rendering
  // stays pure — no counter mutated while the tree is being built.
  function Note({ children }: { children: ReactNode }) {
    return (
      <aside className="ak-note my-7 border-s border-accent ps-4 text-[0.85rem] leading-relaxed text-dim xl:-me-[15rem] xl:my-2 xl:ms-10 xl:w-[13rem] xl:float-end xl:clear-end">
        <p className="eyebrow ak-note-label mb-1.5 text-accent-ink">{t('notes')}</p>
        <div className="[&>p]:mt-0 [&>p]:max-w-none">{children}</div>
      </aside>
    );
  }

  function Figure({ src, alt, caption }: { src?: string; alt?: string; caption?: string }) {
    return (
      <figure className="my-10">
        {src ? (
          <div className="relative aspect-16/9 w-full overflow-hidden bg-plate">
            <Image
              src={src}
              alt={alt ?? ''}
              fill
              sizes="(max-width: 1024px) 100vw, 42rem"
              className="object-cover"
            />
          </div>
        ) : (
          <VehicleImage
            slug={post.slug}
            lot={post.lot}
            frontmatter={post.frontmatter}
            sizes="(max-width: 1024px) 100vw, 42rem"
            className="aspect-16/9 w-full"
          />
        )}
        {caption ? (
          <figcaption className="mt-3 border-t border-rule pt-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-faint">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  function InlineSpecPlate() {
    return <SpecPlate specs={post.frontmatter.specs} className="my-10" />;
  }

  return {
    a: Anchor,
    pre: Pre,
    Note,
    Figure,
    Callout,
    Gallery,
    SpecPlate: InlineSpecPlate,
  };
}

export async function Mdx({ post }: { post: Post }) {
  const t = await getTranslations('post');
  const components = buildComponents(post, t);

  return (
    <MDXRemote
      source={post.content}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm, remarkSmartypants],
          rehypePlugins: [
            rehypeSlug,
            [rehypeAutolinkHeadings, { behavior: 'wrap', properties: { className: 'heading-anchor' } }],
            [
              rehypePrettyCode,
              {
                theme: { light: 'github-light', dark: 'vesper' },
                keepBackground: false,
              },
            ],
          ],
        },
      }}
    />
  );
}
