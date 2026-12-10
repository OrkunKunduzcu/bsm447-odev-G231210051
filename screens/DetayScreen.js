import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

function goster(deger) {
  return !deger || deger === "TODO" ? "Bilinmiyor" : deger;
}

export default function DetayScreen({ route }) {
  const { mekan } = route.params;
  const filmUrl = mekan.films && mekan.films[0];

  const [filmAdi, setFilmAdi] = useState(null);
  const [filmYukleniyor, setFilmYukleniyor] = useState(true);
  const [filmHata, setFilmHata] = useState(false);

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
      <Text style={styles.satir}>İklim: {goster(mekan.climate)}</Text>
      <Text style={styles.satir}>Arazi: {goster(mekan.terrain)}</Text>
      <Text style={styles.satir}>İlk film: {filmMetni}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kok: { flex: 1, backgroundColor: "#fff", padding: 16, gap: 8 },
  baslik: { fontSize: 24, fontWeight: "bold", color: "#000" },
  satir: { fontSize: 16, color: "#000" },
});