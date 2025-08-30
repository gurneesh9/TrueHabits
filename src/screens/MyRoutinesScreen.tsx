import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing } from '../constants/Colors';
import ScreenLayout from '../components/ScreenLayout';

export default function MyRoutinesScreen() {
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
        <Text style={styles.headerTitle}>My Routines</Text>
        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createButtonText}>+ Create</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.subtitle}>Your created routines (drafts + published)</Text>
    </View>
  );

  const WhiteSection = () => (
    <View style={styles.whiteContent}>
      <Text style={styles.placeholderText}>
        My Routines Screen - Coming Soon!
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
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  backButton: {
    width: 35,
    height: 35,
    backgroundColor: Colors.black,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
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
    flex: 1,
    textAlign: 'center',
  },
  createButton: {
    backgroundColor: Colors.black,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  createButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: Colors.gray,
    textAlign: 'center',
  },
});
