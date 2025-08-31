import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';
import ScreenLayout from '../components/ScreenLayout';
import MainButton from '../components/MainButton';
import { RootStackParamList } from '../navigation/AppNavigator';
import BottomNavigationBar from '../components/BottomNavigationBar';

type SearchScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Search'>;

const mockRoutines = [
  {
    id: '1',
    name: 'Morning Energy Boost',
    publisher: '@wellness_sarah',
    likes: 1200,
    followers: 567,
    completed: 234,
  },
  {
    id: '2',
    name: 'Evening Wind Down',
    publisher: '@mindful_mike',
    likes: 890,
    followers: 423,
    completed: 156,
  },
  {
    id: '3',
    name: 'Productivity Flow',
    publisher: '@focus_coach',
    likes: 2100,
    followers: 789,
    completed: 345,
  },
];

export default function SearchScreen() {
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Morning', 'Evening', 'Fitness', 'Wellness'];
  const RedSection = () => (
    <View style={styles.redContent}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search Routines</Text>
      </View>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search by user, category, type..."
        placeholderTextColor={Colors.whiteTransparent}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterChip,
              activeFilter === filter && styles.activeFilterChip
            ]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text style={[
              styles.filterText,
              activeFilter === filter && styles.activeFilterText
            ]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
  const WhiteSection = () => (
    <View style={{flex: 1}}>
    <ScrollView style={styles.whiteContent} showsVerticalScrollIndicator={false}>
      {mockRoutines.map((routine) => (
        <TouchableOpacity
          key={routine.id}
          style={styles.routineCard}
          onPress={() => navigation.navigate('SingleRoutine', {
            routineId: routine.id,
            routineName: routine.name,
            publisherName: routine.publisher,
          })}
        >
          <View style={styles.routineHeader}>
            <View style={styles.avatar} />
            <View style={styles.routineInfo}>
              <Text style={styles.routineName}>{routine.name}</Text>
              <Text style={styles.publisherName}>by {routine.publisher}</Text>
            </View>
          </View>
          <View style={styles.engagementStats}>
            <Text style={styles.statText}>❤️ {routine.likes}</Text>
            <Text style={styles.statText}>👥 {routine.followers} following</Text>
            <Text style={styles.statText}>✅ {routine.completed} completed</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
    <BottomNavigationBar activeTab='search'/>
    </View>

  );

  return <ScreenLayout children={undefined} redSection={<RedSection />} whiteSection={<WhiteSection />} />;
}
const styles = StyleSheet.create({
  redContent: {
    flex: 1,
    paddingTop: 10,
  },
  whiteContent: {
    flex: 1,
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
  searchInput: {
    backgroundColor: Colors.black,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    color: Colors.white,
    fontSize: 16,
    marginBottom: Spacing.md,
  },
  filtersContainer: {
    flexDirection: 'row',
  },
  filterChip: {
    backgroundColor: Colors.black,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: Spacing.sm,
  },
  activeFilterChip: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    color: Colors.white,
    fontSize: 12,
  },
  activeFilterText: {
    fontWeight: 'bold',
  },
  routineCard: {
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  routineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: Colors.black,
    borderRadius: 20,
    marginRight: Spacing.sm,
  },
  routineInfo: {
    flex: 1,
  },
  routineName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 2,
  },
  publisherName: {
    fontSize: 12,
    color: Colors.gray,
  },
  engagementStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statText: {
    fontSize: 11,
    color: Colors.gray,
  },
});
