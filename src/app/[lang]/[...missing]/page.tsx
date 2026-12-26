import { notFound } from 'next/navigation';

/** Sends every address that has no page to `not-found.tsx`, in the visitor's language. */
export default function Page() {
  notFound();
}
