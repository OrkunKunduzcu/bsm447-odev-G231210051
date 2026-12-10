import AsyncStorage from "@react-native-async-storage/async-storage";

const ANAHTAR = "kaydedilenler";

export async function kayitlariGetir() {
  try {
    const metin = await AsyncStorage.getItem(ANAHTAR);
    return metin ? JSON.parse(metin) : [];
  } catch (e) {
    return [];
  }
}

async function kayitlariYaz(liste) {
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

export async function kaydet(mekan) {
  const liste = await kayitlariGetir();
  if (liste.some((k) => k.id === mekan.id)) {
    return liste;
  }
  const yeni = [{ ...mekan, kayitTarihi: new Date().toISOString() }, ...liste];
  await kayitlariYaz(yeni);
  return yeni;
}

export async function cikar(id) {
  const liste = await kayitlariGetir();
  const yeni = liste.filter((k) => k.id !== id);
  await kayitlariYaz(yeni);
  return yeni;
}