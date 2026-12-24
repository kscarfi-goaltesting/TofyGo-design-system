import { Component, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface CatchProps {
  children: ReactNode;
  onError?: (message: string) => void;
}

/** Hata veren hikâye uygulamayı kapatmaz: yerinde hatanın kendisi yazar. */
export class Catch extends Component<CatchProps, { message: string | null }> {
  override state = { message: null };
  static getDerivedStateFromError = (error: unknown) => ({ message: describe(error) });
  override componentDidCatch = (error: unknown) => this.props.onError?.(describe(error));
  override render = () =>
    this.state.message === null ? (
      this.props.children
    ) : (
      <View style={styles.page}>
        <Text style={styles.text}>{this.state.message}</Text>
      </View>
    );
}

export const describe = (error: unknown): string => (error instanceof Error ? error.message : String(error));

// Değerler elle yazılı: hatayı veren token'ları okuyan sağlayıcının kendisi de olabilir.
const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: 'white' }, // token-dışı: sağlayıcı olmadan da çizilir
  text: { fontSize: 16, color: 'black' }, // token-dışı: sağlayıcı olmadan da çizilir
});
