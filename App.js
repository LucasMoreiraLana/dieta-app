
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import { Home } from './src/screens/Home';
import { Statistics } from './src/screens/Statistics';
import { NewMeal } from './src/screens/NewMeal';
import { MealDetails } from './src/screens/MealDetails';
import { Feedback } from './src/screens/Feedback';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Statistics" component={Statistics} />
        <Stack.Screen name="NewMeal" component={NewMeal} />
        <Stack.Screen name="MealDetails" component={MealDetails} />
        <Stack.Screen name="Feedback" component={Feedback} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
