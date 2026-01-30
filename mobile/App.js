import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppStateProvider } from './src/context/AppState';
import RootTabs from './src/navigation/RootTabs';

export default function App() {
  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <NavigationContainer theme={{ dark: true, colors: { primary: '#58a6ff', background: '#0d1117', card: '#161b22', text: '#c9d1d9', border: '#30363d' } }}>
          <StatusBar style="light" />
          <RootTabs />
        </NavigationContainer>
      </AppStateProvider>
    </SafeAreaProvider>
  );
}
