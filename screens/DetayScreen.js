import { StyleSheet, Text, View } from "react-native";

function goster(deger) {
  return !deger || deger === "TODO" ? "Bilinmiyor" : deger;
}

export default function DetayScreen({ route }) {
  const { mekan } = route.params;

  return (
    <View style={styles.kok}>
      <Text style={styles.baslik}>{mekan.name}</Text>
      <Text style={styles.satir}>İklim: {goster(mekan.climate)}</Text>
      <Text style={styles.satir}>Arazi: {goster(mekan.terrain)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kok: { flex: 1, backgroundColor: "#fff", padding: 16, gap: 8 },
  baslik: { fontSize: 24, fontWeight: "bold", color: "#000" },
  satir: { fontSize: 16, color: "#000" },
});