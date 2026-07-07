declare module 'react' {
  export type PropsWithChildren<P = unknown> = P & { children?: unknown; key?: string | number };
}

declare module 'react-native' {
  export type ViewStyle = Record<string, unknown>;
  export const ActivityIndicator: any;
  export const Pressable: any;
  export const ScrollView: any;
  export const StyleSheet: { create<T extends Record<string, unknown>>(styles: T): T };
  export const Text: any;
  export const View: any;
}

declare module 'expo-linear-gradient' {
  export const LinearGradient: any;
}

declare module 'expo-status-bar' {
  export const StatusBar: any;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
