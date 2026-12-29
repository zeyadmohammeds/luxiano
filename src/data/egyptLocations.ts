export interface EgyptGovernorate {
  nameEn: string;
  nameAr: string;
  cities: string[];
}

export const egyptGovernorates: EgyptGovernorate[] = [
  {
    nameEn: "Cairo",
    nameAr: "القاهرة",
    cities: ["New Cairo", "Nasr City", "Maadi", "Heliopolis", "Zamalek", "Madinaty", "Rehab", "Downtown"],
  },
  {
    nameEn: "Giza",
    nameAr: "الجيزة",
    cities: ["Sheikh Zayed", "6th of October", "Dokki", "Mohandessin", "Haram", "Faisal"],
  },
  {
    nameEn: "Alexandria",
    nameAr: "الإسكندرية",
    cities: ["Smouha", "Gleem", "Stanley", "Sidi Gaber", "Miami", "Borg El Arab"],
  },
  {
    nameEn: "Dakahlia",
    nameAr: "الدقهلية",
    cities: ["Mansoura", "Talkha", "Mit Ghamr"],
  },
  {
    nameEn: "Gharbia",
    nameAr: "الغربية",
    cities: ["Tanta", "El Mahalla El Kubra"],
  },
  {
    nameEn: "Sharqia",
    nameAr: "الشرقية",
    cities: ["Zagazig", "10th of Ramadan"],
  },
  {
    nameEn: "Qalyubia",
    nameAr: "القليوبية",
    cities: ["Banha", "Obour City", "Shubra El Kheima"],
  },
  {
    nameEn: "Red Sea",
    nameAr: "البحر الأحمر",
    cities: ["Hurghada", "El Gouna"],
  },
  {
    nameEn: "Port Said",
    nameAr: "بورسعيد",
    cities: ["Port Said", "Port Fouad"],
  },
  {
    nameEn: "Ismailia",
    nameAr: "الإسماعيلية",
    cities: ["Ismailia"],
  },
  {
    nameEn: "Suez",
    nameAr: "السويس",
    cities: ["Suez"],
  },
  {
    nameEn: "Assiut",
    nameAr: "أسيوط",
    cities: ["Assiut", "New Assiut"],
  },
];

/**
 * Validates standard Egyptian mobile numbers: 010, 011, 012, 015 (with optional +20 / 20 prefix).
 */
export function isValidEgyptianPhone(input: string): boolean {
  const cleaned = input.replace(/[\s()-]/g, "");
  return /^(?:\+?20)?0?1[0125]\d{8}$/.test(cleaned);
}
