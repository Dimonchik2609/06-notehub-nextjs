import { fetchNotes } from "@/lib/api";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import NotesClient from "./Notes.client";

export default async function Page() {
  const queryClient = new QueryClient();

  const search = "";
  const page = 1;
  const itemsPerPage = 12;

  await queryClient.prefetchQuery({
    queryKey: ["notes", search, page, itemsPerPage],
    queryFn: () => fetchNotes(search, page, itemsPerPage),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}