'use client';

import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { localePath } from '@/lib/locales';
import { useLocale } from '@/lib/useLocale';

/** A link to another page of the game, in the language of this one. */
export function Link({ href, ...props }: Omit<ComponentProps<typeof NextLink>, 'href'> & { href: string }) {
  return <NextLink href={localePath(useLocale(), href)} {...props} />;
}
