import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/Home';
import { RootStackParamList } from './types';
import ChatScreen from '../screens/Chat/ChatScreen';
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
         <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="ChatUI" component={ChatScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
