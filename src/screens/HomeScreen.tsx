import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Colors, Spacing } from '../constants/Colors';
import ScreenLayout from '../components/ScreenLayout';
import MainButton from '../components/MainButton';
import { RootStackParamList } from '../navigation/AppNavigator';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const RedSection = () => (
    <View style={styles.redContent}>
      <Text style={styles.appTitle}>TrueHabits</Text>
      <Text style={styles.subtitle}>Your authentic wellness community</Text>
      
      <MainButton
        title="📚 Catalog"
        onPress={() => navigation.navigate('Catalog')}
        style={styles.mainButton}
      />
      
      <MainButton
        title="📝 My Routines"
        onPress={() => navigation.navigate('MyRoutines')}
        style={styles.mainButton}
      />
      
      <MainButton
        title="👥 Currently Following"
        onPress={() => navigation.navigate('CurrentlyFollowing')}
        style={styles.mainButton}
      />
    </View>
  );
  const WhiteSection = () => (
    <View style={styles.whiteContent}>
      <Text style={styles.sectionTitle}>Quick Stats</Text>
      
      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>Today's Progress</Text>
          <Text style={styles.progressPercent}>75%</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>89</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
      </View>
      
      <MainButton
        title="🔍 Search Routines"
        onPress={() => navigation.navigate('Search')}
        style={[styles.mainButton, styles.searchButton]}
      />
    </View>
  );

  return <ScreenLayout redSection={<RedSection />} whiteSection={<WhiteSection />} />;
}
const styles = StyleSheet.create({
  redContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  whiteContent: {
    flex: 1,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.white,
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  mainButton: {
    width: '100%',
    marginVertical: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  progressContainer: {
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: 12,
    marginBottom: Spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  progressLabel: {
    fontSize: 14,
    color: Colors.gray,
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.black,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.lightGray,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    width: '75%',
    height: '100%',
    backgroundColor: Colors.primary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.black,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.gray,
  },
  searchButton: {
    backgroundColor: Colors.primary,
  },
});
