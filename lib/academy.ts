// The academy's own public facts, as published on daralhamdacademy.com. They
// apply until the administration saves its own in Site settings or in the
// pricing page; prices are USD per teaching hour, in the order of PLANS.
export const ACADEMY = {
  whatsapp: "447950425560",
  phone: "+447930187430",
  email: "info@daralhamdacademy.com",
  address: "Britain",
  arAddress: "بريطانيا",
  facebook: "https://www.facebook.com/profile.php?id=61592841958216",
};
export const PLANS = [
  { en: "Private Classes", ar: "الخطة الفردية", rate: 27 },
  { en: "Small Group", ar: "المجموعة الصغيرة", rate: 17 },
  { en: "Value Group", ar: "المجموعة الاقتصادية", rate: 13 },
].map((p) => ({ ...p, min: 5, max: 40 }));
export const RATES = PLANS.map((p) => p.rate);
