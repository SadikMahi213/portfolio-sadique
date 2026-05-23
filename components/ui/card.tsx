import Image from 'next/image';
import Link from 'next/link';
import { cn } from '../../lib/utils';
import type { PropsWithChildren } from 'react';

interface CardProps {
  title: string;
  description: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
  tags?: string[];
  className?: string;
}

export function Card({ title, description, href, imageSrc, imageAlt, tags, className }: PropsWithChildren<CardProps>) {
  const card = (
    <div className={cn('glass-card rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-sm transition duration-300 hover:-translate-y-1', className)}>
      {imageSrc ? (
        <div className="relative h-52 w-full overflow-hidden bg-slate-900/80">
          <Image
            src={imageSrc}
            alt={imageAlt ?? title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
        </div>
      ) : null}
      <div className={cn('p-6', imageSrc ? 'pt-6' : '')}>
        <h3 className="text-xl font-semibold text-slate-100 mb-3">{title}</h3>
        <p className="text-slate-300 leading-7">{description}</p>
        {tags?.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );

  return href ? (
    <Link href={href} target="_blank" rel="noreferrer noopener">
      {card}
    </Link>
  ) : (
    card
  );
}
