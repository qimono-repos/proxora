import React, {useState} from 'react';
import {SafeAreaView, ScrollView, Text, TextInput, Pressable, Switch, StyleSheet} from 'react-native';

export default function App() {
  const [email,setEmail]=useState('');
  const [sector,setSector]=useState('');
  const [competitor,setCompetitor]=useState('');
  const [size,setSize]=useState('');
  const [consent,setConsent]=useState(false);
  const [result,setResult]=useState(false);
  const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && !!sector.trim() && !!size.trim() && consent;
  return <SafeAreaView style={s.root}><ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
    <Text style={s.brand}>QIMONO</Text><Text style={s.title}>Find your quantum advantage.</Text>
    <Text style={s.text}>Explore simulation, optimization and post-quantum security. No confidential information required.</Text>
    {[[email,setEmail,'Work email'],[sector,setSector,'Business sector'],[competitor,setCompetitor,'Competitor (optional, public name)'],[size,setSize,'Company size']].map(([value,setter,label])=><React.Fragment key={label as string}><Text style={s.text}>{label as string}</Text><TextInput accessibilityLabel={label as string} style={s.input} value={value as string} onChangeText={v=>{(setter as (v:string)=>void)(v);setResult(false)}} autoCapitalize="none" keyboardType={label==='Work email'?'email-address':'default'}/></React.Fragment>)}
    <Text style={s.text}>I agree to use these details for this local demonstration. Nothing is transmitted.</Text><Switch accessibilityLabel="Consent" value={consent} onValueChange={v=>{setConsent(v);setResult(false)}}/>
    <Pressable accessibilityRole="button" disabled={!valid} onPress={()=>setResult(true)} style={[s.button,!valid&&{opacity:.45}]}><Text style={s.buttonText}>Begin Quantum Assessment</Text></Pressable>
    {result&&<Text style={s.text}>Discovery checklist: identify a costly computation, establish a classical baseline, inventory cryptography, and agree measurable acceptance criteria. This is not an audit. Demo only: no request was sent.</Text>}
  </ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:'#101827'},body:{padding:24,gap:14},brand:{color:'#91baff',fontSize:16,fontWeight:'700'},title:{color:'#fff',fontSize:32,fontWeight:'700'},text:{color:'#c5d4e9',fontSize:16},input:{backgroundColor:'#fff',color:'#111827',padding:12,borderRadius:8},button:{backgroundColor:'#90baff',padding:16,borderRadius:8},buttonText:{color:'#101827',fontWeight:'700',textAlign:'center'}});
