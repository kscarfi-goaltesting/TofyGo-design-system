import { useEffect, useState } from 'react';
import { List, ListItem, PageHeader, PullToRefresh, SafeAreaScreen } from '@tofygo/ui';

export default function Example() {
  const [refreshing, setRefreshing] = useState(false);
  useEffect(() => {
    if (!refreshing) return;
    const timer = setTimeout(() => setRefreshing(false), 2000);
    return () => clearTimeout(timer);
  }, [refreshing]);
  return (
    <SafeAreaScreen>
      <PageHeader title="Class 4B" />
      <PullToRefresh refreshing={refreshing} onRefresh={() => setRefreshing(true)}>
        <List label="Children">
          <ListItem title="Deniz" description="12 words this week" />
          <ListItem title="Ada" description="9 words this week" />
        </List>
      </PullToRefresh>
    </SafeAreaScreen>
  );
}
