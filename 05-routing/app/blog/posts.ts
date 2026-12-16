interface Post { id: string; title: string; text: string; }
export const posts: Post[] = [
  { id: '1', title: 'Как устроен App Router', text: 'Папки внутри app отвечают за сегменты, а page.tsx открывает маршрут.' },
  { id: '2', title: 'Для чего нужен layout', text: 'Макет оборачивает дочерние страницы и сохраняет состояние при переходе между ними.' },
];
