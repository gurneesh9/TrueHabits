import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors, Spacing } from '../constants/Colors';
import ScreenLayout from '../components/ScreenLayout';
import MainButton from '../components/MainButton';
import { RootStackParamList } from '../navigation/AppNavigator';

type SingleRoutineRouteProp = RouteProp<RootStackParamList, 'SingleRoutine'>;

const mockTasks = [
  { id: 1, name: 'Wake up at 6:00 AM', description: 'Start your day early', points: 15, completed: true },
  { id: 2, name: 'Drink 500ml water', description: 'Hydrate your body', points: 10, completed: true },
  { id: 3, name: '15-min meditation', description: 'Center your mind', points: 20, completed: true },
  { id: 4, name: 'Review daily goals', description: 'Plan your day', points: 15, completed: true },
  { id: 5, name: 'Healthy breakfast', description: 'Nourish your body', points: 15, completed: true },
  { id: 6, name: '30-min workout', description: 'Get your body moving', points: 25, completed: false },
];

export default function SingleRoutineScreen() {
  const navigation = useNavigation();
  const route = useRoute<SingleRoutineRouteProp>();
  const { routineName, publisherName } = route.params;

  const completedPoints = mockTasks
    .filter(task => task.completed)
    .reduce((sum, task) => sum + task.points, 0);

  const RedSection = () => (
    <View style={styles.redContent}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.routineTitle}>{routineName}</Text>
          <Text style={styles.publisherText}>Published by {publisherName}</Text>
        </View>
      </View>
      
      <View style={styles.publisherInfo}>
        <View style={styles.publisherAvatar} />
        <View>
          <Text style={styles.publisherName}>{publisherName}</Text>
          <Text style={styles.publisherRole}>Wellness Coach • 12k followers</Text>
        </View>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>1.2k</Text>
          <Text style={styles.statLabel}>Likes</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>567</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>234</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>
    </View>
  );

  const WhiteSection = () => (
    <View style={styles.whiteContent}>
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Your Progress</Text>
          <Text style={styles.progressPoints}>{completedPoints}/100 pts</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.progressSubtext}>Day 12 of following this routine</Text>
      </View>
      
      <View style={styles.actionButtons}>
        <MainButton title="Following" onPress={() => {}} style={styles.followingButton} />
        <MainButton title="❤️ Like" onPress={() => {}} variant="secondary" style={styles.actionButton} />
        <MainButton title="Share" onPress={() => {}} variant="secondary" style={styles.actionButton} />
      </View>
      
      <ScrollView style={styles.tasksList} showsVerticalScrollIndicator={false}>
        <Text style={styles.tasksTitle}>Today's Tasks</Text>
        {mockTasks.map((task) => (
          <View key={task.id} style={styles.taskItem}>
            <View style={[
              styles.taskCheckbox, 
              task.completed && styles.taskCheckboxChecked
            ]} />
            <View style={styles.taskInfo}>
              <Text style={styles.taskName}>{task.name}</Text>
              <Text style={styles.taskDescription}>{task.description}</Text>
            </View>
            <View style={styles.taskPoints}>
              <Text style={styles.taskPointsText}>{task.points}pts</Text>
            </View>
          </View>
        ))}
      </ScrollView>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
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
  headerInfo: {
    flex: 1,
  },
  routineTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 4,
  },
  publisherText: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
  },
  publisherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  publisherAvatar: {
    width: 50,
    height: 50,
    backgroundColor: Colors.whiteTransparent,
    borderRadius: 25,
    marginRight: Spacing.sm,
  },
  publisherName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 2,
  },
  publisherRole: {
    fontSize: 12,
    color: Colors.white,
    opacity: 0.8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.white,
    opacity: 0.8,
  },
  progressSection: {
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.black,
  },
  progressPoints: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.lightGray,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },
  progressFill: {
    width: '75%',
    height: '100%',
    backgroundColor: Colors.primary,
  },
  progressSubtext: {
    fontSize: 12,
    color: Colors.gray,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: Spacing.md,
  },
  followingButton: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  actionButton: {
    flex: 1,
  },
  tasksList: {
    flex: 1,
  },
  tasksTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: Spacing.md,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  taskCheckbox: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: Colors.black,
    borderRadius: 4,
    marginRight: Spacing.sm,
  },
  taskCheckboxChecked: {
    backgroundColor: Colors.black,
  },
  taskInfo: {
    flex: 1,
  },
  taskName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 2,
  },
  taskDescription: {
    fontSize: 12,
    color: Colors.gray,
  },
  taskPoints: {
    backgroundColor: Colors.black,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  taskPointsText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
});
