// Fixed art direction and gameplay footprints. All these layouts are imaginary.
const row=(slug,name,id,kind,theme,feature,length,run,rise,width,colors,details)=>Object.freeze({slug,name,id,kind,theme,feature,length,run,rise,width,colors,details});
export const additions=Object.freeze([
  row('clark-lake','Clark/Lake',40380,'vault','The Switch Gallery','switchboard',43,13,4.3,6.7,[0x101e35,0x4d6a7d,0xc5b996,0xd69d51,0x9accfa],['SIGNAL GALLERY','NIGHT TRANSFER','FIND THE AMBER ARROW']),
  row('washington','Washington',40370,'vault','Porcelain Hall','porcelain',36,10,3.25,5.8,[0x253047,0x3d5c66,0xdfccaa,0xa97039,0xf6cd91],['PORCELAIN HALL','THE READING ROOM','STAY FOR THE LAST TRAIN']),
  row('monroe','Monroe',40790,'vault','The Copper Arcade','copper',40,11,3.68,5.9,[0x271d2a,0x563f50,0xaf7962,0xcc9259,0xf4bc8c],['COPPER ARCADE','NIGHT EDITION','FOLLOW THE BRASS RAIL']),
  row('jackson','Jackson',40070,'vault','The Violet Hall','violet',47,13,4.55,6.35,[0x1d233c,0x4a3d69,0xc4bed3,0xdf9862,0xbbafff],['VIOLET HALL','LATE NIGHT TRANSFER','TO THE UPPER ROOM']),
  row('lasalle','LaSalle',41340,'vault','The Stone Exchange','stone',42,10.4,3.43,6.0,[0x262630,0x5a5a64,0xb8b29a,0xb9a266,0xe6dab9],['STONE EXCHANGE','CLOCKS & TICKETS','FOLLOW THE LIGHT']),
  row('clinton','Clinton',40430,'vault','The Parcel Room','parcel',39,12.2,4.04,6.3,[0x212636,0x4a5c63,0xb9a497,0xe17a50,0xecb59a],['PARCEL ROOM','LOST & FOUND','TO THE WAITING HALL']),
  row('uic-halsted','UIC-Halsted',40350,'cut','The Glass Walk','glass',43,13.2,4.16,6.8,[0x3e617e,0x37576e,0xd7c6a2,0xf7b771,0xafd9f5],['GLASS WALK','LATE STUDY','LIGHTS AT THE LANDING']),
  row('racine','Racine',40470,'cut','The West Landing','ramp',35,19,3.45,5.75,[0x56647b,0x48646e,0xbeb297,0xa77050,0xe7ae8f],['WEST LANDING','KEEP TO THE BLUE STRIPE','RAMP TO THE SHELTER']),
  row('illinois-medical-district','Illinois Medical District',40810,'cut','The Beacon Court','beacon',48,13.5,4.65,7.4,[0x34536a,0x2c6264,0xc4d3c2,0xe6895f,0xc6ebe8],['BEACON COURT','HELP IS UPSTAIRS','LOOK FOR THE BEACON']),
  row('western-forest-park','Western (Forest Park branch)',40220,'cut','The Iron Court','iron',39,14.2,4.0,6.1,[0x495669,0x414c52,0xb59f8d,0xd09565,0xf3b782],['IRON COURT','FOREST PARK BRANCH','AMBER LIGHTS AHEAD']),
  row('kedzie-homan','Kedzie-Homan',40250,'cut','The Mosaic Bridge','mosaic',41,11.5,3.85,6.6,[0x4b6486,0x255b76,0xbabec8,0xca805c,0x9cdceb],['MOSAIC BRIDGE','PATTERN & LIGHT','FOLLOW THE TILED WALL']),
  row('pulaski','Pulaski',40920,'cut','The Brick Shelter','brick',36,10.7,3.68,5.85,[0x564e67,0x703f4d,0xc5957d,0xe7a45e,0xffd1a4],['BRICK SHELTER','WARM ROOM','TAKE THE LIT STAIR']),
  row('cicero','Cicero',40970,'cut','The Blue Turn','ramp',44,20.0,3.30,6.4,[0x345d78,0x2c5277,0xb2c5cd,0xdc9a5e,0x98d9fb],['BLUE TURN','WESTBOUND','FOLLOW THE BLUE RAMP']),
  row('austin','Austin',40010,'cut','The Garden Span','planter',39,11.3,3.43,6.25,[0x5b6772,0x426259,0xbfb399,0xe5a577,0xc3e1bb],['GARDEN SPAN','GREEN ROOM','FOLLOW THE PLANTERS']),
  row('oak-park','Oak Park',40180,'cut','The Prairie Room','prairie',43,13.0,4.05,6.8,[0x536b7f,0x475d63,0xd2af86,0xe9bd63,0xffdca3],['PRAIRIE ROOM','OAK PARK  /  BLUE LINE','LOOK FOR THE GOLD GLASS']),
  row('harlem','Harlem (Forest Park branch)',40980,'cut','The Windbreak','glass',45,15.4,4.42,6.9,[0x344c6a,0x4c5771,0xb8c3d6,0xde9f64,0xadc8fd],['THE WINDBREAK','FOREST PARK BRANCH','LIGHT AT THE FAR END']),
  row('forest-park','Forest Park',40390,'terminal','End of the Line','terminal',51,14.9,3.92,8.05,[0x263e61,0x3d5369,0xcbb198,0xffa660,0xe4caac],['END OF THE LINE','TERMINAL  /  LAST LIGHT','PROTECT THE FINAL SHELTER'])
]);
export const routeExtension=Object.freeze(additions.map(a=>a.slug));
const byId=new Map(additions.map((a,i)=>[a.slug,{...a,ordinal:i+8}]));
export const profileFor=id=>byId.get(id);
export const boundsFor=p=>{const low=8,high=low+p.run,end=high+(p.kind==='terminal'?28:24);return {low,high,end,left:-5.23,right:3.48,stair:p.kind==='terminal'?2.59:2.20};};
