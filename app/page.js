'use client';
import {useState} from 'react';
const t={
en:{name:'MO/Okkampitiya Janapada School',motto:'Knowledge | Discipline | Service',hero:'Inspiring Lifelong Learning',sub:'Building Knowledge, Character & A Better Tomorrow',about:'About Us',aboutText:'MO/Okkampitiya Janapada School provides quality education with discipline, values and service to the community.',news:'News & Events',newsItems:['Janapada Prathibha Arts Festival 2027','Admissions Open','Sports Meet'],academics:'Academics',academicsText:'Primary and secondary education, ICT, English, Mathematics, Science and aesthetic subjects.',staff:'Our Staff',gallery:'Gallery',contact:'Contact Us',admissions:'Admissions',admissionsText:'Applications are open for new students. Visit the school office for details.'},
si:{name:'මො/ඔක්කම්පිටිය ජනපද විද්‍යාලය',motto:'දැනුම | විනය | සේවය',hero:'ජීවිත කාලය පුරා ඉගෙනීමට අනුබලය',sub:'දැනුම, චරිතය සහ හොඳ හෙටක් ගොඩනැගීම',about:'අප ගැන',aboutText:'මො/ඔක්කම්පිටිය ජනපද විද්‍යාලය විනය, වටිනාකම් සහ සේවය සමඟ ගුණාත්මක අධ්‍යාපනයක් ලබා දෙයි.',news:'පුවත් සහ උත්සව',newsItems:['ජනපද ප්‍රතිභා කලා මංගල්‍යය 2027','නව සිසුන් බඳවා ගැනීම','ක්‍රීඩා උත්සවය'],academics:'අධ්‍යාපනය',academicsText:'ප්‍රාථමික සහ ද්විතීයික අධ්‍යාපනය, තොරතුරු තාක්ෂණය, ඉංග්‍රීසි, ගණිතය, විද්‍යාව සහ සෞන්දර්ය විෂයන්.',staff:'අපගේ කාර්ය මණ්ඩලය',gallery:'ඡායාරූප',contact:'අප අමතන්න',admissions:'සිසුන් බඳවා ගැනීම',admissionsText:'නව සිසුන් සඳහා අයදුම්පත් විවෘතයි. විස්තර සඳහා පාසල් කාර්යාලයට පැමිණෙන්න.'}};
export default function Home(){const[lang,setLang]=useState('en');const d=t[lang];return(<main>
<header><strong>{d.name}</strong><nav><a href="#about">{d.about}</a><a href="#news">{d.news}</a><a href="#academics">{d.academics}</a><a href="#contact">{d.contact}</a></nav><button onClick={()=>setLang(lang==='en'?'si':'en')}>{lang==='en'?'සිංහල':'English'}</button></header>
<div className="hero"><h1>{d.name}</h1><p>{d.motto}</p><h2>{d.hero}</h2><p>{d.sub}</p></div>
<section id="about"><h2>{d.about}</h2><p>{d.aboutText}</p></section>
<div className="grid">{d.newsItems.map(n=><div className="card" key={n}><h3>{n}</h3><p>{d.news}</p></div>)}</div>
<section id="academics"><h2>{d.academics}</h2><p>{d.academicsText}</p></section>
<section><h2>{d.admissions}</h2><p>{d.admissionsText}</p></section>
<section><h2>{d.staff}</h2><p>Principal, teachers and non-academic staff.</p></section>
<section><h2>{d.gallery}</h2><p>School events, sports, arts and achievements.</p></section>
<section id="contact"><h2>{d.contact}</h2><p>Okkampitiya, Sri Lanka</p></section>
<footer>{d.name} © 2026</footer></main>)}
