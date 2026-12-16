'use server';

export async function greet(name: string): Promise<string> {
  const displayName = typeof name === 'string' ? name.trim().slice(0, 60) : '';
  const timestamp = new Date().toISOString();
  return `Привет, ${displayName || 'гость'}! Время на сервере: ${timestamp}`;
}
