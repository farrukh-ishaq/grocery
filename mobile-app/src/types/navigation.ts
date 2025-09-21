import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Account: undefined;
  Cart: undefined;
  Category: undefined;
  Checkout: undefined;
  Home: undefined;
  Login: undefined;
  ProductDetails: undefined;
  Register: undefined;
  Search: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}