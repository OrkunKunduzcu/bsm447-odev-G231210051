import { StyleSheet, Text, View } from "react-native";

export default function KaydedilenlerScreen() {
  return (
    <View style={styles.kok}>
      <Text style={styles.yazi}>Henüz kayıt yok</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kok: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  yazi: { color: "#555", fontSize: 16 },
});