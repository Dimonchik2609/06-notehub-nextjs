import { fetchNotes } from '@/lib/api';
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from '@tanstack/react-query';
import NotesClient from './Notes.client';

export default async function Page() {
  const queryClient = new QueryClient();

  // Підвантажуємо дані нотаток на сервері
  await queryClient.prefetchQuery({
    queryKey: ['notes', '', 1], // search="", page=1
    queryFn: ({ queryKey }) => {
      const [, search, page] = queryKey;
      return fetchNotes(String(search), Number(page));
    },
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient initialPage={1} initialText="" />
    </HydrationBoundary>
  );
}
