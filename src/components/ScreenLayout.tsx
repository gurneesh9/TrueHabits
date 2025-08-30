import React from 'react';
import { View, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenLayoutProps {
  children: React.ReactNode;
  redSection: React.ReactNode;
  whiteSection: React.ReactNode;
}

const { height } = Dimensions.get('window');
const SCREEN_HEIGHT = height; // Account for safe area

export default function ScreenLayout({ redSection, whiteSection }: ScreenLayoutProps) {
  const insets = useSafeAreaInsets();
  const availableHeight = height - insets.top - insets.bottom;
  return (
    <SafeAreaProvider style={styles.container}>
      <View style={[styles.redSection, {paddingTop: insets.top + 20, height: availableHeight / 2 + insets.top }]}>
        {redSection}
      </View>
      <View style={[styles.whiteSection, {paddingBottom: insets.bottom + 20, height: availableHeight / 2 + insets.bottom }]}>
        {whiteSection}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  redSection: {
    height: SCREEN_HEIGHT / 2,
    backgroundColor: Colors.primary,
    padding: 20,
  },
  whiteSection: {
    height: SCREEN_HEIGHT / 2,
    backgroundColor: Colors.white,
    padding: 20,
  },
});
