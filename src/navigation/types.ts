import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationProp, RouteProp } from '@react-navigation/native';
import React from 'react';

// Types
export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type AppTabParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

// Stack Navigators
export const RootStack = createNativeStackNavigator<RootStackParamList>();
export const AppTab = createBottomTabNavigator<AppTabParamList>();
export const AuthStack = createNativeStackNavigator<AuthStackParamList>();

// Screen component types
export type RootStackScreenProps<T extends keyof RootStackParamList> = {
  navigation: NavigationProp<RootStackParamList>;
  route: RouteProp<RootStackParamList, T>;
};

export type AppTabScreenProps<T extends keyof AppTabParamList> = {
  navigation: NavigationProp<AppTabParamList>;
  route: RouteProp<AppTabParamList, T>;
};

export type AuthStackScreenProps<T extends keyof AuthStackParamList> = {
  navigation: NavigationProp<AuthStackParamList>;
  route: RouteProp<AuthStackParamList, T>;
};