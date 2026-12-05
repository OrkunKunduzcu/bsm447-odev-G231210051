import { View } from "react-native";
import ListeScreen from "./screens/ListeScreen";

export default function App() {
  return (
    <View style={{ flex: 1, paddingTop: 60, backgroundColor: "#fff" }}>
      <ListeScreen />
    </View>
  );
}