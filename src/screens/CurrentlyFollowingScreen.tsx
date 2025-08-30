import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing } from '../constants/Colors';
import ScreenLayout from '../components/ScreenLayout';

export default function CurrentlyFollowingScreen() {
  const navigation = useNavigation();

  const RedSection = () => (
    <View style={styles.redContent}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Currently Following</Text>
      </View>
      
      <View style={styles.statsContainer}>
        <Text style={styles.mainStat}>3 Active Routines</Text>
        <Text style={styles.subStat}>Total progress: 67%</Text>
      </View>
      
      <View style={styles.overallProgressBar}>
        <View style={styles.overallProgressFill} />
      </View>
    </View>
  );

  const WhiteSection = () => (
    <View style={styles.whiteContent}>
      <Text style={styles.placeholderText}>
        Currently Following Screen - Coming Soon!
      </Text>
    </View>
  );

  return <ScreenLayout redSection={<RedSection />} whiteSection={<WhiteSection />} />;
}
const styles = StyleSheet.create({
  redContent: {
    flex: 1,
    paddingTop: 10,
  },
  whiteContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  backButton: {
    width: 35,
    height: 35,
    backgroundColor: Colors.black,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  backButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.white,
  },
  statsContainer: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  mainStat: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  subStat: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
  },
  overallProgressBar: {
    height: 8,
    backgroundColor: Colors.whiteTransparent,
    borderRadius: 4,
    overflow: 'hidden',
    marginHorizontal: 10,
  },
  overallProgressFill: {
    width: '67%',
    height: '100%',
    backgroundColor: Colors.white,
  },
  placeholderText: {
    fontSize: 16,
    color: Colors.gray,
    textAlign: 'center',
  },
});
