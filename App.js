import React, { useMemo, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const LANGS = {
  fr: {
    name: 'Français', dir: 'ltr', tagline: 'La bonne humeur, en quelques lignes.',
    heroEyebrow: 'TON PETIT MOMENT DE JOIE ✨', heroTitle: 'Une pause.\nUn sourire.',
    heroSub: 'Des histoires courtes pour rire un peu plus chaque jour.',
    read: 'Lire une histoire', discover: 'À découvrir', favorites: 'Tes favoris',
    search: 'Rechercher une histoire...', all: 'Tout', work: 'Au travail', family: 'En famille',
    friends: 'Entre amis', school: 'À l’école', unexpected: 'Inattendu',
    random: 'Surprends-moi !', randomSub: 'Une histoire choisie au hasard',
    more: 'Lire l’histoire →', back: '‹  Retour', empty: 'Rien pour le moment',
    emptySub: 'Essaie une autre recherche ou découvre une histoire.',
    thanks: '😂 Merci d’avoir souri avec Kerimos !', footer: 'FAIT AVEC ❤️ POUR LES PETITS MOMENTS DE JOIE',
    tabs: ['Accueil', 'Découvrir', 'Favoris'], min: 'min', stories: 'histoires'
  },
  en: {
    name: 'English', dir: 'ltr', tagline: 'A little story. A lot of laughter.',
    heroEyebrow: 'YOUR LITTLE MOMENT OF JOY ✨', heroTitle: 'Take a break.\nSmile a little.',
    heroSub: 'Short funny stories to brighten your day.',
    read: 'Read a story', discover: 'Discover', favorites: 'Your favourites',
    search: 'Search stories...', all: 'All', work: 'Work', family: 'Family',
    friends: 'Friends', school: 'School', unexpected: 'Unexpected',
    random: 'Surprise me!', randomSub: 'A story picked just for you',
    more: 'Read story →', back: '‹  Back', empty: 'Nothing here yet',
    emptySub: 'Try another search or discover a new story.',
    thanks: '😂 Thanks for smiling with Kerimos!', footer: 'MADE WITH ❤️ FOR LITTLE MOMENTS OF JOY',
    tabs: ['Home', 'Discover', 'Favourites'], min: 'min', stories: 'stories'
  },
  ar: {
    name: 'العربية', dir: 'rtl', tagline: 'حكاية صغيرة... وضحكة كبيرة.',
    heroEyebrow: 'لحظتك الجميلة تبدأ هنا ✨', heroTitle: 'استراحة صغيرة.\nابتسامة كبيرة.',
    heroSub: 'قصص قصيرة ومواقف مضحكة تجعل يومك أجمل.',
    read: 'اقرأ قصة', discover: 'اكتشف', favorites: 'قصصي المفضلة',
    search: 'ابحث عن قصة...', all: 'الكل', work: 'العمل', family: 'العائلة',
    friends: 'الأصدقاء', school: 'المدرسة', unexpected: 'مفاجآت',
    random: 'فاجئني!', randomSub: 'قصة عشوائية بانتظارك',
    more: 'اقرأ القصة ←', back: 'رجوع  ›', empty: 'لا توجد قصص هنا بعد',
    emptySub: 'جرّب البحث بكلمة أخرى أو اكتشف قصة جديدة.',
    thanks: '😂 شكراً لأنك ابتسمت مع كيريموس!', footer: 'صُنِعَ بحب ❤️ للحظات السعادة الصغيرة',
    tabs: ['الرئيسية', 'اكتشف', 'المفضلة'], min: 'د', stories: 'قصص'
  }
};

const STORIES = [
  {
    id:'1', category:'work', emoji:'💼',
    fr:{title:'Le CV trop honnête',excerpt:'Quand le recruteur demande trois qualités…',body:'Le recruteur demande :\n— Quelles sont vos trois plus grandes qualités ?\n— Je suis honnête, patient et organisé.\n— Et vos défauts ?\n— Je suis parfois trop honnête.\n— Je ne pense pas que ce soit un défaut.\n— Franchement, je m’en fiche de ce que vous pensez.\n\nLe recruteur note : « Honnêteté : niveau expert. »'},
    en:{title:'The brutally honest CV',excerpt:'When the interviewer asks for your best qualities…',body:'The interviewer asks:\n— What are your three best qualities?\n— I’m honest, patient and organised.\n— And your weaknesses?\n— Sometimes I’m too honest.\n— I don’t think that’s a weakness.\n— Honestly, I don’t care what you think.\n\nThe interviewer writes: “Honesty: expert level.”'},
    ar:{title:'السيرة الذاتية الصريحة جداً',excerpt:'عندما يسألك مسؤول التوظيف عن أفضل صفاتك…',body:'سأل مسؤول التوظيف:\n— ما أفضل ثلاث صفات لديك؟\n— أنا صريح وصبور ومنظّم.\n— وما عيوبك؟\n— أحياناً أكون صريحاً أكثر من اللازم.\n— لا أظن أن هذه مشكلة.\n— بصراحة، لا يهمني رأيك!\n\nكتب المسؤول في الملاحظات: «الصراحة: مستوى احترافي». '}
  },
  {
    id:'2', category:'family', emoji:'🏡',
    fr:{title:'Le Wi-Fi de mamie',excerpt:'Mamie a trouvé un mot de passe impossible à oublier…',body:'Mamie appelle son petit-fils :\n— Tu peux m’aider avec le Wi-Fi ?\n— Bien sûr ! C’est quoi le mot de passe ?\n— « Je-ne-sais-pas ».\n— Avec les tirets ?\n— Non, mon chéri. C’est écrit sur la box : « Je ne sais pas ».\n\nAprès cinq minutes, il comprend que le mot de passe est vraiment « Je ne sais pas ». Mamie avait raison depuis le début.'},
    en:{title:'Grandma’s Wi-Fi',excerpt:'Grandma has chosen an impossible-to-forget password…',body:'Grandma calls her grandson:\n— Can you help me with the Wi-Fi?\n— Of course! What’s the password?\n— “I-don’t-know”.\n— With the dashes?\n— No, dear. It says “I don’t know” on the router.\n\nFive minutes later, he realises the password really is “I don’t know”. Grandma was right all along.'},
    ar:{title:'واي فاي الجدة',excerpt:'جدتي اختارت كلمة مرور لا يمكن نسيانها…',body:'اتصلت الجدة بحفيدها:\n— هل تساعدني في تشغيل الواي فاي؟\n— طبعاً يا جدتي، ما كلمة المرور؟\n— «لا أعرف».\n— هل أكتبها مع علامات التنصيص؟\n— لا يا حبيبي، مكتوبة على الجهاز: لا أعرف!\n\nبعد خمس دقائق اكتشف أن كلمة المرور فعلاً هي «لا أعرف». كانت الجدة محقة منذ البداية!'}
  },
  {
    id:'3', category:'friends', emoji:'🧑‍🤝‍🧑',
    fr:{title:'Le régime commence lundi',excerpt:'Une grande décision… repoussée avec élégance.',body:'— Cette fois, c’est décidé : je commence un régime lundi !\n— Super ! Et aujourd’hui ?\n— Aujourd’hui, je fais mes adieux à la pizza, aux frites et au gâteau.\n\nIl regarde son assiette, très ému :\n— On ne se reverra peut-être plus… sauf mardi, si lundi est trop difficile.'},
    en:{title:'The diet starts Monday',excerpt:'A big decision… postponed with style.',body:'— That’s it, I’m starting my diet on Monday!\n— Great! And what about today?\n— Today I’m saying goodbye to pizza, fries and cake.\n\nHe looks at his plate, deeply moved:\n— We may never meet again… unless Monday gets too hard.'},
    ar:{title:'الحمية تبدأ يوم الاثنين',excerpt:'قرار كبير… لكن يمكن تأجيله بأناقة.',body:'— قررت نهائياً! سأبدأ الحمية يوم الاثنين!\n— رائع! وماذا عن اليوم؟\n— اليوم أودّع البيتزا والبطاطس والحلوى.\n\nنظر إلى طبقه بحزن وقال:\n— ربما لن نلتقي مجدداً… إلا إذا كان يوم الاثنين صعباً جداً!'}
  },
  {
    id:'4', category:'school', emoji:'🎒',
    fr:{title:'La réponse logique',excerpt:'La logique d’un élève est parfois imbattable.',body:'La maîtresse demande :\n— Si je te donne deux pommes, puis encore deux pommes, combien as-tu de pommes ?\n— Cinq, madame.\n— Réfléchis : deux plus deux ?\n— Quatre.\n— Alors pourquoi cinq ?\n— Parce que j’en ai déjà une dans mon cartable !'},
    en:{title:'The logical answer',excerpt:'A student’s logic can be unbeatable.',body:'The teacher asks:\n— If I give you two apples, then two more, how many do you have?\n— Five, teacher.\n— Think again: two plus two?\n— Four.\n— So why five?\n— Because I already have one in my backpack!'},
    ar:{title:'الإجابة المنطقية',excerpt:'منطق التلميذ أحياناً لا يُهزم.',body:'سألت المعلمة تلميذها:\n— إذا أعطيتك تفاحتين ثم تفاحتين أخريين، كم تفاحة لديك؟\n— خمس تفاحات يا معلمتي.\n— فكّر جيداً: اثنتان زائد اثنتين؟\n— أربع.\n— فلماذا قلت خمساً؟\n— لأن لدي واحدة في حقيبتي من قبل!'}
  },
  {
    id:'5', category:'unexpected', emoji:'🤯',
    fr:{title:'Le GPS philosophe',excerpt:'Même le GPS se pose des questions sur ta vie.',body:'Après trois mauvais virages, le GPS annonce :\n— Faites demi-tour dès que possible.\nLe conducteur soupire :\n— Je sais, je sais…\nLe GPS répond :\n— Je parle de la voiture. Pour votre vie, je n’ai pas encore la carte.'},
    en:{title:'The philosophical GPS',excerpt:'Even your GPS has questions about your life.',body:'After three wrong turns, the GPS says:\n— Make a U-turn when possible.\nThe driver sighs:\n— I know, I know…\nThe GPS replies:\n— I mean the car. I haven’t mapped your life yet.'},
    ar:{title:'جهاز تحديد المواقع الفيلسوف',excerpt:'حتى جهاز الملاحة بدأ يتساءل عن حياتك!',body:'بعد ثلاث منعطفات خاطئة، قال جهاز الملاحة:\n— يُرجى العودة إلى الخلف عند الإمكان.\nتنهد السائق وقال:\n— أعرف، أعرف…\nفأجابه الجهاز:\n— أقصد السيارة! أما حياتك فلم أرسم خريطتها بعد.'}
  },
  {
    id:'6', category:'work', emoji:'☕',
    fr:{title:'La réunion urgente',excerpt:'Une réunion qui aurait pu être un simple message…',body:'Le manager annonce :\n— J’ai organisé une réunion urgente pour gagner du temps.\n— Combien de temps ? demande un collègue.\n— Une heure.\n— Et le sujet ?\n— Décider si nous avons besoin de cette réunion.\n\nQuelqu’un murmure : « On aurait pu faire un sondage… »'},
    en:{title:'The urgent meeting',excerpt:'A meeting that could have been one simple message…',body:'The manager announces:\n— I’ve scheduled an urgent meeting to save time.\n— How much time? asks a colleague.\n— One hour.\n— And the topic?\n— Deciding whether we need this meeting.\n\nSomeone whispers: “We could have sent a poll…”'},
    ar:{title:'الاجتماع العاجل',excerpt:'اجتماع كان من الممكن أن يكون مجرد رسالة…',body:'أعلن المدير:\n— نظّمت اجتماعاً عاجلاً لكي نوفر الوقت.\n— كم من الوقت؟ سأل أحد الزملاء.\n— ساعة كاملة.\n— وما موضوع الاجتماع؟\n— أن نقرر هل نحتاج فعلاً إلى هذا الاجتماع.\n\nهمس أحدهم: «كان بإمكاننا إرسال استطلاع بسيط…»'}
  }
];

const CATEGORY_KEYS = ['all','work','family','friends','school','unexpected'];
const categoryLabel = (key,t) => ({all:t.all,work:t.work,family:t.family,friends:t.friends,school:t.school,unexpected:t.unexpected}[key]);
const PALETTES = {
  light:{bg:'#F7F6FC',card:'#FFFFFF',text:'#201C35',muted:'#89859B',purple:'#7054E8',orange:'#FFB45B',border:'#EEEAF7'},
  dark:{bg:'#151323',card:'#211E33',text:'#F7F4FF',muted:'#A7A1BC',purple:'#A18AFF',orange:'#FFB45B',border:'#302B46'}
};

export default function App() {
  const [lang,setLang] = useState('fr');
  const [tab,setTab] = useState('home');
  const [category,setCategory] = useState('all');
  const [query,setQuery] = useState('');
  const [favorites,setFavorites] = useState([]);
  const [selected,setSelected] = useState(null);
  const [dark,setDark] = useState(false);
  const t = LANGS[lang], theme = dark ? PALETTES.dark : PALETTES.light;
  const rtl = lang === 'ar';
  const stories = useMemo(() => STORIES.map(s => ({...s,...s[lang]})),[lang]);
  const filtered = useMemo(() => stories.filter(s => (category==='all'||s.category===category) && (s.title+' '+s.excerpt).toLowerCase().includes(query.toLowerCase())),[stories,category,query]);
  const shown = tab==='favorites' ? stories.filter(s=>favorites.includes(s.id)) : filtered;
  const toggleFavorite = id => setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  const openRandom = () => setSelected(stories[Math.floor(Math.random()*stories.length)]);
  const align = rtl ? 'right' : 'left';

  const StoryCard = ({story}) => (
    <Pressable onPress={()=>setSelected(story)} style={[styles.storyCard,{backgroundColor:theme.card,borderColor:theme.border}]}>
      <View style={[styles.cardTop,{flexDirection:rtl?'row-reverse':'row'}]}>
        <Text style={styles.cardEmoji}>{story.emoji}</Text>
        <Text style={[styles.category,{color:theme.muted,textAlign:align}]}>{categoryLabel(story.category,t).toUpperCase()}</Text>
        <Pressable onPress={()=>toggleFavorite(story.id)} hitSlop={10}><Text style={styles.heart}>{favorites.includes(story.id)?'❤️':'🤍'}</Text></Pressable>
      </View>
      <Text style={[styles.cardTitle,{color:theme.text,textAlign:align}]}>{story.title}</Text>
      <Text style={[styles.excerpt,{color:theme.muted,textAlign:align}]}>{story.excerpt}</Text>
      <View style={[styles.cardBottom,{flexDirection:rtl?'row-reverse':'row'}]}>
        <Text style={[styles.readMore,{color:theme.purple}]}>{t.more}</Text>
        <Text style={[styles.time,{color:theme.muted}]}>◷ 2 {t.min}</Text>
      </View>
    </Pressable>
  );

  if(selected) return (
    <SafeAreaView style={[styles.safe,{backgroundColor:theme.bg}]}><StatusBar barStyle={dark?'light-content':'dark-content'}/>
      <View style={[styles.readerHeader,{flexDirection:rtl?'row-reverse':'row'}]}>
        <Pressable onPress={()=>setSelected(null)}><Text style={[styles.back,{color:theme.purple}]}>{t.back}</Text></Pressable>
        <Pressable onPress={()=>toggleFavorite(selected.id)}><Text style={styles.heart}>{favorites.includes(selected.id)?'❤️':'🤍'}</Text></Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.reader}>
        <Text style={styles.readerEmoji}>{selected.emoji}</Text>
        <Text style={[styles.category,{color:theme.muted,textAlign:align}]}>{categoryLabel(selected.category,t).toUpperCase()}</Text>
        <Text style={[styles.readerTitle,{color:theme.text,textAlign:align}]}>{selected.title}</Text>
        <View style={[styles.storyBody,{backgroundColor:theme.card}]}><Text style={[styles.bodyText,{color:theme.text,textAlign:align,direction:rtl?'rtl':'ltr'}]}>{selected.body}</Text></View>
        <Text style={[styles.endNote,{color:theme.muted}]}>{t.thanks}</Text>
      </ScrollView>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={[styles.safe,{backgroundColor:theme.bg}]}><StatusBar barStyle={dark?'light-content':'dark-content'}/>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={[styles.header,{flexDirection:rtl?'row-reverse':'row'}]}>
          <View><Text style={[styles.brand,{color:theme.text,textAlign:align}]}>kerimos<Text style={{color:theme.orange}}>.</Text></Text><Text style={[styles.tagline,{color:theme.muted,textAlign:align}]}>{t.tagline}</Text></View>
          <View style={{flexDirection:'row',gap:7,alignItems:'center'}}>
            <Pressable onPress={()=>setDark(!dark)} style={[styles.themeButton,{backgroundColor:theme.card}]}><Text style={{fontSize:18}}>{dark?'☀️':'🌙'}</Text></Pressable>
            <View style={[styles.langSwitch,{backgroundColor:theme.card,borderColor:theme.border}]}>
              {['fr','ar','en'].map(code=><Pressable key={code} onPress={()=>{setLang(code);setCategory('all');setQuery('');setSelected(null);}} style={[styles.langOption,{backgroundColor:lang===code?theme.purple:'transparent'}]}><Text style={{fontSize:10,fontWeight:'900',color:lang===code?'#fff':theme.muted}}>{code.toUpperCase()}</Text></Pressable>)}
            </View>
          </View>
        </View>
        <LinearGradient colors={dark?['#5140A8','#29234D']:['#7657F6','#A58BFF']} start={{x:0,y:0}} end={{x:1,y:1}} style={[styles.hero,{flexDirection:rtl?'row-reverse':'row'}]}>
          <View style={styles.heroText}><Text style={[styles.heroEyebrow,{textAlign:align}]}>{t.heroEyebrow}</Text><Text style={[styles.heroTitle,{textAlign:align}]}>{t.heroTitle}</Text><Text style={[styles.heroSub,{textAlign:align}]}>{t.heroSub}</Text>
            <Pressable onPress={()=>setSelected(stories[0])} style={styles.heroButton}><Text style={styles.heroButtonText}>{t.read} →</Text></Pressable>
          </View><Text style={styles.heroArt}>😂</Text><Text style={styles.sparkle}>✦</Text>
        </LinearGradient>
        <View style={[styles.sectionHeading,{flexDirection:rtl?'row-reverse':'row'}]}><Text style={[styles.sectionTitle,{color:theme.text}]}>{tab==='favorites'?t.favorites:t.discover}</Text><Text style={[styles.sectionMeta,{color:theme.muted}]}>{shown.length} {t.stories}</Text></View>
        <View style={[styles.searchBox,{backgroundColor:theme.card,borderColor:theme.border,flexDirection:rtl?'row-reverse':'row'}]}><Text style={{fontSize:17}}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder={t.search} placeholderTextColor={theme.muted} textAlign={align} style={[styles.searchInput,{color:theme.text,textAlign:align}]} /></View>
        {tab!=='favorites'&&<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>{CATEGORY_KEYS.map(key=><Pressable key={key} onPress={()=>setCategory(key)} style={[styles.chip,{backgroundColor:category===key?theme.purple:theme.card,borderColor:category===key?theme.purple:theme.border}]}><Text style={{color:category===key?'#fff':theme.text,fontWeight:'700',fontSize:12}}>{categoryLabel(key,t)}</Text></Pressable>)}</ScrollView>}
        {tab==='discover'&&<Pressable onPress={openRandom} style={[styles.randomButton,{backgroundColor:theme.card,flexDirection:rtl?'row-reverse':'row'}]}><Text style={{fontSize:20}}>🎲</Text><View style={{flex:1}}><Text style={[styles.randomTitle,{color:theme.text,textAlign:align}]}>{t.random}</Text><Text style={{color:theme.muted,fontSize:12,textAlign:align}}>{t.randomSub}</Text></View><Text style={{color:theme.purple,fontWeight:'800'}}>→</Text></Pressable>}
        {shown.length?shown.map(s=><StoryCard key={s.id} story={s}/>):<View style={styles.empty}><Text style={{fontSize:36}}>📚</Text><Text style={[styles.emptyTitle,{color:theme.text}]}>{t.empty}</Text><Text style={{color:theme.muted,textAlign:'center'}}>{t.emptySub}</Text></View>}
        <Text style={[styles.footer,{color:theme.muted}]}>{t.footer}</Text>
      </ScrollView>
      <View style={[styles.tabBar,{backgroundColor:theme.card,borderColor:theme.border}]}>
        {[['home','⌂',t.tabs[0]],['discover','✦',t.tabs[1]],['favorites','♡',t.tabs[2]]].map(([key,ico,label])=><Pressable key={key} onPress={()=>{setTab(key);setCategory('all');}} style={styles.tab}><Text style={{fontSize:21,color:tab===key?theme.purple:theme.muted}}>{ico}</Text><Text style={{fontSize:10,fontWeight:'700',color:tab===key?theme.purple:theme.muted}}>{label}</Text></Pressable>)}
      </View>
    </SafeAreaView>
  );
}

const styles=StyleSheet.create({
  safe:{flex:1},content:{paddingHorizontal:20,paddingTop:12,paddingBottom:105},
  header:{justifyContent:'space-between',alignItems:'center',marginBottom:22},
  brand:{fontSize:30,fontWeight:'900',letterSpacing:-1.5},tagline:{fontSize:11,marginTop:2},
  themeButton:{width:39,height:39,borderRadius:14,alignItems:'center',justifyContent:'center'},
  langSwitch:{flexDirection:'row',padding:3,borderRadius:13,borderWidth:1,gap:2},
  langOption:{paddingHorizontal:8,paddingVertical:8,borderRadius:10},
  hero:{borderRadius:26,padding:21,minHeight:205,overflow:'hidden',marginBottom:27},
  heroText:{flex:1,zIndex:1},heroEyebrow:{color:'#E8E1FF',fontSize:9,fontWeight:'900',letterSpacing:1},
  heroTitle:{color:'#fff',fontSize:31,fontWeight:'900',lineHeight:36,marginTop:8,letterSpacing:-.8},
  heroSub:{color:'#F0EBFF',fontSize:12,lineHeight:18,marginTop:8,maxWidth:225},
  heroButton:{backgroundColor:'#fff',alignSelf:'flex-start',paddingHorizontal:13,paddingVertical:10,borderRadius:13,marginTop:14},
  heroButtonText:{color:'#5D43D1',fontWeight:'800',fontSize:11},
  heroArt:{fontSize:67,position:'absolute',right:9,bottom:23,transform:[{rotate:'-12deg'}]},
  sparkle:{position:'absolute',right:25,top:18,color:'#FFE7A7',fontSize:25},
  sectionHeading:{justifyContent:'space-between',alignItems:'center',marginBottom:13},
  sectionTitle:{fontSize:20,fontWeight:'900',letterSpacing:-.5},sectionMeta:{fontSize:11},
  searchBox:{height:48,borderRadius:15,borderWidth:1,alignItems:'center',paddingHorizontal:14,gap:10,marginBottom:14},
  searchInput:{flex:1,fontSize:13},chips:{gap:8,paddingBottom:16},
  chip:{paddingHorizontal:14,paddingVertical:9,borderRadius:20,borderWidth:1},
  storyCard:{borderRadius:19,borderWidth:1,padding:16,marginBottom:12},
  cardTop:{alignItems:'center',gap:9,marginBottom:11},cardEmoji:{fontSize:21},
  category:{fontSize:9,fontWeight:'900',letterSpacing:1,flex:1},
  heart:{fontSize:19},cardTitle:{fontSize:17,fontWeight:'900',letterSpacing:-.3,marginBottom:6},
  excerpt:{fontSize:12,lineHeight:18},cardBottom:{justifyContent:'space-between',alignItems:'center',marginTop:15},
  readMore:{fontSize:11,fontWeight:'900'},time:{fontSize:10},
  tabBar:{position:'absolute',bottom:0,left:0,right:0,height:75,borderTopWidth:1,flexDirection:'row',justifyContent:'space-around',alignItems:'center',paddingBottom:8},
  tab:{alignItems:'center',gap:3,minWidth:65},footer:{fontSize:8,textAlign:'center',letterSpacing:1,marginTop:18,marginBottom:10},
  randomButton:{borderRadius:16,padding:15,alignItems:'center',gap:12,marginBottom:14},
  randomTitle:{fontSize:13,fontWeight:'900',marginBottom:3},empty:{alignItems:'center',padding:35,gap:9},
  emptyTitle:{fontSize:17,fontWeight:'900'},readerHeader:{paddingHorizontal:20,paddingVertical:12,justifyContent:'space-between'},
  back:{fontSize:14,fontWeight:'800'},reader:{padding:24,paddingTop:32},readerEmoji:{fontSize:52,marginBottom:18},
  readerTitle:{fontSize:31,fontWeight:'900',letterSpacing:-1,lineHeight:38,marginTop:10,marginBottom:22},
  storyBody:{padding:20,borderRadius:20},bodyText:{fontSize:16,lineHeight:29},endNote:{textAlign:'center',marginTop:24,fontSize:12,fontWeight:'700'}
});
