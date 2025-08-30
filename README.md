# TrueHabits - Authentic Routine Sharing App

A React Native + Expo app for sharing authentic daily routines and building wellness communities.

## 🎨 Design System

- **Red Section**: #dc2626 (top half of each screen)
- **White Section**: #ffffff (bottom half of each screen) 
- **Interactive Elements**: #1a1a1a (matte black buttons, icons, etc.)

## 📱 Current Screens

### ✅ Implemented
- **HomeScreen** - Main navigation with Catalog, My Routines, Currently Following
- **SearchScreen** - Search routines by user, category, type with filters
- **SingleRoutineScreen** - Detailed routine view with tasks, progress, social stats
- **CatalogScreen** - Placeholder for liked + published routines
- **MyRoutinesScreen** - Placeholder for created routines (drafts + published)  
- **CurrentlyFollowingScreen** - Placeholder for active routine participation

### 🚧 Ready to Expand
All screens have the basic structure and can be enhanced with:
- Real data integration
- Task completion functionality
- Social features (likes, follows, comments)
- Profile management
- Routine creation flow
- Progress tracking
- Community features

## 🚀 Getting Started

```bash
# Install dependencies (already done)
npm install

# Start the development server
npm start
# or specify port if needed
npx expo start --port 8082

# Run on specific platforms
npm run android
npm run ios
npm run web
```

## 📁 Project Structure

```
src/
  ├── components/          # Reusable components
  │   ├── ScreenLayout.tsx # Red/white split layout
  │   └── MainButton.tsx   # Matte black buttons
  ├── constants/
  │   └── Colors.ts       # Design system colors
  ├── navigation/
  │   └── AppNavigator.tsx # Stack navigation
  └── screens/            # All screen components
      ├── HomeScreen.tsx
      ├── SearchScreen.tsx
      ├── SingleRoutineScreen.tsx
      ├── CatalogScreen.tsx
      ├── MyRoutinesScreen.tsx
      └── CurrentlyFollowingScreen.tsx
```

## 🎯 Next Steps

1. **Enhance existing screens** with real functionality
2. **Add data layer** - state management, API calls
3. **Implement social features** - likes, follows, comments
4. **Build routine creation flow**
5. **Add user authentication**
6. **Implement progress tracking**
7. **Add community features** - chat, coaching

## 🔧 Technical Notes

- Uses React Navigation 6 for navigation
- Expo SDK ~53.0.22
- TypeScript enabled
- Custom layout component for consistent red/white design
- Matte black (#1a1a1a) for all interactive elements
- Mock data currently used for development

The app is ready for you to continue development from this solid foundation!
