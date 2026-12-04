import React, { useMemo, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, ScrollView, Pressable, StatusBar, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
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

import STORIES from './stories';
const CATEGORY_KEYS = ['all','work','family','friends','school','unexpected'];
const categoryLabel = (key,t) => ({all:t.all,work:t.work,family:t.family,friends:t.friends,school:t.school,unexpected:t.unexpected}[key]);
const PALETTES = {
  light:{bg:'#F7F6FC',card:'#FFFFFF',text:'#201C35',muted:'#89859B',purple:'#7054E8',orange:'#FFB45B',border:'#EEEAF7'},
  dark:{bg:'#151323',card:'#211E33',text:'#F7F4FF',muted:'#A7A1BC',purple:'#A18AFF',orange:'#FFB45B',border:'#302B46'}
};

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) UIManager.setLayoutAnimationEnabledExperimental(true);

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
  const openStory = story => { LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut); setSelected(story); };
  const closeStory = () => { LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut); setSelected(null); };
  const openRandom = () => openStory(stories[Math.floor(Math.random()*stories.length)]);
  const align = rtl ? 'right' : 'left';

  const StoryCard = ({story}) => (
    <Pressable onPress={()=>openStory(story)} style={[styles.storyCard,{backgroundColor:theme.card,borderColor:theme.border}]}>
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
        <Pressable onPress={closeStory}><Text style={[styles.back,{color:theme.purple}]}>{t.back}</Text></Pressable>
        <Pressable onPress={()=>toggleFavorite(selected.id)}><Text style={styles.heart}>{favorites.includes(selected.id)?'❤️':'🤍'}</Text></Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.reader}>
        <Text style={styles.readerEmoji}>{selected.emoji}</Text>
        <Text style={[styles.category,{color:theme.muted,textAlign:align}]}>{categoryLabel(selected.category,t).toUpperCase()}</Text>
        <Text style={[styles.readerTitle,{color:theme.text,textAlign:align}]}>{selected.title}</Text>
        <View style={[styles.storyBody,{backgroundColor:theme.card}]}><Text style={[styles.bodyText,{color:theme.text,textAlign:align,direction:rtl?'rtl':'ltr'}]}>{selected.body}</Text></View>
        <Text style={[styles.endNote,{color:theme.muted}]}>{t.thanks}</Text>
      </ScrollView>
      <Pressable onPress={closeStory} style={[styles.readerBackBottom,{backgroundColor:theme.purple}]}><Text style={styles.readerBackBottomText}>{t.back}</Text></Pressable>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={[styles.safe,{backgroundColor:theme.bg}]}><StatusBar barStyle={dark?'light-content':'dark-content'}/>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={[styles.header,{flexDirection:rtl?'row-reverse':'row'}]}>
          <View style={{flexDirection:rtl?'row-reverse':'row',alignItems:'center',gap:9}}><View style={[styles.mascotBadge,{backgroundColor:dark?'#342B55':'#F0EAFE'}]}><Text style={styles.mascot}>🦊</Text></View><View><Text style={[styles.brand,{color:theme.text,textAlign:align}]}>kerimos<Text style={{color:theme.orange}}>.</Text></Text><Text style={[styles.tagline,{color:theme.muted,textAlign:align}]}>{t.tagline}</Text></View></View>
          <View style={{flexDirection:'row',gap:7,alignItems:'center'}}>
            <Pressable onPress={()=>setDark(!dark)} style={[styles.themeButton,{backgroundColor:theme.card}]}><Text style={{fontSize:18}}>{dark?'☀️':'🌙'}</Text></Pressable>
            <View style={[styles.langSwitch,{backgroundColor:theme.card,borderColor:theme.border}]}>
              {['fr','ar','en'].map(code=><Pressable key={code} onPress={()=>{setLang(code);setCategory('all');setQuery('');setSelected(null);}} style={[styles.langOption,{backgroundColor:lang===code?theme.purple:'transparent'}]}><Text style={{fontSize:10,fontWeight:'900',color:lang===code?'#fff':theme.muted}}>{code.toUpperCase()}</Text></Pressable>)}
            </View>
          </View>
        </View>
        <LinearGradient colors={dark?['#5140A8','#29234D']:['#7657F6','#A58BFF']} start={{x:0,y:0}} end={{x:1,y:1}} style={[styles.hero,{flexDirection:rtl?'row-reverse':'row'}]}>
          <View style={styles.heroText}><Text style={[styles.heroEyebrow,{textAlign:align}]}>{t.heroEyebrow}</Text><Text style={[styles.heroTitle,{textAlign:align}]}>{t.heroTitle}</Text><Text style={[styles.heroSub,{textAlign:align}]}>{t.heroSub}</Text>
            <Pressable onPress={()=>openStory(stories[0])} style={styles.heroButton}><Text style={styles.heroButtonText}>{t.read} →</Text></Pressable>
          </View><View style={styles.heroMascot}><Text style={styles.heroArt}>🦊</Text><Text style={styles.heroMascotName}>Keri ✨</Text></View><Text style={styles.sparkle}>✦</Text>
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
  mascotBadge:{width:43,height:43,borderRadius:15,alignItems:'center',justifyContent:'center'},mascot:{fontSize:26},
  themeButton:{width:39,height:39,borderRadius:14,alignItems:'center',justifyContent:'center'},
  langSwitch:{flexDirection:'row',padding:3,borderRadius:13,borderWidth:1,gap:2},
  langOption:{paddingHorizontal:8,paddingVertical:8,borderRadius:10},
  hero:{borderRadius:26,padding:21,minHeight:205,overflow:'hidden',marginBottom:27},
  heroText:{flex:1,zIndex:1},heroEyebrow:{color:'#E8E1FF',fontSize:9,fontWeight:'900',letterSpacing:1},
  heroTitle:{color:'#fff',fontSize:31,fontWeight:'900',lineHeight:36,marginTop:8,letterSpacing:-.8},
  heroSub:{color:'#F0EBFF',fontSize:12,lineHeight:18,marginTop:8,maxWidth:225},
  heroButton:{backgroundColor:'#fff',alignSelf:'flex-start',paddingHorizontal:13,paddingVertical:10,borderRadius:13,marginTop:14},
  heroButtonText:{color:'#5D43D1',fontWeight:'800',fontSize:11},
  heroMascot:{position:'absolute',right:8,bottom:19,alignItems:'center'},heroArt:{fontSize:67,transform:[{rotate:'-12deg'}]},heroMascotName:{color:'#fff',fontSize:10,fontWeight:'900',marginTop:-3},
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
  back:{fontSize:14,fontWeight:'800'},reader:{padding:24,paddingTop:32,paddingBottom:110},readerBackBottom:{position:'absolute',bottom:14,left:20,right:20,borderRadius:17,paddingVertical:15,alignItems:'center',elevation:5},readerBackBottomText:{color:'#fff',fontSize:14,fontWeight:'900'},readerEmoji:{fontSize:52,marginBottom:18},
  readerTitle:{fontSize:31,fontWeight:'900',letterSpacing:-1,lineHeight:38,marginTop:10,marginBottom:22},
  storyBody:{padding:20,borderRadius:20},bodyText:{fontSize:16,lineHeight:29},endNote:{textAlign:'center',marginTop:24,fontSize:12,fontWeight:'700'}
});
