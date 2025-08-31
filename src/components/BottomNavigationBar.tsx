import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StackNavigationProp } from "@react-navigation/stack";
import { Colors } from "../constants/Colors";
import { RootStackParamList } from "../navigation/AppNavigator";

type NavigationProp = StackNavigationProp<RootStackParamList>;

interface BottomNavigationBarProps {
  activeTab: 'home' | 'search' | 'profile';
}

export default function BottomNavigationBar({ activeTab }: BottomNavigationBarProps) {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container ]}>
      {/* Home Icon */}
      <TouchableOpacity 
        style={styles.navButton}
        onPress={() => navigation.navigate('Home')}
      >
        <View style={[
          styles.icon, 
          activeTab === 'home' && styles.activeIcon
        ]}>
          <View style={styles.homeIcon} />
        </View>
      </TouchableOpacity>

      {/* Search Icon */}
      <TouchableOpacity 
        style={styles.navButton}
        onPress={() => navigation.navigate('Search')}
      >
        <View style={[
          styles.icon,
          activeTab === 'search' && styles.activeIcon
        ]}>
          <View style={styles.searchIcon} />
          <View style={styles.searchIconHandle} />
        </View>
      </TouchableOpacity>

      {/* Profile Icon */}
      <TouchableOpacity 
        style={styles.navButton}
        onPress={() => {
          // Navigate to profile screen when you create it
          console.log('Profile pressed');
        }}
      >
        <View style={[
          styles.icon,
          activeTab === 'profile' && styles.activeIcon
        ]}>
          <View style={styles.profileIcon} />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: Colors.black,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderRadius: '5%',
    borderTopColor: Colors.gray,
    overflow: 'hidden'
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 0,
    height: 60
  },
  icon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  activeIcon: {
    // You can add a background or border for active state
    backgroundColor: Colors.primary,
    borderRadius: 4,
    width: 28,
    height: 28,
  },
  // Home icon (simple house shape)
  homeIcon: {
    width: 16,
    height: 16,
    backgroundColor: Colors.white,
    borderRadius: 2,
    position: 'absolute',
  },
  // Search icon (circle + handle)
  searchIcon: {
    width: 16,
    height: 16,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.white,
    position: 'absolute',
    top: 2,
    left: 2,
  },
  searchIconHandle: {
    width: 6,
    height: 2,
    backgroundColor: Colors.white,
    position: 'absolute',
    bottom: 2,
    right: 2,
    transform: [{ rotate: '45deg' }],
  },
  // Profile icon (simple circle)
  profileIcon: {
    width: 16,
    height: 16,
    backgroundColor: Colors.white,
    borderRadius: 8,
    position: 'absolute'
  },
});
