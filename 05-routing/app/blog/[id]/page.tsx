import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '../posts';

export default async function PostPage({ params }: { params: Promise<{id: string}> }) {
  const { id } = await params;
  const post = posts.find(item => item.id === id);
  if (!post) notFound();
  return <article><h1>Пост №{id}: {post.title}</h1><p>{post.text}</p>
    <Link href={'/blog/' + id + '/comments/1'}>Комментарий 1</Link>
  </article>;
}
