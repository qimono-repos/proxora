import React,{useEffect,useState} from 'react';
import {View,Text,StyleSheet,Pressable,Image} from 'react-native';
import {slides} from './slides/deck';
import {CampaignSlide,BudgetSlide} from './slides/InvestmentSlides';

// Replace null with require('./assets/play-store-qr.png') only after verifying the actual public listing.
const qrImage: number | null = null;
export default function App(){
 const [index,setIndex]=useState(0);
 const [playing,setPlaying]=useState(true);
 useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setIndex(i=>(i+1)%slides.length),12000);return()=>clearInterval(timer)},[playing]);
 const slide=slides[index];
 return <View style={s.root}>
  <Text style={s.brand}>QIMONO / INVESTOR &amp; CUSTOMER DEMO</Text>
  <Text style={s.title}>{slide.title}</Text>
  <View style={s.content}>{slide.title==='Two campaigns. One objective.'?<CampaignSlide/>:slide.title==='Six-month pre-seed proposal'?<BudgetSlide/>:<><View style={s.sphere}><View style={s.meridian}/><View style={s.equator}/><View style={s.vector}/><View style={s.dot}/></View>
  <View style={s.lines}>{slide.lines.map(line=><Text key={line} style={s.line}>{line}</Text>)}</View></>}</View>
  <View style={s.bottom}><View style={s.footer}><Text style={s.cta}>Begin Quantum Assessment</Text><Text style={s.small}>Qiskit · PennyLane · Q# · SpinQit</Text><View style={s.controls}><Pressable focusable accessibilityRole="button" style={s.btn} onPress={()=>{setPlaying(false);setIndex(i=>(i+slides.length-1)%slides.length)}}><Text style={s.small}>Previous</Text></Pressable><Pressable focusable accessibilityRole="button" style={s.btn} onPress={()=>setPlaying(v=>!v)}><Text style={s.small}>{playing?'Pause':'Play'}</Text></Pressable><Pressable focusable accessibilityRole="button" style={s.btn} onPress={()=>{setPlaying(false);setIndex(i=>(i+1)%slides.length)}}><Text style={s.small}>Next</Text></Pressable></View></View>
  <View style={s.qr}>{qrImage!==null?<Image source={qrImage} style={{width:148,height:148}} resizeMode="contain"/>:<Text style={s.pending}>Google Play QR\nPending publication</Text>}</View></View>
 </View>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:'#111827',padding:44,justifyContent:'space-between'},brand:{fontSize:20,color:'#a6b7d0'},title:{fontSize:44,color:'#fff',fontWeight:'700'},content:{flex:1,flexDirection:'row',alignItems:'center',justifyContent:'space-around',gap:40},sphere:{width:220,height:220,borderRadius:110,borderWidth:2,borderColor:'#7da5e9',alignItems:'center',justifyContent:'center'},meridian:{position:'absolute',width:92,height:216,borderRadius:110,borderWidth:2,borderColor:'#7da5e9'},equator:{position:'absolute',width:216,height:74,borderRadius:110,borderWidth:2,borderColor:'#7da5e9'},vector:{position:'absolute',width:7,height:95,backgroundColor:'#eab45f',transform:[{translateX:23},{translateY:-38},{rotate:'32deg'}]},dot:{position:'absolute',width:18,height:18,borderRadius:9,backgroundColor:'#eab45f',top:29,left:150},lines:{flex:1,gap:16},line:{fontSize:32,color:'#bed0ed'},bottom:{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end'},footer:{gap:8},cta:{fontSize:25,fontWeight:'700',color:'#91baff'},small:{fontSize:17,color:'#c5d4e9'},controls:{flexDirection:'row',gap:12},btn:{padding:8,borderWidth:1,borderColor:'#6984aa',borderRadius:6},qr:{width:176,height:176,backgroundColor:'#fff',borderRadius:8,alignItems:'center',justifyContent:'center'},pending:{color:'#111827',textAlign:'center',fontSize:18}});
