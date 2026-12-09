import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import type { ComponentProps } from 'react';

const components = {
  h2: (props: ComponentProps<'h2'>) => (
    <h2
      className="mt-12 mb-4 font-serif text-3xl font-light tracking-[-0.015em] text-ink sm:text-4xl"
      {...props}
    />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h3 className="mt-8 mb-3 font-serif text-2xl font-light text-ink" {...props} />
  ),
  p: (props: ComponentProps<'p'>) => (
    <p className="my-5 text-base leading-relaxed text-ink-muted" {...props} />
  ),
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="my-5 space-y-2.5 border-y border-rule py-4 text-sm text-ink-muted" {...props} />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol className="my-5 list-decimal space-y-3 pl-5 text-sm text-ink-muted" {...props} />
  ),
  li: (props: ComponentProps<'li'>) => <li className="leading-relaxed" {...props} />,
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote
      className="my-8 border-l border-gold pl-5 text-sm leading-relaxed text-ink-muted"
      {...props}
    />
  ),
  strong: (props: ComponentProps<'strong'>) => (
    <strong className="font-medium text-ink" {...props} />
  ),
  a: ({ href = '', children, ...props }: ComponentProps<'a'>) => {
    const isExternal = href.startsWith('http');
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-gold underline-offset-4 transition-colors hover:text-gold"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className="underline decoration-gold underline-offset-4 transition-colors hover:text-gold"
      >
        {children}
      </Link>
    );
  },
};

export function MdxContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
