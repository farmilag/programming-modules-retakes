import type { ReactNode } from 'react';
import Counter from './Counter';

export default function BlogTemplate({ children }: { children: ReactNode }) {
  return <section aria-label="Обновляемая область"><Counter scope="template" />{children}</section>;
}
