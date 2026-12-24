import { Card, Heading, List, ListItem, Skeleton, Stack } from '@tofygo/ui';

type Book = { id: string; title: string; pages: string };

/** `books` gelene kadar `undefined`. */
export default function Example({ books }: { books?: Book[] }) {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={2}>Books</Heading>
        {books ? (
          <List>
            {books.map((book) => (
              <ListItem key={book.id} title={book.title} description={book.pages} />
            ))}
          </List>
        ) : (
          <Skeleton shape="row" count={3} label="Loading books" />
        )}
      </Stack>
    </Card>
  );
}
