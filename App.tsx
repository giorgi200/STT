import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  SafeAreaView,
  StyleSheet,
  UIManager,
  View,
} from 'react-native';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { colors } from './src/theme';

type ScreenName = 'home' | 'history';

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('home');

  useEffect(() => {
    if (Platform.OS === 'android') {
      UIManager.setLayoutAnimationEnabledExperimental?.(true);
    }
  }, []);

  const handleScreenChange = (nextScreen: ScreenName) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setScreen(nextScreen);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <SafeAreaView
        style={[
          styles.safeArea,
          screen === 'history' ? styles.historyBackground : styles.homeBackground,
        ]}
      >
        {screen === 'home' ? (
          <HomeScreen onOpenHistory={() => handleScreenChange('history')} />
        ) : (
          <HistoryScreen onBack={() => handleScreenChange('home')} />
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
  },
  homeBackground: {
    backgroundColor: colors.background,
  },
  historyBackground: {
    backgroundColor: colors.historyBackground,
  },
});
