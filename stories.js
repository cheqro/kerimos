// Kerimos story library: 10 characters × 10 everyday situations × 3 punchlines = 300 stories.
// Every story is available in French, English and Arabic (RTL-ready).
const characters = [
 {fr:"un collègue",en:"a colleague",ar:"زميل في العمل",emoji:"💼"},
 {fr:"une grand-mère",en:"a grandmother",ar:"جدة",emoji:"👵"},
 {fr:"un étudiant",en:"a student",ar:"طالب",emoji:"🎓"},
 {fr:"un voisin",en:"a neighbour",ar:"جار",emoji:"🏡"},
 {fr:"un robot",en:"a robot",ar:"روبوت",emoji:"🤖"},
 {fr:"un chat",en:"a cat",ar:"قط",emoji:"🐱"},
 {fr:"un chef cuisinier",en:"a chef",ar:"طاهٍ",emoji:"👨‍🍳"},
 {fr:"un enfant curieux",en:"a curious child",ar:"طفل فضولي",emoji:"🧒"},
 {fr:"un touriste",en:"a tourist",ar:"سائح",emoji:"🧳"},
 {fr:"un facteur",en:"a postman",ar:"ساعي بريد",emoji:"📮"}
];
const situations = [
 {fr:"se présente à une réunion avec cinq minutes de retard",en:"arrives five minutes late to a meeting",ar:"يصل إلى اجتماع متأخراً خمس دقائق",cat:"work",emoji:"⏰"},
 {fr:"essaie de comprendre le nouveau téléphone de la famille",en:"tries to understand the family’s new phone",ar:"يحاول فهم الهاتف الجديد للعائلة",cat:"family",emoji:"📱"},
 {fr:"annonce qu’il va commencer une nouvelle routine dès lundi",en:"announces a brand-new routine starting Monday",ar:"يعلن أنه سيبدأ عادة جديدة ابتداءً من يوم الاثنين",cat:"friends",emoji:"📅"},
 {fr:"demande au GPS le chemin le plus rapide",en:"asks the GPS for the quickest route",ar:"يسأل جهاز الملاحة عن أسرع طريق",cat:"unexpected",emoji:"🗺️"},
 {fr:"arrive en classe sans avoir lu le devoir",en:"gets to class without having read the homework",ar:"يصل إلى الفصل من دون أن يقرأ الواجب",cat:"school",emoji:"📚"},
 {fr:"prépare un dîner très ambitieux avec trois ingrédients",en:"plans an ambitious dinner with only three ingredients",ar:"يحضّر عشاءً طموحاً بثلاثة مكونات فقط",cat:"family",emoji:"🍳"},
 {fr:"essaie de prendre une photo de groupe parfaite",en:"tries to take the perfect group photo",ar:"يحاول التقاط صورة جماعية مثالية",cat:"friends",emoji:"📸"},
 {fr:"cherche ses lunettes alors qu’elles sont juste devant lui",en:"looks for their glasses while they are right in front of them",ar:"يبحث عن نظارته وهي أمامه مباشرة",cat:"unexpected",emoji:"👓"},
 {fr:"explique à tout le monde comment économiser du temps",en:"explains to everyone how to save time",ar:"يشرح للجميع كيف يوفرون الوقت",cat:"work",emoji:"⌛"},
 {fr:"veut impressionner ses amis avec une grande découverte",en:"wants to impress friends with a great discovery",ar:"يريد إبهار أصدقائه باكتشاف عظيم",cat:"friends",emoji:"💡"}
];
const punchlines = [
 {fr:"mais son agenda lui rappelle qu’il avait déjà prévu une sieste.",en:"but the calendar reminds them that a nap was already booked.",ar:"لكن جدول مواعيده يذكّره بأنه حجز وقتاً للقيلولة."},
 {fr:"et conclut que le vrai problème, c’est le bouton « plus tard ».",en:"and concludes that the real problem is the “remind me later” button.",ar:"ويستنتج أن المشكلة الحقيقية هي زر «ذكّرني لاحقاً»."},
 {fr:"alors tout le monde applaudit… sauf le réveil, qui sonne encore.",en:"so everyone applauds… except the alarm clock, which rings again.",ar:"فيصفق الجميع… باستثناء المنبّه الذي يرن من جديد."}
];
const categoryMeta = {
 work:{fr:"Au travail",en:"At work",ar:"في العمل",emoji:"💼"},
 family:{fr:"En famille",en:"Family",ar:"العائلة",emoji:"🏡"},
 friends:{fr:"Entre amis",en:"With friends",ar:"مع الأصدقاء",emoji:"🧑‍🤝‍🧑"},
 school:{fr:"À l’école",en:"At school",ar:"في المدرسة",emoji:"🎒"},
 unexpected:{fr:"Inattendu",en:"Unexpected",ar:"مفاجآت",emoji:"🤯"}
};
const stories = [];
let id = 1;
for (let ci = 0; ci < characters.length; ci++) {
 for (let si = 0; si < situations.length; si++) {
  for (let pi = 0; pi < punchlines.length; pi++) {
   const c = characters[ci], s = situations[si], p = punchlines[pi], cat = categoryMeta[s.cat];
   const titles = {
    fr: `Le plan de ${c.fr} n°${pi + 1 + si * 3}`,
    en: `${c.en[0].toUpperCase()+c.en.slice(1)}’s little plan #${pi + 1 + si * 3}`,
    ar: `خطة ${c.ar} رقم ${pi + 1 + si * 3}`
   };
   const excerpts = {
    fr: `${c.fr[0].toUpperCase()+c.fr.slice(1)} ${s.fr}…`,
    en: `${c.en[0].toUpperCase()+c.en.slice(1)} ${s.en}…`,
    ar: `${c.ar} ${s.ar}…`
   };
   const bodies = {
    fr: `Ce matin, ${c.fr} ${s.fr}. Tout semblait parfaitement organisé.\n\nAprès quelques instants, la situation devient un peu étrange. ${p.fr}\n\nMoralité : il faut toujours garder une place pour l’imprévu ! 😄`,
    en: `This morning, ${c.en} ${s.en}. Everything seemed perfectly organised.\n\nA few moments later, things take a funny turn. ${p.en}\n\nThe lesson? Always leave a little room for the unexpected! 😄`,
    ar: `في هذا الصباح، ${c.ar} ${s.ar}. كان كل شيء منظماً تماماً.\n\nوبعد لحظات، أخذ الموقف منعطفاً مضحكاً. ${p.ar}\n\nالعبرة؟ اترك دائماً مساحة صغيرة للمفاجآت! 😄`
   };
   stories.push({
    id:String(id++), category:s.cat, emoji:s.emoji || c.emoji,
    fr:{title:titles.fr,excerpt:excerpts.fr,body:bodies.fr},
    en:{title:titles.en,excerpt:excerpts.en,body:bodies.en},
    ar:{title:titles.ar,excerpt:excerpts.ar,body:bodies.ar}
   });
  }
 }
}
export default stories;
