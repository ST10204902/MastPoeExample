import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AddMenuScreen } from './src/screens/AddMenuScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { MenuItemsProvider } from './src/context/MenuItemsContext';
import { paperTheme } from './src/theme/paperTheme';

export type RootTabParamList = {
  Menu: undefined;
  AddDish: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const tabIcons: Record<keyof RootTabParamList, keyof typeof MaterialCommunityIcons.glyphMap> = {
  Menu: 'silverware-fork-knife',
  AddDish: 'plus-circle',
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={paperTheme}>
        <MenuItemsProvider>
          <NavigationContainer>
            <StatusBar style="light" backgroundColor={paperTheme.colors.primary} />
            <Tab.Navigator
              screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: paperTheme.colors.primary,
                tabBarInactiveTintColor: paperTheme.colors.outline,
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons name={tabIcons[route.name]} color={color} size={size} />
                ),
              })}
            >
              <Tab.Screen name="Menu" component={HomeScreen} options={{ title: 'Menu' }} />
              <Tab.Screen name="AddDish" component={AddMenuScreen} options={{ title: 'Add Dish' }} />
            </Tab.Navigator>
          </NavigationContainer>
        </MenuItemsProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
