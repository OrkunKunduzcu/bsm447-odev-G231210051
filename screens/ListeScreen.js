import { useEffect, useState } from "react";
import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
const API_URL = "https://ghibliapi.vercel.app/locations";

export default function ListeScreen({ navigation }) {
  const [mekanlar, setMekanlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState("");

  async function veriyiCek() {
    setYukleniyor(true);
    setHata(null);
    try {
      const cevap = await fetch(API_URL);
      if (!cevap.ok) {
        throw new Error("Sunucu hatası: " + cevap.status);
      }
      const veri = await cevap.json();
      setMekanlar(veri);
    } catch (e) {
      setHata("Veri alınamadı. İnternet bağlantını kontrol et.");
    } finally {
      setYukleniyor(false);
    }
  }

  useEffect(() => {
    veriyiCek();
  }, []);

  const filtrelenmis = mekanlar.filter((mekan) =>
    mekan.name.toLowerCase().includes(arama.trim().toLowerCase())
  );

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
        <Text style={styles.yazi}>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.ortala}>
        <Text style={styles.hata}>{hata}</Text>
        <Button title="Tekrar dene" onPress={veriyiCek} />
      </View>
    );
  }

  return (
    <View style={styles.kok}>
      <TextInput
        style={styles.arama}
        placeholder="Mekân ara…"
        placeholderTextColor="#888"
        value={arama}
        onChangeText={setArama}
        autoCorrect={false}
        autoCapitalize="none"
      />
      <FlatList
        data={filtrelenmis}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.bos}>Sonuç bulunamadı</Text>}
        renderItem={({ item }) => (
            <Pressable
            style={styles.satir}
            onPress={() => navigation.navigate("Detay", { mekan: item })}
          >
            <View style={styles.daire}>
              <Text style={styles.daireYazi}>{item.name.charAt(0).toUpperCase()}</Text>
            </View>
            <Text style={styles.baslik}>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kok: { flex: 1, backgroundColor: "#fff" },
  ortala: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, backgroundColor: "#fff" },
  yazi: { color: "#000" },
  hata: { color: "crimson", textAlign: "center", paddingHorizontal: 24 },
  arama: {
    margin: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    fontSize: 16,
    color: "#000",
    backgroundColor: "#fff",
  },
  bos: { textAlign: "center", padding: 24, color: "#555" },
  satir: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  daire: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1d4ed8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  daireYazi: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  baslik: { fontSize: 18, color: "#000", flex: 1 },
});