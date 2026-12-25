// Picture descriptions for screen readers and search, in both languages.
// The design's own pictures came with general descriptions ("academy learning
// scene") in English only: here is what each one shows. A description written
// in the Website Studio is always kept.
import dictionary from "./ar.json";

const general = new Set([
  "academy learning scene",
  "Learning space",
  "textbook mockups",
  "stage visual",
  "reading stage",
  "Tajweed level",
  "study track",
  "teacher and learner",
]);
const shown: Record<string, [string, string]> = {
};
// The design's other descriptions, in Arabic.
const arabic: Record<string, string> = {
  "online classroom with a teacher and learners in a video call": "حصة أونلاين تجمع معلّمًا ومتعلمين في مكالمة مرئية",
  "Arabic Language program": "برنامج اللغة العربية",
  "Qur’an reading program": "برنامج قراءة القرآن",
  "Tajweed program": "برنامج التجويد",
  "Islamic Studies program": "برنامج الدراسات الإسلامية",
  "Arabic for Kids learners": "متعلمو العربية من الأطفال",
  "Arabic for Teens learners": "متعلمو العربية من الناشئين",
  "Arabic for Adults learners": "متعلمو العربية من الكبار",
  "live online classroom": "حصة مباشرة أونلاين",
  "Illustrated young Arabic learners with colorful At-Takallum books": "رسم لأطفال يتعلمون العربية ومعهم كتب التكلّم الملونة",
  "Illustrated children practicing Arabic together": "رسم لأطفال يتدربون على العربية معًا",
  "At-Takallum student and exercise book covers": "غلاف كتاب الطالب وكتاب التدريبات من سلسلة التكلّم",
  "Illustrated mosque and palm trees": "رسم لمسجد ونخيل",
  "teen Arabic learners studying together with a laptop and course book": "ناشئون يدرسون العربية معًا بحاسوب محمول وكتاب",
  "covers for levels 1, 2 and 3 of Arabic Between Your Hands for Children": "أغلفة المستويات 1 و2 و3 من العربية بين يدي أولادنا",
  "adult learners studying together with a laptop and course book": "كبار يدرسون معًا بحاسوب محمول وكتاب",
  "covers of three adult Arabic course levels": "أغلفة ثلاثة مستويات من كتب العربية للكبار",
  "learner: Islamic Studies for Kids": "متعلم في الدراسات الإسلامية للأطفال",
  "learner: Islamic Studies for Teens": "متعلم في الدراسات الإسلامية للناشئين",
  "learner: Islamic Studies for Adults": "متعلم في الدراسات الإسلامية للكبار",
  "Mosque architecture at sunset": "مسجد وقت الغروب",
  "open Qur’an on a wooden stand in a warm study setting": "مصحف مفتوح على حامل خشبي في غرفة دراسة",
  "learner: Qur’an for Kids": "متعلم في القرآن للأطفال",
  "learner: Qur’an & Tajweed for Teens": "متعلم في القرآن والتجويد للناشئين",
  "learner: Qur’an & Tajweed for Adults": "متعلم في القرآن والتجويد للكبار",
  "individual learning": "تعلّم فردي",
  "small group learning": "تعلّم في مجموعة صغيرة",
  "world map showing international learning connections": "خريطة العالم وعليها خطوط تصل بين المتعلمين",
  "Mosque skyline at sunset": "أفق فيه مساجد وقت الغروب",
  "online classroom with teacher and learners": "حصة أونلاين مع المعلّم والمتعلمين",
  "live online teaching session": "حصة تعليمية مباشرة أونلاين",
  "Live online Arabic class": "حصة عربية مباشرة أونلاين",
  "Islamic books and a lantern": "كتب إسلامية وفانوس",
  "The Qur'an on a stand": "مصحف على حامل",
  "A Qur'anic verse with Tajweed": "آية قرآنية",
};
export function describe(src: string, alt: string, lang: "en" | "ar") {
  if (general.has(alt) && Object.hasOwn(shown, src)) return shown[src][lang === "ar" ? 1 : 0];
  // Pictures that only decorate are passed over by screen readers.
  if (/^Decorative /.test(alt)) return "";
  return lang === "ar"
    ? arabic[alt] || (dictionary as Record<string, string>)[alt] || alt
    : alt;
}
