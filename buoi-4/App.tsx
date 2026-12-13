import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { FavoritesProvider } from './context/FavoritesContext';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <AppNavigator />
        <StatusBar style="auto" />
      </NavigationContainer>
    </FavoritesProvider>
  );
}
