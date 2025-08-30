import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import CatalogScreen from '../screens/CatalogScreen';
import MyRoutinesScreen from '../screens/MyRoutinesScreen';
import CurrentlyFollowingScreen from '../screens/CurrentlyFollowingScreen';
import SingleRoutineScreen from '../screens/SingleRoutineScreen';

export type RootStackParamList = {
  Home: undefined;
  Search: undefined;
  Catalog: undefined;
  MyRoutines: undefined;
  CurrentlyFollowing: undefined;
  SingleRoutine: {
    routineId: string;
    routineName: string;
    publisherName: string;
  };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#dc2626" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, // We'll create custom headers
          cardStyle: { backgroundColor: '#ffffff' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="Catalog" component={CatalogScreen} />
        <Stack.Screen name="MyRoutines" component={MyRoutinesScreen} />
        <Stack.Screen name="CurrentlyFollowing" component={CurrentlyFollowingScreen} />
        <Stack.Screen name="SingleRoutine" component={SingleRoutineScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
