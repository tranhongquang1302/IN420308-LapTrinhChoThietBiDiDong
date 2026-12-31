import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { BookingsProvider } from './context/BookingsContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ToastProvider } from './context/ToastContext';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <FavoritesProvider>
      <BookingsProvider>
        <ToastProvider>
          <NavigationContainer>
            <AppNavigator />
            <StatusBar style="auto" />
          </NavigationContainer>
        </ToastProvider>
      </BookingsProvider>
    </FavoritesProvider>
  );
}
