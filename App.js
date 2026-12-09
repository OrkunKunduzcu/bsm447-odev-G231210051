import { Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ListeScreen from "./screens/ListeScreen";
import KaydedilenlerScreen from "./screens/KaydedilenlerScreen";
import DetayScreen from "./screens/DetayScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{ title: "Mekânlar", tabBarIcon: () => <Text>📋</Text> }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{ tabBarIcon: () => <Text>⭐</Text> }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen
          name="Detay"
          component={DetayScreen}
          options={({ route }) => ({ title: route.params.mekan.name })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}