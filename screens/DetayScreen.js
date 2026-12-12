import { useEffect, useState } from "react";
import { Alert, Pressable, Share, StyleSheet, Text, View } from "react-native";
import { cikar, kayitlariGetir, kaydet } from "../storage";

function goster(deger) {
  return !deger || deger === "TODO" ? "Bilinmiyor" : deger;
}

export default function DetayScreen({ route }) {
  const { mekan } = route.params;
  const filmUrl = mekan.films && mekan.films[0];

  const [filmAdi, setFilmAdi] = useState(null);
  const [filmYukleniyor, setFilmYukleniyor] = useState(true);
  const [filmHata, setFilmHata] = useState(false);
  const [kayitli, setKayitli] = useState(false);

  useEffect(() => {
    async function filmiCek() {
      if (!filmUrl) {
        setFilmHata(true);
        setFilmYukleniyor(false);
        return;
      }
      try {
        const cevap = await fetch(filmUrl);
        if (!cevap.ok) {
          throw new Error("Sunucu hatası: " + cevap.status);
        }
        const film = await cevap.json();
        setFilmAdi(film.title);
      } catch (e) {
        setFilmHata(true);
      } finally {
        setFilmYukleniyor(false);
      }
    }
    filmiCek();
  }, [filmUrl]);

  useEffect(() => {
    kayitlariGetir().then((liste) => {
      setKayitli(liste.some((k) => k.id === mekan.id));
    });
  }, [mekan.id]);

  async function kaydetDegistir() {
    if (kayitli) {
      await cikar(mekan.id);
      setKayitli(false);
    } else {
      await kaydet(mekan);
      setKayitli(true);
    }
  }

  async function paylas() {
    const baglanti = mekan.url ? "\n" + mekan.url : "";
    const mesaj =
      mekan.name +
      "\nİklim: " + goster(mekan.climate) +
      "\nArazi: " + goster(mekan.terrain) +
      baglanti;
    try {
      await Share.share({ message: mesaj });
    } catch (e) {
      Alert.alert("Paylaşılamadı", "Paylaşma sırasında bir sorun oluştu.");
    }
  }

  let filmMetni;
  if (filmYukleniyor) {
    filmMetni = "Yükleniyor…";
  } else if (filmHata) {
    filmMetni = "Film bilgisi alınamadı";
  } else {
    filmMetni = filmAdi;
  }

  return (
    <View style={styles.kok}>
      <Text style={styles.baslik}>{mekan.name}</Text>
      <View style={styles.bilgiSatiri}>
        <Text style={styles.etiket}>İklim</Text>
        <Text style={styles.deger}>{goster(mekan.climate)}</Text>
      </View>
      <View style={styles.bilgiSatiri}>
        <Text style={styles.etiket}>Arazi</Text>
        <Text style={styles.deger}>{goster(mekan.terrain)}</Text>
      </View>
      <View style={styles.bilgiSatiri}>
        <Text style={styles.etiket}>İlk film</Text>
        <Text style={styles.deger}>{filmMetni}</Text>
      </View>

      <Pressable
        style={[styles.dugme, kayitli && styles.dugmeKayitli]}
        onPress={kaydetDegistir}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? "Kaydedilenlerden çıkar" : "Kaydet"}
        </Text>
      </Pressable>

      <Pressable style={styles.paylasDugme} onPress={paylas}>
        <Text style={styles.paylasYazi}>Paylaş</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  kok: { flex: 1, backgroundColor: "#fff", padding: 16, gap: 8 },
  baslik: { fontSize: 24, fontWeight: "bold", color: "#000" },
  satir: { fontSize: 16, color: "#000" },
    bilgiSatiri: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  etiket: { fontSize: 16, color: "#666" },
  deger: { fontSize: 16, color: "#000", fontWeight: "600", flexShrink: 1, textAlign: "right", marginLeft: 12 },
  dugme: {
    marginTop: 16,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#2563eb",
  },
  dugmeKayitli: { backgroundColor: "#dc2626" },
  dugmeYazi: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  paylasDugme: {
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2563eb",
  },
  paylasYazi: { color: "#2563eb", fontSize: 16, fontWeight: "bold" },
});