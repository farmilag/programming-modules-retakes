import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '../../../posts';

export default async function CommentPage({ params }: { params: Promise<{id: string; commentId: string}> }) {
  const { id, commentId } = await params;
  if (!posts.some(post => post.id === id)) notFound();
  return <><h1>Комментарий {commentId}</h1><p>Пост №{id}</p><Link href={'/blog/' + id}>К посту</Link></>;
}
