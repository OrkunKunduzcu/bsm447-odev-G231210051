import { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { kayitlariGetir } from "../storage";

export default function KaydedilenlerScreen({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setKayitlar);
    }, [])
  );

  if (kayitlar.length === 0) {
    return (
      <View style={styles.bos}>
        <Text style={styles.bosYazi}>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.kok}
      data={kayitlar}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate("Detay", { mekan: item })}
        >
          <Text style={styles.baslik}>{item.name}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  kok: { flex: 1, backgroundColor: "#fff" },
  bos: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  bosYazi: { color: "#555", fontSize: 16 },
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#ddd" },
  baslik: { fontSize: 18, color: "#000" },
});