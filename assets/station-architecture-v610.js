import {profileFor as campaignProfile,additions} from './forest-line-v600-data.js';
const cta='https://www.transitchicago.com/';
const photo='https://www.chicago-l.org/stations/';
// Descriptions are of visible public finishes only. Geometry in the game remains fictional.
const a=(style,colors,details,source,confidence='Photo-backed')=>({style,colors,visual:details,source,confidence});
export const cues={
 grand:a('new-tile',[0x222c36,0x215789,0xd9d7cb,0x8a969b,0xcfe5f8],['Granite pavers and new structural glazed tile','Stainless cladding, pale concrete vault and narrow blue accents'],cta+'yournewblue/#Grand'),
 'clark-lake':a('glaze',[0x263543,0x1d5686,0xdfded6,0xb4b4ac,0xd8e5f9],['White glazed wall surfaces and plain concrete','Rectangular backlit station names with a blue color band'],'https://commons.wikimedia.org/wiki/File:Clark_and_Lake_CTA_Blue_Line_060722.jpg','Dated photo'),
 washington:a('granite',[0x29343b,0x37617a,0xc6c6b9,0xa2a8a8,0xd5e6f0],['Blue steel against the unfinished concrete vault','Gray granite and stainless trim where photographed'],photo+'washington-dearborn.html','Dated photo'),
 monroe:a('red-glaze',[0x343237,0x8b413d,0xd0c7b8,0xa99c92,0xf1ece2],['Historic red accents contrasting with pale glazed tile','Broad concrete curvature and cool strip lighting'],photo+'monroe-dearborn.html','Historical finish'),
 jackson:a('green-glaze',[0x283636,0x456f56,0xd3d2bd,0x9ca79c,0xdcf1e6],['Pale tile and historic green accents','Framed artwork on an otherwise utilitarian steel-and-concrete palette'],cta+'art/jackson-blue/','Photo + historical finish'),
 lasalle:a('red-concrete',[0x363538,0x843e39,0xcfc7b5,0x9f9891,0xe8e2d4],['Red accent family against pale and exposed concrete','Simple linear lights and geometric station lettering'],photo+'lasalle-congress.html','Historical finish'),
 clinton:a('inlay',[0x30363a,0x416379,0xd0d2c8,0x9fa7a4,0xdce7e9],['Blue lettering inlaid in off-white glazed blocks','Unadorned concrete and painted steel'],photo+'clinton-congress.html','Dated photo'),
 'uic-halsted':a('windbreak',[0x658094,0x4d6672,0xc3beb1,0x839395,0xc0e8f4],['Open-air expressway setting','Low steel shelter, glazed windbreak and institutional graphics'],cta+'assets/1/6/July2022_-_Construction_Project_Briefing.pdf#page=35','Photo / approximate color'),
 racine:a('quatrefoil',[0x647889,0x647984,0xd3ccbf,0x9b9b92,0xbecce3],['Modern glazed stationhouse with restrained metal trim','Glazed relief-tile panels use a four-petal motif'],cta+'-racine-blue-line-main-stationhouse-reopens-with-accessibility-improvements-and-vivid-public-artwork-/'),
 'illinois-medical-district':a('angular',[0x627889,0x5f7a82,0xd5d4c9,0x9ca9a9,0xd8eaed],['Sharp pale metal canopy profile','Contemporary metal and glass details on concrete'],cta+'assets/1/6/Construction_Report_-_September_2018.pdf#page=27'),
 'western-forest-park':a('blue-fascia',[0x697985,0x526674,0xc5c1b3,0x8d9697,0xc1d7e5],['Blue roof fascia and blue-white station name','Dark metal framing around broad glass'],cta+'assets/1/6/BLVS_Station_Access_Report_April_2017_3ExistCondKHtoClinton.pdf#page=17','Photo / approximate color'),
 'kedzie-homan':a('blue-fascia',[0x68808e,0x576c6d,0xc1bda9,0x9e9c8b,0xd3e5e2],['Flat, blue-edged projecting roof','Brushed metal panels and broad glass'],cta+'assets/1/6/BLVS_Station_Access_Report_April_2017_3ExistCondKHtoClinton.pdf#page=1','Photo / approximate color'),
 pulaski:a('glass-block',[0x6a7885,0xc6a632,0xd1c8a6,0x9c966e,0xe5eddd],['Canary-yellow glazed tile and square glass block','Hard terrazzo and simple steel framing'],photo+'pulaski-congress.html','Dated photo'),
 cicero:a('gullwing',[0x667b8a,0x536875,0xc7c1b0,0x8e9593,0xcce0ea],['Shallow gullwing canopy on simple supports','Open-air concrete platform'],photo+'cicero-congress.html','Archival photo'),
 austin:a('aluminum',[0x71828a,0x596b70,0xc7c0ab,0x8c9690,0xd0e3df],['Low concrete platform and modest metal weather shelter','Unembellished supports in the Congress branch family'],cta+'assets/1/28/BWV_CTA_Blue_Line_Visioning_Oak_Park_102215_reducedsize.pdf#page=6','Archival photo'),
 'oak-park':a('glass-block',[0x72858a,0x526b71,0xcac3af,0x94998b,0xd5e4e0],['Glazed masonry and structural glass blocks','Low aluminum framing and blue sign'],cta+'assets/1/28/BWV_CTA_Blue_Line_Visioning_Oak_Park_102215_reducedsize.pdf#page=7','CTA documentation / color unverified'),
 harlem:a('branch-canopy',[0x667987,0x506470,0xc8c3b5,0x929b9b,0xd0e2ee],['Distinctive branching steel canopy supports','Broad glazing and blue edge treatment in the 2015 photograph'],cta+'assets/1/28/BWV_CTA_Blue_Line_Visioning_Oak_Park_102215_reducedsize.pdf#page=8','CTA documentation / color unverified'),
 'forest-park':a('truss',[0x627c8d,0x1b5a92,0xd0c8b9,0x788891,0xd9e9e9],['Wide flat canopy on exposed steel trusses and concrete columns','Blue Forest Park Transit Center fascia and dark glazing'],cta+'file.aspx?DocumentId=10292#page=73')
};
const grand={slug:'grand',name:'Grand',id:40490,kind:'vault',ordinal:7,length:43,run:11,rise:3.25,width:6.9};
export function artProfile(slug){
 const base=slug==='grand'?grand:campaignProfile(slug), cue=cues[slug];
 if(!base||!cue)return undefined;
 return {...base,...cue,theme:base.kind==='terminal'?'Forest Park Transit Center':base.kind==='vault'?'Milwaukee–Dearborn Subway':'Forest Park Branch'};
}
export const architectureSlugs=['grand',...additions.map(p=>p.slug)];
