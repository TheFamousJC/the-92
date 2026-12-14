(async()=>{async function photo(s){const im=new Image();im.src=s;await im.decode();return im}
const baked=["media/town0.webp","media/town1.webp","media/town2.webp","media/town3.webp","media/town4.webp","media/town5.webp","media/town6.webp","media/town7.webp","media/town8.webp","media/town9.webp","media/town10.webp","media/town11.webp","media/town12.webp","media/town13.webp","media/town14.webp","media/town15.webp","media/town16.webp","media/town17.webp","media/town18.webp","media/town19.webp","media/town20.webp","media/town21.webp","media/town22.webp","media/town23.webp","media/town24.webp","media/town25.webp","media/town26.webp","media/town27.webp","media/town28.webp","media/town29.webp","media/town30.webp","media/town31.webp","media/town32.webp","media/town33.webp","media/town34.webp","media/town35.webp","media/town36.webp","media/town37.webp","media/town38.webp","media/town39.webp","media/town40.webp","media/town41.webp","media/town42.webp","media/town43.webp","media/town44.webp","media/town45.webp","media/town46.webp","media/town47.webp","media/town48.webp","media/town49.webp","media/town50.webp","media/town51.webp","media/town52.webp","media/town53.webp","media/town54.webp","media/town55.webp","media/town56.webp","media/town57.webp","media/town58.webp","media/town59.webp","media/town60.webp","media/town61.webp","media/town62.webp","media/town63.webp","media/town64.webp","media/town65.webp","media/town66.webp","media/town67.webp","media/town68.webp","media/town69.webp","media/town70.webp","media/town71.webp","media/town72.webp","media/town73.webp","media/town74.webp","media/town75.webp","media/town76.webp","media/town77.webp","media/town78.webp","media/town79.webp","media/town80.webp","media/town81.webp","media/town82.webp","media/town83.webp","media/town84.webp","media/town85.webp","media/town86.webp","media/town87.webp","media/town88.webp","media/town89.webp","media/town90.webp","media/town91.webp"];
const local=await photo('media/grounds.webp'),atlas=await photo('media/atlas.webp'),mapping=[[0,0,160.79999999999927,160.00000000000364,12000],[320,0,259.2000000000007,160.39999999997508,12000],[640,0,160.80000000000018,160.4000000000092,6000],[960,0,160.40000000000055,160.80000000000837,6000],[1280,0,160,9.000000000003183,6000],[1600,0,160,12.00000000001728,6000],[1920,0,160.19999999999982,160.2000000000146,6000],[2240,0,164.80000000000018,160.39999999998145,6000],[2560,0,160.19999999999982,160.39999999998054,6000],[2880,0,221.20000000000005,160.19999999999163,6000],[0,320,160.60000000000036,160.79999999998836,6000],[320,320,160.39999999999964,160.80000000001098,6000],[640,320,160.80000000000018,160.80000000000075,6000],[960,320,160,53.20000000000573,6000],[1280,320,160.19999999999982,160.39999999999327,6000],[1600,320,103.19999999999996,160.80000000002065,6000],[1920,320,160,160.99999999997908,6000],[2240,320,160.40000000000055,160.60000000000537,6000],[2560,320,160.20000000000164,160.00000000000716,6000],[2880,320,160.9999999999991,10.80000000002019,6000],[0,640,160.20000000000073,160.00000000001364,6000],[320,640,67.20000000000059,160.20000000001983,6000],[640,640,160.39999999999964,91.20000000000346,6000],[960,640,160.40000000000106,98.79999999998472,6000],[1280,640,160.59999999999968,160.39999999999418,6000],[1600,640,160.9999999999991,160.59999999997945,6000],[1920,640,160.9999999999991,160.39999999998054,6000],[2240,640,164.0000000000009,160.00000000001728,6000],[2560,640,160.20000000000073,160.200000000013,6000],[2880,640,28.599999999999,160.19999999998618,6000],[0,960,160.39999999999964,160.40000000001874,6000],[320,960,160.60000000000082,160.800000000012,6000],[640,960,160.40000000000146,147.80000000001883,6000],[960,960,160.40000000000055,160.59999999998206,6000],[1280,960,160.80000000000064,146.39999999999986,6000],[1600,960,160.79999999999927,160.59999999999673,6000],[1920,960,160.59999999999945,160.200000000008,6000],[2240,960,160,90.00000000000341,6000],[2560,960,160.19999999999982,160.4000000000094,6000],[2880,960,160.60000000000036,160.19999999998117,6000],[0,1280,160.5999999999999,160.599999999984,6000],[320,1280,160.60000000000036,189.79999999998654,6000],[640,1280,160.79999999999973,160.20000000000505,6000],[960,1280,160.00000000000068,150.79999999999063,6000],[1280,1280,160.60000000000014,26.20000000000482,6000],[1600,1280,160.1999999999989,160.79999999999382,6000],[1920,1280,160,160.99999999998226,6000],[2240,1280,312.80000000000064,160.39999999999918,6000],[2560,1280,160,160.1999999999839,6000],[2880,1280,107.80000000000109,160.80000000000473,6000],[0,1600,160.20000000000073,30.00000000001819,6000],[320,1600,160.9999999999991,165.1999999999798,6000],[640,1600,155.60000000000036,149.40000000001692,6000],[960,1600,201.60000000000036,160.7999999999829,6000],[1280,1600,160.20000000000027,160.00000000000819,6000],[1600,1600,160.60000000000127,160.799999999992,6000],[1920,1600,160.39999999999873,70.19999999998561,6000],[2240,1600,98.19999999999982,160.20000000000528,6000],[2560,1600,56.400000000000446,160.60000000001946,6000],[2880,1600,160.60000000000014,192.80000000000064,6000],[0,1920,160.79999999999973,192.80000000000064,6000],[320,1920,160.7999999999995,73.79999999998017,6000],[640,1920,274.39999999999964,160.40000000002055,6000],[960,1920,160.40000000000055,44.60000000000355,6000],[1280,1920,160.79999999999973,160.00000000000512,6000],[1600,1920,123,160.80000000000518,6000],[1920,1920,244.40000000000055,160.59999999999764,6000],[2240,1920,103.19999999999936,160.199999999998,6000],[2560,1920,160,160.00000000000227,6000],[2880,1920,160.00000000000045,160.40000000000782,6000],[0,2240,160,59.800000000014734,6000],[320,2240,58,160.99999999998465,6000],[640,2240,83.19999999999982,160.59999999999093,6000],[960,2240,26.799999999999272,160.199999999998,6000],[1280,2240,160.59999999999997,160.19999999998618,6000],[1600,2240,160.99999999999977,160.400000000006,6000],[1920,2240,295.199999999998,160.39999999999145,6000],[2240,2240,160.00000000000045,160.80000000000723,6000],[2560,2240,266.1999999999997,160.8000000000061,6000],[2880,2240,160.4000000000001,160.20000000000437,6000],[0,2560,160.59999999999945,160.60000000000946,6000],[320,2560,160.19999999999982,160.19999999998595,6000],[640,2560,160.59999999999945,160.80000000000837,6000],[960,2560,160.60000000000036,160.19999999998072,6000],[1280,2560,122.4,160.99999999999636,6000],[1600,2560,160.39999999999964,160.20000000000618,6000],[1920,2560,160.80000000000018,160.00000000000136,6000],[2240,2560,160.80000000000018,77.99999999999136,6000],[2560,2560,160.39999999999964,37.8000000000211,6000],[2880,2560,160.80000000000018,303.19999999999936,6000],[0,2880,160.80000000000018,192.80000000000064,6000],[320,2880,153.79999999999927,160.39999999998508,6000]];async function unpack(s){if(s.startsWith("media/")){let r=await fetch(s);if(!r.ok)throw Error(s);return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let a=atob(s),buf=new Uint8Array(a.length);for(let i=0;i<a.length;i++)buf[i]=a.charCodeAt(i);return await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
const streets=JSON.parse(new TextDecoder().decode(await unpack('media/houses.bin')))
const cover=new Uint8Array(await unpack('media/cover.bin')),height=new Uint16Array(await unpack('media/height.bin')),legs=[[[0,51.555,-0.1086]],[[19,51.6043,-0.0664]],[[54,51.5601,-0.0127]],[[41,51.5387,-0.0166]],[[26,51.4865,0.0365]],[[30,51.486,-0.051]],[[73,51.9233,0.8972]],[[11,52.0551,1.1448]],[[31,52.6221,1.3087]],[[50,52.2128,0.1542]],[[60,52.5647,-0.2404]],[[64,51.9017,-0.1936]],[[55,51.8842,-0.4317]],[[39,51.6498,-0.4015]],[[67,51.6306,-0.8003]],[[62,51.4222,-0.9828]],[[59,51.7165,-1.208]],[[88,51.5644,-1.7711]],[[71,51.906,-2.0603]],[[70,51.4862,-2.583]],[[23,51.44,-2.6203]],[[80,51.5883,-2.9888]],[[25,51.4728,-3.2031]],[[38,51.6422,-3.9351]],[[87,52.6886,-2.7494]],[[43,53.0519,-3.003]],[[89,53.3736,-3.0325]],[[8,53.425,-3.002]],[[13,53.4308,-2.9608]],[[66,53.5478,-2.6539]],[[22,53.5806,-2.5356]],[[33,53.7722,-2.6889]],[[46,53.8047,-3.0481]],[[77,53.9164,-3.0246]],[[16,54.9756,-1.6217]],[[18,54.9144,-1.3882]],[[29,54.5783,-1.2169]],[[91,53.985,-1.052]],[[10,53.7461,-0.3678]],[[79,53.5703,-0.0469]],[[28,53.2184,-0.5409]],[[51,53.5097,-1.1139]],[[12,53.7778,-1.5722]],[[47,53.8042,-1.759]],[[52,53.6543,-1.7684]],[[24,53.7892,-2.2303]],[[68,53.7655,-2.371]],[[21,53.7286,-2.4892]],[[84,53.6208,-2.1795]],[[82,53.5552,-2.1287]],[[14,53.483,-2.2003]],[[86,53.5138,-2.277]],[[15,53.4631,-2.2914]],[[65,53.3997,-2.1664]],[[75,53.0875,-2.4358]],[[83,53.0497,-2.1929]],[[37,52.9883,-2.1756]],[[42,52.5903,-2.1303]],[[90,52.5654,-1.9906]],[[40,52.5092,-1.9639]],[[1,52.5092,-1.8847]],[[20,52.4757,-1.8682]],[[6,52.4481,-1.4956]],[[49,52.8219,-1.6276]],[[27,52.915,-1.4472]],[[45,53.5522,-1.4675]],[[63,53.4114,-1.5006]],[[35,53.3703,-1.4708]],[[85,53.427,-1.363]],[[72,53.2536,-1.426]],[[56,53.1367,-1.2]],[[58,52.9425,-1.137]],[[17,52.9399,-1.1328]],[[53,52.6203,-1.1422]],[[81,52.2353,-0.9334]],[[57,52.0096,-0.7335]],[[61,50.3881,-4.1508]],[[76,50.7307,-3.521]],[[2,50.7352,-1.8383]],[[36,50.9058,-1.3911]],[[32,50.7964,-1.0639]],[[4,50.8618,-0.0833]],[[74,51.0997,-0.1954]],[[78,51.3843,0.5601]],[[48,51.39,0.0204]],[[7,51.3983,-0.0856]],[[44,51.4315,-0.1867]],[[9,51.475,-0.2217]],[[5,51.4817,-0.1911]],[[3,51.4908,-0.2887]],[[34,51.5092,-0.2322]],[[69,51.6026,-0.2917]]],data=[["Arsenal","London (Holloway)","Emirates Stadium",60704,0,-11,156,0,1,"#e20520","media/badge-1.png"],["Tottenham Hotspur","London (Tottenham)","Tottenham Hotspur Stadium",62850,0,-7,160,19,2,"#ffffff","media/badge-19.png"],["Leyton Orient","London (Leyton)","Brisbane Road",9271,2,-1,156,54,3,"#C8142F","media/badge-54.png"],["West Ham United","London (Stratford)","London Stadium",62500,1,-2,154,41,4,"#7c2c3b","media/badge-41.png"],["Charlton Athletic","London (Charlton)","The Valley",27111,1,4,149,26,5,"#C8142F","media/badge-26.png"],["Millwall","London (Bermondsey)","The Den",20146,1,-5,149,30,6,"#091453","media/badge-30.png"],["Colchester United","Colchester","Colchester Community Stadium",10105,3,90,192,73,7,"#0e00f7","media/badge-73.png"],["Ipswich Town","Ipswich","Portman Road",30056,0,115,205,11,8,"#0000fa","media/badge-11.png"],["Norwich City","Norwich","Carrow Road",27359,1,131,262,31,9,"#ffff00","media/badge-31.png"],["Cambridge United","Cambridge","Abbey Stadium",7937,2,15,221,50,10,"#FECD32","media/badge-50.png"],["Peterborough United","Peterborough","London Road Stadium",13512,2,-24,256,60,11,"#0000fa","media/badge-60.png"],["Stevenage","Stevenage","Broadhall Way",7318,2,-19,189,64,12,"#ffffff","media/badge-64.png"],["Luton Town","Luton","Kenilworth Road",12056,2,-43,188,55,13,"#ff4f00","media/badge-55.png"],["Watford","Watford","Vicarage Road",22200,1,-40,165,39,14,"#ffff00","media/badge-39.png"],["Wycombe Wanderers","High Wycombe","Adams Park",10446,2,-80,163,67,15,"#4cb8e5","media/badge-67.png"],["Reading","Reading","Madejski Stadium",24161,2,-98,142,62,16,"#0000fa","media/badge-62.png"],["Oxford United","Oxford","Kassam Stadium",12500,2,-121,172,59,17,"#ffff00","media/badge-59.png"],["Swindon Town","Swindon","County Ground",14753,3,-177,156,88,18,"#C8142F","media/badge-88.png"],["Cheltenham Town","Cheltenham","Whaddon Road",7066,3,-206,190,71,19,"#C8142F","media/badge-71.png"],["Bristol Rovers","Bristol (Horfield)","Memorial Stadium",12500,3,-258,149,70,20,"#000099","media/badge-70.png"],["Bristol City","Bristol","Ashton Gate",26462,1,-262,144,23,21,"#f42727","media/badge-23.png"],["Newport County","Newport","Rodney Parade",7850,3,-299,159,80,22,"#FECD32","media/badge-80.gif"],["Cardiff City","Cardiff","Cardiff City Stadium",33280,1,-320,147,25,23,"#0000fa","media/badge-25.png"],["Swansea City","Swansea","Swansea.com Stadium",21088,1,-394,164,38,24,"#ffffff","media/badge-38.png"],["Shrewsbury Town","Shrewsbury","New Meadow",9875,3,-275,269,87,25,"#0000fa","media/badge-87.png"],["Wrexham","Wrexham","Racecourse Ground",10771,1,-300,305,43,26,"#C8142F","media/badge-43.png"],["Tranmere Rovers","Birkenhead (Prenton)","Prenton Park",16587,3,-303,337,89,27,"#ffffff","media/badge-89.png"],["Everton","Liverpool (Vauxhall)","Hill Dickinson Stadium",52769,0,-300,343,8,28,"#0606fa","media/badge-8.png"],["Liverpool","Liverpool (Anfield)","Anfield",61276,0,-296,343,13,29,"#d11317","media/badge-13.png"],["Wigan Athletic","Wigan","Brick Community Stadium",25138,2,-265,355,66,30,"#0000fa","media/badge-66.png"],["Bolton Wanderers","Horwich","Toughsheet Community Stadium",28723,1,-254,358,22,31,"#ffffff","media/badge-22.png"],["Preston North End","Preston","Deepdale",23408,1,-269,377,33,32,"#ffffff","media/badge-33.png"],["Blackpool","Blackpool","Bloomfield Road",16500,2,-305,380,46,33,"#F5A12D","media/badge-46.png"],["Fleetwood Town","Fleetwood","Highbury Stadium",5327,3,-302,392,77,34,"#C8142F","media/badge-77.png"],["Newcastle United","Newcastle upon Tyne","St James' Park",52729,0,-162,498,16,35,"#000000","media/badge-16.png"],["Sunderland","Sunderland","Stadium of Light",48095,0,-139,491,18,36,"#EB172B","media/badge-18.png"],["Middlesbrough","Middlesbrough","Riverside Stadium",34742,1,-122,458,29,37,"#f42727","media/badge-29.png"],["York City","York","York Community Stadium",8500,3,-105,399,91,38,"#C8142F","media/badge-91.png"],["Hull City","Kingston upon Hull","MKM Stadium",24983,0,-37,375,10,39,"#f28800","media/badge-10.png"],["Grimsby Town","Cleethorpes","Blundell Park",9546,3,-5,357,79,40,"#1a1a1a","media/badge-79.png"],["Lincoln City","Lincoln","Sincil Bank",11400,1,-54,322,28,41,"#C8142F","media/badge-28.png"],["Doncaster Rovers","Doncaster","Eco-Power Stadium",15231,2,-111,351,51,42,"#C8142F","media/badge-51.png"],["Leeds United","Leeds","Elland Road",37633,0,-157,378,12,43,"#ffffff","media/badge-12.png"],["Bradford City","Bradford","Valley Parade",24840,2,-176,380,47,44,"#890000","media/badge-47.png"],["Huddersfield Town","Huddersfield","Kirklees Stadium",24121,2,-177,365,52,45,"#0074d0","media/badge-52.png"],["Burnley","Burnley","Turf Moor",21990,1,-223,379,24,46,"#6C1D45","media/badge-24.png"],["Accrington Stanley","Accrington","Crown Ground",5450,3,-237,376,68,47,"#C8142F","media/badge-68.png"],["Blackburn Rovers","Blackburn","Ewood Park",31367,1,-249,373,21,48,"#0000fa","media/badge-21.png"],["Rochdale","Rochdale","Spotland Stadium",10249,3,-218,362,84,49,"#101087","media/badge-84.png"],["Oldham Athletic","Oldham","Boundary Park",13186,3,-213,355,82,50,"#0e00f7","media/badge-82.png"],["Manchester City","Manchester (Bradford)","Etihad Stadium",61038,0,-220,348,14,51,"#99c5ea","media/badge-14.png"],["Salford City","Salford","Moor Lane",5108,3,-228,351,86,52,"#FF6600","media/badge-86.png"],["Manchester United","Manchester (Trafford)","Old Trafford",74158,0,-229,346,15,53,"#da020e","media/badge-15.png"],["Stockport County","Stockport (Edgeley)","Edgeley Park",10852,2,-217,340,65,54,"#0000FF","media/badge-65.png"],["Crewe Alexandra","Crewe","Gresty Road",10153,3,-243,309,75,55,"#C8142F","media/badge-75.png"],["Port Vale","Stoke-on-Trent (Burslem)","Vale Park",16800,3,-219,305,83,56,"#ffffff","media/badge-83.png"],["Stoke City","Stoke-on-Trent","bet365 Stadium",30089,1,-218,299,37,57,"#f42727","media/badge-37.png"],["Wolverhampton Wanderers","Wolverhampton","Molineux Stadium",31750,1,-213,259,42,58,"#fdb913","media/badge-42.png"],["Walsall","Walsall (Bescot)","Bescot Stadium",11300,3,-199,256,90,59,"#C8142F","media/badge-90.png"],["West Bromwich Albion","West Bromwich","The Hawthorns",26850,1,-196,251,40,60,"#091453","media/badge-40.png"],["Aston Villa","Birmingham","Villa Park",36887,0,-188,251,1,61,"#660e36","media/badge-2.png"],["Birmingham City","Birmingham (Bordesley)","St Andrew's",29409,1,-187,247,20,62,"#0000fa","media/badge-20.png"],["Coventry City","Coventry","Coventry Building Society Arena",32609,0,-150,245,6,63,"#87cced","media/badge-6.png"],["Burton Albion","Burton upon Trent","Pirelli Stadium",6912,2,-163,282,49,64,"#ffff00","media/badge-49.png"],["Derby County","Derby","Pride Park Stadium",33597,1,-145,291,27,65,"#ffffff","media/badge-27.png"],["Barnsley","Barnsley","Oakwell",23287,2,-147,355,45,66,"#f42727","media/badge-45.png"],["Sheffield Wednesday","Sheffield (Hillsborough)","Hillsborough Stadium",39732,2,-150,341,63,67,"#0000ff","media/badge-63.png"],["Sheffield United","Sheffield (Highfield)","Bramall Lane",32050,1,-147,337,35,68,"#f42727","media/badge-35.png"],["Rotherham United","Rotherham","New York Stadium",12021,3,-136,343,85,69,"#f42727","media/badge-85.png"],["Chesterfield","Chesterfield","SMH Group Stadium",10292,3,-143,325,72,70,"#000099","media/badge-72.png"],["Mansfield Town","Mansfield","Field Mill",10022,2,-120,314,56,71,"#FECD32","media/badge-56.png"],["Notts County","Nottingham","Meadow Lane",19841,2,-114,294,58,72,"#1a1a1a","media/badge-58.png"],["Nottingham Forest","West Bridgford","City Ground",31212,0,-113,294,17,73,"#c8102e","media/badge-17.png"],["Leicester City","Leicester","King Power Stadium",32259,2,-114,262,53,74,"#0202fb","media/badge-53.png"],["Northampton Town","Northampton (Sixfields)","Sixfields Stadium",8203,3,-93,224,81,75,"#8E003B","media/badge-81.png"],["Milton Keynes Dons","Milton Keynes","Stadium MK",30500,2,-73,201,57,76,"#ffffff","media/badge-57.png"],["Plymouth Argyle","Plymouth","Home Park",17900,2,-414,39,61,77,"#003e00","media/badge-61.png"],["Exeter City","Exeter","St James Park",8219,3,-352,73,76,78,"#C8142F","media/badge-76.png"],["AFC Bournemouth","Bournemouth","Dean Court",12357,0,-184,73,2,79,"#f42727","media/badge-0.png"],["Southampton","Southampton","St Mary's Stadium",32384,1,-139,91,36,80,"#ED1A3B","media/badge-36.png"],["Portsmouth","Portsmouth","Fratton Park",20867,1,-106,80,32,81,"#0000fa","media/badge-32.png"],["Brighton & Hove Albion","Falmer","Amex Stadium",32176,0,-8,86,4,82,"#0606fa","media/badge-4.png"],["Crawley Town","Crawley","Broadfield Stadium",6134,3,-19,110,74,83,"#C8142F","media/badge-74.png"],["Gillingham","Gillingham","Priestfield Stadium",11582,3,56,138,78,84,"#000099","media/badge-78.png"],["Bromley","London (Bromley)","Hayes Lane",6100,2,2,139,48,85,"#ffffff","media/badge-48.png"],["Crystal Palace","London (Selhurst)","Selhurst Park",25194,0,-9,140,7,86,"#0202fb","media/badge-7.png"],["AFC Wimbledon","London (Wimbledon)","Plough Lane",9215,2,-19,143,44,87,"#0000d4","media/badge-44.png"],["Fulham","London (Fulham)","Craven Cottage",28107,0,-22,147,9,88,"#ffffff","media/badge-9.png"],["Chelsea","London (Fulham)","Stamford Bridge",40044,0,-19,148,5,89,"#144992","media/badge-5.png"],["Brentford","London (Brentford)","Gtech Community Stadium",17250,0,-29,149,3,90,"#f42727","media/badge-3.png"],["Queens Park Rangers","London (Shepherd's Bush)","Loftus Road",18439,1,-23,151,34,91,"#0000d4","media/badge-34.png"],["Barnet","London (Canons Park)","The Hive Stadium",6500,3,-29,160,69,92,"#fe7a00","media/badge-69.png"]];
function makeRenderer(){
let canvas=$('view')
if(location.hash==='#standard'||(!location.hash.includes('basic')&&!location.pathname.includes('Compatibility'))){
try{
let gl=canvas.getContext('webgl2',{antialias:true})
if(gl&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=8000&&gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS)>0){
let engine=new T.WebGLRenderer({canvas,context:gl,antialias:true})
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();location.replace(location.href.split('#')[0]+'#basic');location.reload()})
return engine}
}catch(e){console.warn(e)}
let copy=canvas.cloneNode();canvas.replaceWith(copy);canvas=copy}
return fallbackRenderer(canvas)}
function fallbackRenderer(canvas){
const ctx=canvas.getContext('2d',{alpha:false}),cache=new WeakMap()
let W,H,buf,pix,depth,bg,bgp
const ground=document.createElement('canvas'),back=ground.getContext('2d',{alpha:false})
const actors=document.createElement('canvas'),front=actors.getContext('2d')
function shade(r,g,b){return 0xff000000|(Math.min(255,b)<<16)|(Math.min(255,g)<<8)|Math.min(255,r)}
function sampleRGB(d,i,u,v,stride=320){
let A=d[i],B=d[i+1],C=d[i+stride],D=d[i+stride+1],x=(u*128)|0,y=(v*128)|0
let m=0xff00ff
let a=(((A&m)*(128-x)+(B&m)*x)>>>7)&m,b=(((C&m)*(128-x)+(D&m)*x)>>>7)&m
let g=((A&65280)*(128-x)+(B&65280)*x)>>>7,h=((C&65280)*(128-x)+(D&65280)*x)>>>7
return ((((a*(128-y)+b*y)>>>7)&m)|(((g*(128-y)+h*y)>>>7)&65280))}
function terrain(camera,F,W,H,pix){
const p=camera.position,m=camera.matrixWorld.elements,base=alt(p),fogRange=Math.min(21500,Math.max(2750,(p.y-base)*11+1250)),D=detail.pixels
let localWeight=clamp((1000-Math.hypot(p.x-detail.x,p.z-detail.z))/350)
let power=clamp((155-Math.hypot((p.x-detail.x)*detail.sx,(p.z-detail.z)*detail.sz))/65)
power=power*power*(3-2*power)*tileFade;localWeight*=tileFade
for(let j=0;j<H;j++){
let a=(H/2-j)/F,k=j*W,rz=m[6]*a-m[10],ry=m[5]*a-m[9],rx=m[4]*a-m[8]
let sky=shade(203-Math.max(0,ry)*128,221-Math.max(0,ry)*87,232-Math.max(0,ry)*36)
if(ry-Math.abs(m[1])>0){pix.fill(sky,k,k+W);continue}
let dist=(base-p.y)/Math.min(-.001,ry),slope=m[1]/F
let fog=Math.min(1,dist/fogRange);fog=fog*fog*(2-fog)
let light=1.07*(1-fog),red=6+fog*202,green=7+fog*214,blue=10+fog*220
let xstep=dist*m[0]/F,zstep=dist*m[2]/F
let x=p.x+dist*rx-W*.5*xstep,z=p.z+dist*rz-W*.5*zstep
for(let i=0;i<W;i++,x+=xstep,z+=zstep){
if(Math.abs(slope)>.00000001){
let vy=ry+(i-W/2)*slope
if(vy>=-.005){pix[k++]=sky;continue}
dist=(base-p.y)/vy
x=p.x+dist*(rx+(i-W/2)*m[0]/F);z=p.z+dist*(rz+(i-W/2)*m[2]/F)}
let xx=x-detail.x+599.5,zz=z-detail.z+599.5
let weight=localWeight*clamp((590-Math.max(Math.abs(xx-600),Math.abs(zz-600)))/155)
let hcol=weight>0?sampleRGB(hood.data,(xx|0)+(zz|0)*1200,xx-(xx|0),zz-(zz|0),1200):0
if(weight>=1){pix[k++]=shade(red+light*(hcol&255),green+light*((hcol>>8)&255),blue+light*(hcol>>16));continue}
let u=(x-detail.x)*detail.sx+detail.ox,v=(z-detail.z)*detail.sz+detail.oz
let blend=Math.min(1,Math.max(0,Math.min(u,v,319-u,319-v)/30))*power
let c=blend>0?sampleRGB(D,(u|0)+320*(v|0),u-(u|0),v-(v|0)):0
let r=c&255,g=(c>>8)&255,b=c>>16
if(blend<1){
let rx=x*750/dx+3000,rz=z*750/dz+1950
let t=sampleRGB(globalPixels,(rx|0)+6000*(rz|0),rx-(rx|0),rz-(rz|0),6000)||0xff694c21
r+=(1-blend)*((t&255)-r);g+=(1-blend)*(((t>>8)&255)-g);b+=(1-blend)*(((t>>16)&255)-b)}
if(weight>0){r+=weight*((hcol&255)-r);g+=weight*(((hcol>>8)&255)-g);b+=weight*((hcol>>16)-b)}
pix[k++]=shade(red+light*r,green+light*g,blue+light*b)
}}}

function prepare(group){
let out=[],textures=[]
for(let mesh of group.children){
if(mesh.material.transparent)continue
let geo=mesh.geometry,verts=geo.attributes.position,idx=geo.index,cl=geo.attributes.color,uv=geo.attributes.uv
let tex=mesh.material.map?.image,texId=-1
if(tex&&tex.getContext){texId=textures.length
let target=document.createElement('canvas');target.width=Math.round(tex.width*.5);target.height=Math.round(tex.height*.5)
let g=target.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(tex,0,0,target.width,target.height)
textures.push({w:target.width,h:target.height,data:new Uint32Array(g.getImageData(0,0,target.width,target.height).data.buffer)})}
let mat=new T.Matrix4(),color=new T.Color(),A=V(),B=V(),C=V(),normal=V(),edge=V()
for(let i=0;i<(mesh.isInstancedMesh?mesh.count:1);i++){
if(mesh.isInstancedMesh){mesh.getMatrixAt(i,mat);mesh.getColorAt(i,color)}
else{mesh.updateMatrix();mat.copy(mesh.matrix)}
for(let f=0;f<(idx?idx.count:verts.count);f+=3){
let a=idx?idx.getX(f):f,b=idx?idx.getX(f+1):f+1,c=idx?idx.getX(f+2):f+2
A.fromBufferAttribute(verts,a).applyMatrix4(mat);B.fromBufferAttribute(verts,b).applyMatrix4(mat);C.fromBufferAttribute(verts,c).applyMatrix4(mat)
normal.subVectors(B,A).cross(edge.subVectors(C,A)).normalize()
let l=.78+.23*Math.abs(normal.y)-.135*normal.x+.07*normal.z
if(cl)color.fromBufferAttribute(cl,a)
let col=shade(Math.sqrt(color.r)*248*l,Math.sqrt(color.g)*248*l,Math.sqrt(color.b)*248*l)&0xffffff
out.push(A.x,A.y,A.z,B.x,B.y,B.z,C.x,C.y,C.z,col,texId)
if(texId>=0)out.push(uv.getX(a),1-uv.getY(a),uv.getX(b),1-uv.getY(b),uv.getX(c),1-uv.getY(c))
}}}
let entry={tri:new Float32Array(out),textures};cache.set(group,entry);return entry}
function draw(group,camera,F){
const {tri:t,textures}=cache.get(group)||prepare(group)
const m=camera.matrixWorld.elements,p=camera.position,o=group.position,X=o.x-p.x,Y=o.y-p.y,Z=o.z-p.z
let ax,ay,az,bx,by,bz,cx,cy,cz
for(let n=0;n<t.length;){
let k=n,col=t[n+9],tex=t[n+10];n+=tex<0?11:17
let x=X+t[k],y=Y+t[k+1],z=Z+t[k+2]
az=-(m[8]*x+m[9]*y+m[10]*z);if(az<2)continue
ax=W/2+F*(m[0]*x+m[1]*y+m[2]*z)/az;ay=H/2-F*(m[4]*x+m[5]*y+m[6]*z)/az
x=X+t[k+3];y=Y+t[k+4];z=Z+t[k+5]
bz=-(m[8]*x+m[9]*y+m[10]*z);if(bz<2)continue
bx=W/2+F*(m[0]*x+m[1]*y+m[2]*z)/bz;by=H/2-F*(m[4]*x+m[5]*y+m[6]*z)/bz
x=X+t[k+6];y=Y+t[k+7];z=Z+t[k+8]
cz=-(m[8]*x+m[9]*y+m[10]*z);if(cz<2)continue
cx=W/2+F*(m[0]*x+m[1]*y+m[2]*z)/cz;cy=H/2-F*(m[4]*x+m[5]*y+m[6]*z)/cz
let i0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),i1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx))),j0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),j1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)))
if(i0>i1||j0>j1)continue
let det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
if(Math.abs(det)<.05)continue
let u=(by-cy)/det,v=(cx-bx)/det,w=(cy-ay)/det,h=(ax-cx)/det
az=1/az;bz=1/bz;cz=1/cz
for(let j=j0;j<=j1;j++){
let a=u*(i0-cx)+v*(j-cy),b=w*(i0-cx)+h*(j-cy)
for(let i=i0;i<=i1;i++,a+=u,b+=w){
let c=1-a-b;if(a<0||b<0||c<0)continue
let ix=j*W+i,q=a*az+b*bz+c*cz
if(q<=depth[ix])continue
depth[ix]=q
if(tex<0)pix[ix]=col|0xff000000
else{let src=textures[tex],sx=(a*t[k+11]*az+b*t[k+13]*bz+c*t[k+15]*cz)/q,sy=(a*t[k+12]*az+b*t[k+14]*bz+c*t[k+16]*cz)/q
let u=Math.max(0,Math.min(src.w-1.01,sx*src.w)),v=Math.max(0,Math.min(src.h-1.01,sy*src.h)),adr=(u|0)+(v|0)*src.w
if(src.data[adr]>>>24<128){depth[ix]=0;continue}
pix[ix]=sampleRGB(src.data,adr,u-(u|0),v-(v|0),src.w)|0xff000000}
}}}}
return {basic:true,setPixelRatio(){},setSize(w,h){
let scale=Math.min(1,Math.sqrt(720000/(w*h)));W=canvas.width=Math.max(1,Math.round(w*scale));H=canvas.height=Math.max(1,Math.round(h*scale));buf=ctx.createImageData(W,H);pix=new Uint32Array(buf.data.buffer);depth=new Float32Array(W*H)
actors.width=W;actors.height=H;ground.width=Math.ceil(W*.46);ground.height=Math.ceil(H*.46)
bg=back.createImageData(ground.width,ground.height);bgp=new Uint32Array(bg.data.buffer)},
render(scene,camera){camera.updateMatrixWorld();let F=H/2/Math.tan(camera.fov*Math.PI/360)
terrain(camera,F*ground.height/H,ground.width,ground.height,bgp)
back.putImageData(bg,0,0);ctx.drawImage(ground,0,0,W,H)
depth.fill(0);pix.fill(0)
let drawn=false
for(let [item,g] of cityCache){if(item.p.distanceTo(camera.position)>1700)continue;draw(g,camera,F);drawn=true}
if(drawn){front.putImageData(buf,0,0);ctx.drawImage(actors,0,0)}}}}

const T=THREE,$=s=>document.getElementById(s),V=(...a)=>new T.Vector3(...a),tau=Math.PI*2,L=520
const renderer=makeRenderer(),scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,4,62000)
scene.background=new T.Color(0x8dd6f5);scene.fog=new T.FogExp2(0xcddde6,.00198)
scene.add(new T.HemisphereLight(0xfffafa,0xb8d4ec,1.78))
const sun=new T.DirectionalLight(0xffedd1,2.14);sun.position.set(-250,400,200);scene.add(sun)
const box=new T.BoxGeometry(),rock=new T.DodecahedronGeometry(1),cone=new T.CylinderGeometry(.06,1,1,7),pole=new T.CylinderGeometry(.5,.5,1,8),mat=new T.MeshLambertMaterial({flatShading:true}),obj=new T.Object3D()
let batches,group
function shape(g,c,x,y,s,w,h,d,ry=0,rx=0,rz=0){
obj.position.set(x,y,-s);obj.scale.set(w,h,d);obj.rotation.set(rx,ry,rz,'YXZ');obj.updateMatrix()
if(!batches.has(g))batches.set(g,[])
batches.get(g).push([obj.matrix.clone(),new T.Color(c)])}
const B=(...a)=>shape(box,...a),R=(...a)=>shape(rock,...a)
function beam(c,a,b,w,g=pole){let m=a.clone().lerp(b,.5),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize()),e=new T.Euler().setFromQuaternion(q,'YXZ');shape(g,c,m.x,m.y,-m.z,w,a.distanceTo(b)+.05,w,e.y,e.x,e.z)}
function board(txt,c,x,y,s,w,h){
let a=document.createElement('canvas');a.width=1024;a.height=128;let ctx=a.getContext('2d');ctx.fillStyle=c;ctx.fillRect(0,0,1024,128);ctx.fillStyle='white';ctx.font='900 84px Arial';ctx.textAlign='center';ctx.fillText(txt.toUpperCase(),512,94,975)
let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace
let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));m.position.set(x,y,-s);group.add(m)}
// Seating, trim, structural form, four stand heights, seat mosaic
const grounds=`af0928 ffffff ellipse 32 29 32 29 -
721830 89cbee gable 31 28 23 20 AVFC
b01925 181819 post 13 10 11 10 AFCB
ba3230 ffffff mix 20 15 12 17 -
176bc4 ffffff wave 30 15 18 16 ALBION
104baf ffffff tiers 32 24 31 22 CHELSEA
6eafdb 172d56 bowl 19 18 20 18 CCFC
174188 cf2432 post 17 29 15 18 PALACE
1343a2 ffffff barrel 30 29 30 30 EVERTON
222426 ffffff cottage 26 15 12 16 FULHAM
202327 ffaf19 wave 24 15 16 15 HULL CITY
195bb6 ffffff post 21 25 16 23 ITFC
2055a2 ffc832 tiers 34 16 17 17 LEEDS UNITED
b31022 ffffff kop 37 30 22 23 LIVERPOOL FC
6cb9ed ffffff mast 29 35 29 35 MAN CITY
bd1724 ffffff truss 36 31 18 31 MANCHESTER UNITED
252a32 ffffff corner 40 40 19 19 NEWCASTLE
ba1924 ffffff tiers 24 22 12 17 FOREST
b4202e ffffff corner 28 27 18 18 SUNDERLAND
172947 ffffff ellipse 35 34 32 30 SPURS
1254be ffffff corner 22 20 13 23 BLUES
2061a7 ffffff tiers 23 22 13 21 ROVERS
1b4988 ffffff mast 23 20 23 20 BWFC
b71726 ffffff corner 30 17 16 15 BRISTOL
773047 8dc4ee tiers 24 22 12 15 BURNLEY
1345b8 ffffff bowl 27 17 21 17 CARDIFF CITY
c91f26 ffffff corner 25 23 15 12 CHARLTON
25282c ffffff bowl 24 18 19 18 DERBY
bd1927 ffffff post 14 8 10 12 IMPS
bf2026 ffffff bowl 23 18 17 18 BORO
163e83 ffffff tiers 19 18 19 18 MILLWALL
117443 ffe02d corner 23 16 16 19 NORWICH
1852a5 ffffff gable 15 19 13 11 POMPEY
1f3762 ffffff frame 17 17 16 17 PNE
154ca3 ffffff post 16 16 16 16 QPR
c81c2c ffffff tiers 23 22 17 17 BLADES
c71927 ffffff bowl 19 19 19 19 SAINTS
c2202b ffffff corner 24 17 17 17 STOKE CITY
222629 ffffff bowl 16 15 16 15 SWANSEA
f0b921 202126 corner 20 16 12 15 WATFORD
142a57 ffffff wave 22 17 13 17 ALBION
772641 88c5eb oval 30 30 30 30 WEST HAM UNITED
f39c17 191c23 tiers 25 28 21 19 WOLVES
bf1825 ffffff tiers 18 10 15 13 WREXHAM
1055a5 ffdb24 frame 15 8 8 8 DONS
c32032 ffffff tiers 23 16 10 14 BARNSLEY
fa7725 ffffff corner 17 15 10 15 BFC
861c3c ffb51b corner 26 25 13 16 BANTAMS
292b31 ffffff post 10 8 6 7 BROMLEY
d8a319 161b1c terrace 10 7 7 7 BURTON
efb421 1a1d21 post 12 12 7 7 CAMBRIDGE
bd1929 ffffff bowl 13 13 13 13 ROVERS
1861a3 ffffff arch 23 15 17 22 TOWN
1553bf ffffff bowl 19 19 19 19 LEICESTER
bf2334 ffffff flats 16 9 10 9 ORIENT
ef6622 17478e post 12 10 7 10 LUTON
1c58a1 ffc82c tiers 21 11 6 11 STAGS
23252b ffffff bowl 22 21 22 21 MK DONS
232528 ffffff frame 19 15 13 15 NOTTS COUNTY
1c4a93 ffdd13 tiers 19 14 14 0 OXFORD
1457ab ffffff post 18 11 12 10 POSH
006144 ffffff corner 17 14 14 14 ARGYLE
1853a5 ffffff bowl 21 15 15 15 READING
1553a0 ffffff truss 24 18 19 17 SWFC
b81f30 ffffff terrace 10 10 7 8 BORO
144aa3 ffffff post 13 16 10 8 COUNTY
1254b0 ffffff frame 18 17 18 17 WIGAN
23569c 8dc6e9 tiers 18 10 9 8 WYCOMBE
c42b29 ffffff terrace 8 7 7 5 STANLEY
e88822 20252b frame 11 10 5 7 BARNET
2052a2 ffffff terrace 12 10 10 7 ROVERS
c22c2c ffffff post 9 9 11 6 CTFC
1652a2 ffffff frame 13 11 11 11 SPIREITES
165aa9 ffffff frame 13 11 11 11 COL U
b62928 ffffff terrace 11 7 6 7 REDS
c5192c ffffff post 21 9 8 9 CREWE
c92b2d ffffff terrace 14 10 9 8 ECFC
c1202b ffffff wave 14 8 7 7 FLEETWOOD
1c58a1 ffffff open 19 15 11 10 GILLS
242529 ffffff post 21 12 9 9 GTFC
272b33 f7aa14 open 13 6 11 0 NEWPORT
8b2547 ffffff frame 13 8 9 8 COBBLERS
124aac ffffff post 15 13 13 10 OLDHAM
202127 ffffff post 20 12 12 14 VALE
1f56a1 ffffff terrace 13 10 9 8 ROCHDALE
c21a2a ffffff step 19 14 11 14 MILLERS
c71d2a ffffff terrace 8 7 8 7 SALFORD
21499b ffae1b frame 13 11 11 11 SHREWS
bd2026 ffffff open 17 11 14 8 SWINDON
1e55af ffffff tiers 16 20 13 12 TRANMERE
c8202c ffffff tiers 11 18 10 9 WALSALL
b42935 2d65a4 mix 14 10 10 10 YORK`.split('\n').map(l=>{let [c,a,type,...r]=l.split(' ');return {c:'#'+c,a:'#'+a,type,H:r.slice(0,4).map(Number),text:r.slice(4).join(' ')}})

function grass(x,s){
let t=canvasTex(900,600,(g,w,h)=>{
let rnd=4271
const noise=()=>((rnd=rnd*16807%2147483647)/2147483647)
g.scale(w/108,h/72);g.translate(54,36)
g.fillStyle='#338541';g.fillRect(-54,-36,108,72)
for(let i=0;i<20;i++){
g.fillStyle=i%2?'#478c46':'#528f4a';g.fillRect(-52.5+i*5.25,-34,5.27,68)}
for(let i=0;i<12;i++){g.fillStyle=i%2?'#b5d58315':'#05482112';g.fillRect(-53,-34+i*68/12,106,68/12)}
for(let i=0;i<9000;i++){g.fillStyle=i%2?'#f4ebbc14':'#19371114';g.fillRect(noise()*108-54,noise()*72-36,.22,.26)}
g.strokeStyle='#ecefd5';g.lineWidth=.44
g.strokeRect(-52.5,-34,105,68)
g.beginPath();g.moveTo(0,-34);g.lineTo(0,34);g.stroke()
g.beginPath();g.arc(0,0,9.15,0,tau);g.stroke()
g.fillStyle='white';g.fillRect(-.3,-.3,.6,.6)
for(let k of [-1,1]){
g.save();g.scale(k,1)
g.strokeRect(36,-20.16,16.5,40.32);g.strokeRect(47,-9.16,5.5,18.32)
g.fillRect(41.2,-.3,.6,.6);g.beginPath();g.arc(41.5,0,9.15,Math.PI-.926,Math.PI+.926);g.stroke()
g.restore()}
let shade=g.createLinearGradient(15,12,21,36);shade.addColorStop(0,'#09222400');shade.addColorStop(1,'#0922245c')
g.fillStyle=shade;g.fillRect(-54,-36,108,72)
})
let m=new T.Mesh(new T.PlaneGeometry(108,72),new T.MeshBasicMaterial({map:t}))
m.position.set(x,.61,-s);m.rotation.x=-Math.PI/2;group.add(m)}

function canvasTex(w,h,draw){
let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'),w,h)
let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function surface(tex){
let points=[],uv=[],rgb=[]
return {quad(a,b,c,d,col='#ffffff',u=0,v=0,U=1,W=1){
let color=new T.Color(col)
for(let p of [a,b,c,a,c,d]){points.push(p.x,p.y,p.z);rgb.push(color.r,color.g,color.b)}
uv.push(u,v,U,v,U,W,u,v,U,W,u,W)},
finish(){if(!points.length)return
let g=new T.BufferGeometry()
for(let [k,a,n] of [['position',points,3],['color',rgb,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,n))
g.computeVertexNormals();group.add(new T.Mesh(g,new T.MeshLambertMaterial({map:tex||null,side:T.DoubleSide,vertexColors:true})))}}}
function seats(p,id){
return canvasTex(1536,768,(g,w,h)=>{
g.fillStyle=p.c;g.fillRect(0,0,w,h)
for(let j=0;j<4;j++){
let top=j*192
if(id===0&&j===0){g.fillStyle="#fff";g.font="bold 80px Arial";g.textAlign="center";g.fillText("ARSENAL",768,top+79)}
if(p.type==='mix')for(let a=0;a<2200;a++){
g.fillStyle=[p.c,p.a,'#e4b31a','#d9d9d5','#283237'][(a*17%13)%5];g.fillRect((a*137)%w,top+(a*53)%188,11,6)}
if(j===0&&p.text!='-'){g.fillStyle=p.a;g.textAlign='center';g.font='1000 96px Arial';g.fillText(p.text,768,top+126,1220)}
for(let k=0;k<32;k++){g.fillStyle='#040b1b2b';g.fillRect(0,top+k*6,w,2);g.fillStyle='#ffffff26';g.fillRect(0,top+k*6+2,w,1)}
for(let k=0;k<192;k++){g.fillStyle='#10121818';g.fillRect(k*8,top,1,192)}
for(let k=0;k<10;k++){g.fillStyle='#c1b8a9';g.fillRect(75+k*154,top,10,192);g.fillStyle='#172024';g.fillRect(63+k*154,top+110,34,18)}
for(let b=0;b<10;b++){let X=75+b*154;g.fillStyle='#0d1422';g.fillRect(X-17,top+84,44,26);g.fillStyle='#f8e19a';g.fillRect(X-15,top+85,40,3)}
let grad=g.createLinearGradient(0,top,0,top+190);grad.addColorStop(0,'#071220b0');grad.addColorStop(.68,'#10182500');grad.addColorStop(1,'#ffffff19');g.fillStyle=grad;g.fillRect(0,top,w,192)
}})}
function canopy(){
return canvasTex(512,256,(g,w,h)=>{
let grad=g.createLinearGradient(0,0,0,h)
for(let [v,c] of [[0,'#87939d'],[.04,'#f5f6f2'],[.38,'#cdd3d6'],[.7,'#fafaf6'],[.97,'#c3cacc'],[1,'#83909a']])grad.addColorStop(v,c)
g.fillStyle=grad;g.fillRect(0,0,w,h)
for(let i=0;i<w;i+=32){
g.fillStyle='#36445435';g.fillRect(i,0,3,h);g.fillStyle='#ffffffbc';g.fillRect(i+3,0,3,h)}
for(let i of [40,129,205]){g.fillStyle='#46505c3d';g.fillRect(0,i,w,2)}
})}
function fascia(name,c,a){
return canvasTex(1024,96,(g,w,h)=>{
g.fillStyle='#111b29';g.fillRect(0,0,w,h)
g.fillStyle=c;g.fillRect(0,9,w,78)
g.fillStyle='#ffffff';g.textAlign='center';g.font='bold 56px Arial'
g.fillText(name.toUpperCase(),512,68,830)
g.fillStyle=a;for(let x of [0,931])for(let j=0;j<3;j++)g.fillRect(x+j*30,9,13,78)
})}
function stadium(d){
let [name,,ground,cap,,,,id]=d,p=grounds[id],{type,H,c,a}=p
let x=106,s=174,white=0xeeeae1,dark=0x283038
B(0x898882,x,.12,s,203,.32,167)
B(0x26492c,x,.32,s,117,.25,78)
grass(x,s);for(let k of [-1,1]){for(let j of [-1,1]){B(white,x+52.5*k,1.88,s+j*3.7,.16,2.65,.16);B(white,x+52.5*k,.65,s+j*3.7,4,.1,.12)}
B(white,x+52.5*k,3.2,s,.16,.16,7.6)
for(let t=-4;t<=4;t++)beam(white,V(x+52.5*k,3.2,-s+t*.91),V(x+54.4*k,.6,-s+t*.91),.055)
for(let j=-7;j<=7;j++)B(j%2?c:0xd7d6d4,x+j*7,1,s+k*36,6.95,1,.2)}

let shade=surface(),skin=surface(),rows=surface(seats(p,id)),round=['ellipse','bowl','wave','mast','oval','barrel','mix','step','corner'].includes(type),oval=['ellipse','oval','mast'].includes(type)
let detail=!renderer.basic,panels=detail&&surface(canopy()),signs=detail&&surface(fascia(name,c,a))
if(detail){
for(let k of [-1,1]){
for(let j of [-1,1]){
let X=x+k*52.5,S=s+j*34
B(white,X,1.36,S,.1,1.55,.1);B(0xffcc37,X+.23,2,S,.5,.36,.08)}
for(let h=1;h<6;h++)B(0xd6e1d9,x+k*54.35,.6+h*.41,s,.06,.055,7.5)
for(let h=-6;h<=6;h++)B(white,x+k*54.35,1.83,s+h*.6,.054,2.46,.054)
B(0x142235,x+k*12,1.24,s-36.9,13,1.5,2.3)
B(c,x+k*12,2.18,s-36.9,13.4,.4,2.5)
for(let r=-5;r<=5;r++)B(a,x+k*12+r,1.45,s-35.72,.7,.86,.4)
}}
let steel='#dadcda',glass='#344551',brick='#8c5041',outer=[1,8,9,13,15,32,55,63,79].includes(id)?brick:'#a5a8a7'
for(let j=0;j<4;j++){
if(!H[j])continue
let end=j%2,b=j*Math.PI/2,len=end?38:56,N=round?32:20,roof=!(type==='open'&&j===(id===80?1:3))&&!(id===68&&j===3)
function at(u,r,h){
let t=u*2-1,f=Math.abs(t),y=H[j],adj=H[(j+(t>0?1:3))%4]
if(round)y+=(adj-y)*.5*Math.pow(f,4)
let D=6+y*.69,travel=len*t,out=end?57:39
if(round){
let k=oval?.53:.77,ang=Math.max(0,(f-k)/(1-k))*Math.PI/4,rad=(1-k)*len
travel=Math.sign(t)*(len*Math.min(k,f)+(rad+D*r)*Math.sin(ang))
out+=D*r*Math.cos(ang)-rad*(1-Math.cos(ang))
if(oval){let ext=id===41?18:5;out+=ext*(1-t*t)+4*r*(1-t*t)}
}else out+=D*r
return V(x+Math.cos(b)*travel+Math.sin(b)*out,.75+h*y,-s+Math.sin(b)*travel-Math.cos(b)*out)}
// Shared endpoints seal the bends between adjacent stands.
function P(u,r,h){let v=at(u,r,h);if(oval){let t=2*u-1,z=Math.abs(t),ang= Math.atan(t),D=6+.69*(H[j]+.5*((H[(j+(t>0?1:3))%4])-H[j])*z**4),extra=id===41?17:5;let rad=1/Math.pow(1+Math.pow(z,3.2),1/3.2),A=(57+extra+D*r)*rad,C=(39+extra+D*r)*rad;return V(x+A*(Math.cos(b)*t+Math.sin(b)),v.y,-s+C*(Math.sin(b)*t-Math.cos(b)))}if(round){
let t=2*u-1,k=oval?.53:.77,fade=Math.max(0,(Math.abs(t)-k)/(1-k)),adj=H[(j+(t>0?1:3))%4],D=6+.345*(H[j]+adj)
let off=((1-k)*46*(Math.SQRT1_2-1)+D*r*Math.SQRT1_2)
let X=x+Math.sign(Math.cos(b)*Math.sign(t)+Math.sin(b))*(56.5+off),Z=-s+Math.sign(Math.sin(b)*Math.sign(t)-Math.cos(b))*(38.5+off)
let edge=at(t>0?1:0,r,h);v.x+=(X-edge.x)*fade**2;v.z+=(Z-edge.z)*fade**2}
return v}
let rib=(u)=>type==='arch'||type==='wave'&&j===0?.32*(1-(2*u-1)**2):type==='barrel'&&!end?.22*Math.sin(Math.PI*u):type==='gable'?.18*(1-Math.abs(u*2-1)):type==='ellipse'?.1*Math.sin(Math.PI*u):type==='step'?.05*Math.floor(u*4):0
let R=(u,t)=>P(u,t,1.12+rib(u)+.105*(1-t))
let multi=H[j]>=21&&!(id===19&&j===1)&&!(id===8&&j===1)
for(let i=0;i<N;i++){
let l=i/N,r=(i+1)/N
function band(t,h,T,K,color){skin.quad(P(l,t,h),P(r,t,h),P(r,T,K),P(l,T,K),color)}
function tier(t,h,T,K,v,w){rows.quad(P(l,t,h),P(r,t,h),P(r,T,K),P(l,T,K),'#ffffff',l,(3-j+v)/4,r,(3-j+w)/4)}
if(multi){tier(0,0,.46,.36,0,.33);band(.46,.36,.46,.45,glass);band(.46,.45,.42,.485,steel);tier(.42,.485,1,.98,.34,1)}
else tier(0,0,1,.96,0,1)
band(1,0,1,1.12,outer);band(1.02,.34,1.02,.68,glass);band(1.025,.7,1.025,.92,id===19?'#606471':id===8?steel:c)
beam(steel,P(l,1.03,0),P(l,1.03,1.12),.32,box)
if(!round&&(i===0||i===N-1)){let t=i===0?0:1;skin.quad(P(t,0,0),P(t,1,0),P(t,1,1),P(t,0,.09),outer)}
if(!roof)continue
let lip=j===2?.58:.32
let cast=v=>V(v.x+.52*v.y,.67,v.z-.48*v.y)
shade.quad(cast(R(l,lip-.1)),cast(R(r,lip-.1)),cast(R(r,1.07)),cast(R(l,1.07)))
shade.quad(cast(R(l,1.07)),cast(R(r,1.07)),P(r,1,0).setY(.67),P(l,1,0).setY(.67))
if(detail){
panels.quad(R(l,lip),R(r,lip),R(r,1.09),R(l,1.09),'#ffffff',i%4/4,0,(i%4+1)/4,1)
let U=i%(N/4)/(N/4),W=U+4/N
let h=multi?.36:.985
let Q=(u,v)=>P(u,multi?.455:.98,h+v)
signs.quad(Q(l,0),Q(r,0),Q(r,.088),Q(l,.088),'#ffffff',U,0,W,1)
let lipEdge=u=>R(u,lip-.09)
skin.quad(lipEdge(l),lipEdge(r),lipEdge(r).add(V(0,-1.1,0)),lipEdge(l).add(V(0,-1.1,0)),id===19?'#f2f6fa':c)
if(i%2===0)beam(white,lipEdge(l).add(V(0,-1.25,0)),lipEdge(r).add(V(0,-1.25,0)),.42,box)
if(id===19||id===0){
let A=P(l,1.05,.15),B=P(r,1.05,.92)
beam(id===19?'#b5c5ce':'#efefeb',A,B,.65,box)}
}else skin.quad(R(l,lip),R(r,lip),R(r,1.09),R(l,1.09),i%2?'#ced1ce':'#d9d9d3')
skin.quad(R(l,lip-.09),R(r,lip-.09),R(r,lip),R(l,lip),'#8cabb5')
skin.quad(R(l,1.09),R(r,1.09),P(r,1,1),P(l,1,1),steel)
if(!renderer.basic)beam('#92999c',R(l,lip).add(V(0,.24,0)),R(l,1.08).add(V(0,.24,0)),.36,box)
if(['truss','arch','frame','mast','ellipse','wave','kop','barrel'].includes(type)){
let top=u=>R(u,.72).add(V(0,1+Math.sin(Math.PI*u)*(type==='arch'?9:4),0))
beam(steel,top(l),top(r),.62);beam(steel,top(l),R(r,.72),.26);beam(steel,top(r),R(r,.72),.2)}
if(type==='post'&&i%5===2)beam(steel,P(l,.18,0),R(l,.32),.24)
if(type==='mast'&&i%8===4){let tip=P(l,1.16,1.73);beam(steel,tip,P(l,1.16,0),1.12);for(let z of [-.12,0,.12])beam(steel,tip,R(l+z,.37),.17)}
}
if(j===2){let z=-P(.5,1.05,.5).z-1;board(ground,dark,x,.75+H[j]*.56,z,Math.min(68,ground.length*3.4),Math.min(6,H[j]*.32))}
}
if(detail){panels.finish();signs.finish()}skin.finish();rows.finish();shade.finish()
let shadow=group.children.at(-1)
shadow.material.dispose()
shadow.material=new T.MeshBasicMaterial({color:0x0b1724,transparent:true,opacity:.39,side:T.DoubleSide,depthWrite:false,forceSinglePass:true})
if(!round&&type!=='arch')for(let k of [-1,1])for(let j of [-1,1]){
let X=x+k*61,S=s+j*43,h=Math.max(...H)+8
for(let a of [-1,1])beam(dark,V(X+a,0,-S),V(X+a*.4,h,-S),.38)
B(dark,X,h,S,7,3,.65)
for(let i=-2;i<=2;i++)for(let r of [-1,1])B(0xfff4db,X+i*1.32,h+r*.71,S-.4,1.1,1.12,.25)}
if(id===9||id===1||id===32){
let X=x-65,Z=s-46;B(brick,X,6,Z,17,12,13);B(steel,X,9,Z-6.6,17,2,.6)
for(let k of [-1,1])B(0x38414a,X,13,Z+3.7*k,20,.7,9,0,-k*.47)}
if(id===54)for(let i of [-1,1])for(let j of [-1,1]){let X=x+65*i,Z=s+j*48;B(0xb59479,X,13,Z,15,26,15);for(let k=1;k<8;k++)B(glass,X,k*3,Z-7.6,14,1.6,.25)}
}

function noise(x,y){
let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v)
let h=(a,b)=>{let f=Math.sin(a*127.1+b*311.7)*43758.545;return f-Math.floor(f)}
return (1-u)*((1-v)*h(i,j)+v*h(i,j+1))+u*((1-v)*h(i+1,j)+v*h(i+1,j+1))}
const skyTex=canvasTex(2048,512,(g,w,h)=>{
let im=g.createImageData(w,h)
for(let j=0;j<h;j++)for(let i=0;i<w;i++){
let v=Math.max(0,(h*.5-j)/h),k=(j*w+i)*4,t=Math.min(1,v*5),a=i/w*tau,b=2/(.035+v),x=b*Math.sin(a),y=b*Math.cos(a)
let q=0;for(let z=1;z<=16;z*=2)q+=noise(x*z,y*z)/z
let cover=Math.min(1,Math.max(0,(q-.93)*3))*Math.min(1,v*27)
;[204-145*t,222-93*t,230-40*t].forEach((n,l)=>im.data[k+l]=n*(1-cover)+(208+Math.min(44,(q-1)*83)+l*3)*cover)
im.data[k+3]=255}
g.putImageData(im,0,0)})
const sky=new T.Mesh(new T.SphereGeometry(52000,48,32),new T.MeshBasicMaterial({map:skyTex,side:T.BackSide,fog:false,depthWrite:false}))
sky.renderOrder=-1;scene.add(sky)

const dx=67600,dz=111195
const position=(lat,lon)=>V((lon+2)*dx,0,(53-lat)*dz)
const uv=p=>[p.x/dx+4,p.z/dz+2.6]
function coverAt(p){let [u,v]=uv(p);return cover[Math.floor(u*1000)+8000*Math.floor(v*1000)]}
function alt(p){
let [u,v]=uv(p),x=u*200-.5,z=v*200-.5,i=Math.floor(x)+Math.floor(z)*1600
x-=Math.floor(x);z-=Math.floor(z)
return ((1-x)*height[i]+x*height[i+1])*(1-z)+((1-x)*height[i+1600]+x*height[i+1601])*z}
let landTex=new T.DataTexture(cover,8000,6000,T.RedFormat)
landTex.needsUpdate=true
let bits=new Uint8Array(height.length*2)
height.forEach((v,i)=>{bits[2*i]=v>>8;bits[2*i+1]=v%256})
let demTex=new T.DataTexture(bits,1600,1200,T.RGFormat)
demTex.magFilter=demTex.minFilter=T.LinearFilter;demTex.needsUpdate=true
const flats=Array.from({length:8},()=>V(1e6,0,1e6))

let hood=null,detail=null,selectedTile=null,globalPixels=null
function readPixels(im,x,y,w,h){
const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(im,x,y,w,h,0,0,w,h)
return new Uint32Array(g.getImageData(0,0,w,h).data.buffer)}
if(renderer.basic)globalPixels=readPixels(atlas,0,0,6000,4200)
const ready=new Map(),pending=new Map()
let tileFade=1
function warm(i){
if(ready.has(i))return
if(pending.has(i))return pending.get(i)
let job=photo(baked[i]).then(im=>{
let item=hubs[i],[a,b,x,y,res]=item.tile
let tex=aerialTexture(im)
if(!renderer.basic)renderer.initTexture(tex)
ready.set(i,{tex,data:renderer.basic?readPixels(im,0,0,1200,1200):null,detail:{x:item.p.x,z:item.p.z,sx:res/dx,sz:res/dz,ox:x-.5,oz:y-.5,pixels:renderer.basic?readPixels(local,a,b,320,320):null}})
pending.delete(i)
if(idx>=0&&!playing&&(idx===i||(idx+1)%92===i))render()
})
pending.set(i,job);return job}
function updateAerial(p,n,f){
let next=(n+1)%92
warm(n);warm(next);if(f<.5)warm((n+2)%92)
for(let [i,v] of ready)if(![n,next,(n+91)%92,(n+2)%92].includes(i)){v.tex.dispose();ready.delete(i)}
let a=ready.get(n),b=ready.get(next)
if(!a&&!b){uniforms.enabled.value=tileFade=0;return}
let from=a||b,to=b||a
hood=f<.75?from:to;detail=hood.detail
tileFade=ease(Math.abs(f-.75)/.085)
uniforms.enabled.value=1
uniforms.blend.value=a&&b?ease((f-.66)/.18):0
for(let [key,v,i] of [['',from,a?n:next],['B',to,b?next:n]]){
let d=v.detail
uniforms['city'+key].value=v.tex
uniforms['tileArea'+key].value.set(d.x,d.z,d.sx,d.sz)
uniforms['offset'+key].value.set(...hubs[i].tile.slice(0,4))
}}
function aerialTexture(image){
let tex=new T.Texture(image);tex.flipY=false;tex.anisotropy=4;tex.needsUpdate=true;return tex}
const uniforms={enabled:{value:1},cityB:{value:null},tileAreaB:{value:new T.Vector4()},offsetB:{value:new T.Vector4()},blend:{value:0},city:{value:null},dem:{value:demTex},regional:{value:aerialTexture(atlas)},nearby:{value:aerialTexture(local)},offset:{value:new T.Vector4()},tileArea:{value:new T.Vector4()},flats:{value:flats},haze:{value:0.0002}}
const grid=new T.PlaneGeometry(2,2,256,256)
let field=new T.Mesh(grid,new T.ShaderMaterial({uniforms,
vertexShader:`uniform sampler2D dem;uniform vec3 flats[8];varying vec3 wp;varying vec2 tex;
void main(){
vec2 a=position.xy;vec2 p=a*(1400.+pow(abs(a),vec2(3.))*36000.)+cameraPosition.xz;
tex=(p/vec2(67600.,111195.)+vec2(4.,2.6))/vec2(8.,6.);
float h=dot(texture2D(dem,tex).rg,vec2(65280.,255.));
for(int i=0;i<8;i++)h=mix(flats[i].y,h,smoothstep(155.,300.,distance(p,flats[i].xz)));
wp=vec3(p.x,h,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
fragmentShader:`uniform sampler2D regional,nearby,city;uniform vec4 offset,tileArea;uniform float haze;varying vec3 wp;varying vec2 tex;
uniform sampler2D cityB;uniform vec4 tileAreaB,offsetB;uniform float blend,enabled;
vec3 layer(vec3 base,sampler2D town,vec4 rect,vec4 uvOff){
vec2 st=(wp.xz-rect.xy)*rect.zw+uvOff.zw;
vec2 edge=min(st,320.-st);
float alpha=smoothstep(2.,34.,min(edge.x,edge.y))*smoothstep(0.,.42,1.-length((cameraPosition.xz-rect.xy)*rect.zw)/155.);
vec3 col=mix(base,texture2D(nearby,(uvOff.xy+st)/vec2(3200.,3200.)).rgb,alpha);
vec2 district=wp.xz-rect.xy;
col=mix(col,texture2D(town,district/1200.+.5).rgb,(1.-smoothstep(435.,590.,max(abs(district.x),abs(district.y))))*(1.-smoothstep(650.,1000.,distance(cameraPosition.xz,rect.xy))));
return col;}
void main(){
float dist=length(cameraPosition-wp);
vec3 base=texture2D(regional,tex*vec2(1.,6./5.6)).rgb;
vec3 col=base;
if(enabled>0.){
if(blend<1.)col=layer(base,city,tileArea,offset);
if(blend>0.)col=mix(col,layer(base,cityB,tileAreaB,offsetB),blend);}
vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));if(N.y<0.)N=-N;
col*=clamp(.90+.34*dot(N,normalize(vec3(-.7,.65,.35))),.58,1.28);
float fog=1.-exp(-pow(dist*haze,1.6));
gl_FragColor=vec4(mix(col+vec3(.02,.024,.038),vec3(.805,.866,.903),fog),1.);}`,side:T.DoubleSide}))
field.frustumCulled=false;scene.add(field)


let cityCache=new Map()
function* district(item,group){
let near=sites.filter(other=>other!==item&&other.p.distanceTo(item.p)<1350)
let xyz=[],rgb=[],uvs=[],wall=new T.Color(),top=new T.Color()
function point(v,y,c,u,w){
xyz.push(106+v.x,y,v.y-174);rgb.push(c.r,c.g,c.b);uvs.push(u,w)}
let tones=[0xb09980,0x957365,0xb7957e,0x927867,0xad8979,0xaa9584,0x9d806a],slate=[0x645b54,0x696767,0x64514b,0x706158,0x71584c,0x736e68]
let seed=3,count=0
for(let path of item.streets){
if(++count%180===0)yield
let verts=[],x=0,z=0,skip=false,area=0
for(let i=1;i<path.length;i+=2){
let X=path[i],Z=path[i+1]
if(Math.abs(X)<109&&Math.abs(Z)<86){skip=true;break}
if(verts.length&&verts.at(-1).x===X&&verts.at(-1).y===Z)continue
verts.push(new T.Vector2(X,Z));x+=X;z+=Z}
let N=verts.length;if(skip||N<3||N>140)continue
x/=N;z/=N;let r=Math.hypot(x,z);if(r<115||r>570)continue
let world=item.p.clone().add(V(x,0,z))
if(near.some(s=>s.p.distanceTo(world)<r))continue
for(let i=0;i<N;i++){let a=verts[i],b=verts[(i+1)%N];area+=a.x*b.y-a.y*b.x}
if(area<54||area>34000)continue
let floor=(alt(world)-item.p.y)*ease((r-155)/145)
let faces=T.ShapeUtils.triangulateShape(verts,[]);N=verts.length
if(!faces.length)continue
seed=(seed*16807)%2147483647
let height=Math.max(4.5,Math.min(85,-path[0])),y=floor+height+(seed%41)*.012
let floors=Math.max(1,Math.round(height/3.25))
top.set(area>2500?0x979591:slate[seed%slate.length])
for(let tri of faces)for(let i of tri)point(verts[i],y,top,.04,.04)
wall.set(tones[seed%tones.length])
for(let i=0;i<N;i++){
let a=verts[i],b=verts[(i+1)%N],w=Math.max(1,Math.round(a.distanceTo(b)/3))
point(a,floor-3,wall,0,-1);point(a,y,wall,0,floors);point(b,y,wall,w,floors)
point(b,y,wall,w,floors);point(b,floor-3,wall,w,-1);point(a,floor-3,wall,0,-1)
}}
let geom=new T.BufferGeometry()
for(let [key,data,size] of [['position',xyz,3],['color',rgb,3],['uv',uvs,2]])geom.setAttribute(key,new T.Float32BufferAttribute(data,size))
geom.computeVertexNormals()
let tex=canvasTex(64,64,g=>{g.fillStyle='#fff';g.fillRect(0,0,64,64);g.fillStyle='#413e3a';g.fillRect(15,16,33,34);g.fillStyle='#737c86';g.fillRect(17,18,29,30);g.fillStyle='#daceb7';g.fillRect(30,16,2,34);g.fillRect(14,48,36,4);g.fillRect(15,26,33,2)})
tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
let blocks=new T.Mesh(geom,new T.MeshLambertMaterial({map:tex,vertexColors:true,side:T.DoubleSide}))
blocks.userData.blocks=true;group.add(blocks)}
function* construct(item){
group=new T.Group();batches=new Map()
stadium(item.d)
let model=group,parts=batches
if(!renderer.basic){yield;yield* district(item,model)}
for(let [g,items] of parts){let m=new T.InstancedMesh(g,mat,items.length);items.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)});model.add(m)}
model.position.copy(item.p).add(V(-106,0,174))
return model}
let builds=new Map()
function prepareModel(item,now){
if(cityCache.has(item))return
if(!builds.has(item))builds.set(item,construct(item))
let job=builds.get(item)
do{
let {done,value}=job.next()
if(done){builds.delete(item);cityCache.set(item,value);scene.add(value);return}
}while(now)
}
function surroundings(p,n){
let close=[hubs[n],hubs[(n+1)%92]]
for(let other of hubs)if(!close.includes(other)&&other.p.distanceTo(p)<1450&&close.length<6)close.push(other)
flats.forEach((f,i)=>close[i]?f.copy(close[i].p):f.set(1e6,0,1e6))
let ahead=hubs[(n+2)%92]
close.push(ahead)
for(let key of builds.keys())if(!close.includes(key))builds.delete(key)
for(let [item,g] of cityCache){if(!close.includes(item)){
scene.remove(g);g.children.forEach(m=>{if(m.isInstancedMesh)m.dispose();else{m.geometry.dispose();m.material.map?.dispose();m.material.dispose()}});cityCache.delete(item)}}
for(let item of close)prepareModel(item,item!==ahead||!playing||item.p.distanceTo(p)<1700)
}

let base=document.createElement('canvas'),m=$('airmap'),project
base.width=m.width=348;base.height=m.height=460
m.onclick=()=>{allMap=!allMap;render()}
function drawMap(n,p){
let key=n+':'+allMap
if(lastMap!==key){
lastMap=key
let g=base.getContext('2d'),route=tours[n].route,X=route.map(a=>a.p.x),Z=route.map(a=>a.p.z)
let x=allMap?-11000:(Math.min(...X)+Math.max(...X))/2,z=allMap?69000:(Math.min(...Z)+Math.max(...Z))/2
let scale=allMap?1490:Math.max(13,(Math.max(...X)-Math.min(...X))/273,(Math.max(...Z)-Math.min(...Z))/372)
project=p=>[174+(p.x-x)/scale,230+(p.z-z)/scale]
let im=g.createImageData(348,460)
for(let i=0;i<348;i++)for(let j=0;j<460;j++){
let pt={x:x+(i-174)*scale,z:z+(j-230)*scale},c=coverAt(pt),k=(j*348+i)*4
let col=c===80||!c?[12,34,51]:c===50?[126,149,147]:c===10?[40,88,74]:[63,108,95]
im.data[k]=col[0];im.data[k+1]=col[1];im.data[k+2]=col[2];im.data[k+3]=255}
g.putImageData(im,0,0)
let line=(list,color,w)=>{g.beginPath();list.forEach(a=>g.lineTo(...project(a.p)));g.strokeStyle=color;g.lineWidth=w;g.stroke()}
if(allMap){line(tours.flatMap(t=>t.route),'#b1d5e77a',2.2);line(tours.slice(0,n).flatMap(t=>t.route),'#d6ff39',3)}
line(route,'#fbfcfb',4)
for(let a of route){g.beginPath();g.arc(...project(a.p),a.d?6:4,0,tau);g.fillStyle=a.d?'#fff':'#ffb048';g.fill()}
$('mapTitle').textContent=allMap?'Full route  ⤢':'Flight leg  ⤡'}
let g=m.getContext('2d');g.drawImage(base,0,0);g.beginPath();g.arc(...project(p),10,0,tau);g.fillStyle='#d6ff39';g.fill();g.strokeStyle='#112a39';g.lineWidth=4;g.stroke()}

const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,t)=>a+(b-a)*t
const sites=[],hubs=[],tours=[]
let tileCount=0
function register(item){
item.index=tileCount;item.streets=streets[tileCount];item.tile=mapping[tileCount++]
item.p=position(item.lat,item.lon);item.p.y=alt(item.p)
let existing=sites.find(s=>s.name===item.name&&s.p.distanceTo(item.p)<180)
if(existing)return existing
sites.push(item);return item}
for(let [i,d] of data.entries()){let [id,lat,lon]=legs[i][0];if(id!==d[7])throw Error(d[0]);hubs.push(register({id,lat,lon,d,name:d[0]}))}
for(let i=0;i<92;i++){
let route=[hubs[i],hubs[(i+1)%92]]
let time=0,distance=0,stages=[]
for(let j=1;j<route.length;j++){
let a=route[j-1],b=route[j],length=b.p.distanceTo(a.p),flight=8+Math.min(16,Math.sqrt(length/1000)*1.4),pass=0
stages.push({a,b,length,flight,pass,begin:time,via:time+flight,end:time+flight+pass})
distance+=length;time+=flight+pass}
tours.push({route,stages,time,distance})}
function bearing(v){return Math.atan2(v.x,-v.z)}
function rotate(a,b,t){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t}
function orbit(item,u){
let a=-.69+tau*u,extra=cam.aspect<.95?(1-cam.aspect)*139:0
let p=item.p.clone().add(V(-(152+extra)*Math.cos(a),130+9*Math.cos(a*2),(139+extra)*-Math.sin(a)))
let dir=item.p.clone().sub(p);dir.y+=17
return {p,yaw:bearing(dir),pitch:Math.asin(dir.normalize().y)}}
function getPose(n,f){
let tour=tours[n]
if(f<=.5)return {...orbit(hubs[n],f*2),label:hubs[n],section:'ground',km:tour.distance}
let t=(f*2-1)*tour.time,stage=tour.stages.find(x=>x.end>=t)||tour.stages.at(-1)
let {a,b,length,flight,pass,begin,via}=stage
let s=clamp((t-begin)/flight),q=s*s*s*(10+s*(6*s-15))
let start=orbit(a,1),end=orbit(b,0)
let p=start.p.clone().lerp(end.p,q),delta=end.p.clone().sub(start.p)
let climb=Math.sin(q*Math.PI)**.72,maxY=Math.min(2350,190+Math.sqrt(length)*6.6)
let elev=alt(p)
p.y+=climb*(maxY+Math.max(0,elev-p.y))
p.y=Math.max(p.y,elev+Math.min(105,32+climb*150)*ease(s*12)*ease((1-s)*12))
let yaw=bearing(delta),out=ease(s/.34),into=ease((s-.66)/.34)
yaw=rotate(start.yaw,yaw,out)+Math.atan2(Math.sin(end.yaw-yaw),Math.cos(end.yaw-yaw))*into
let pitch=mix(mix(start.pitch,-.46-.048*climb,out),end.pitch,into)
return {p,yaw,pitch,bank:.052*Math.sin(tau*s),section:'leg',label:b,km:length*(1-q),from:a}}
const cache=new Map(),leagues=['Premier League','Championship','League One','League Two']
let pos=0,idx=-1,playing=false,speed=1,last=0,raf,speaking=false,previous='',allMap=true,lastMap='',infoKey=''
function announce(txt){
if(!speaking)return
speechSynthesis.cancel();let v=new SpeechSynthesisUtterance(txt);v.lang='en-GB';v.rate=1.08
let voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang==='en-GB');if(voice)v.voice=voice;speechSynthesis.speak(v)}
if(!('speechSynthesis' in window))$('voice').hidden=true
$('voice').onclick=()=>{speaking=!speaking;$('voice').setAttribute('aria-pressed',speaking);if(speaking)announce(previous);else speechSynthesis.cancel()}
function render(){
let n=Math.min(91,Math.floor(pos)),f=pos-n,tour=tours[n],d=data[n],leg=f>.5
if(idx!==n){
idx=n
$('badge').src=d[10]
$('nextName').textContent=tour.route.at(-1).name
}
let pose=getPose(n,f);if(riding)pose=rider(n,f,pose)
let {p,yaw,pitch,bank,section,label,km}=pose,agl=p.y-alt(p)
let isGround=section==='ground',key=section+label.name+n
if(infoKey!==key){
infoKey=key
$('badge').hidden=!isGround
$('club').textContent=isGround?d[0]:label.name
$('division').textContent=isGround?'Club '+String(d[8]).padStart(2,'0')+' / 92   •   '+leagues[d[4]]:riding?'Riding to':'Flying to'
$('nextName').textContent=tour.route.at(-1).name
previous=isGround?d[0]+'. '+d[2]:'Next, '+label.name
if(playing&&(isGround||section==='leg'))announce(previous)
}
$('ground').textContent=isGround?d[2]+'   ·   '+d[1]:km>1200?(km/1000).toFixed(1)+' km to go':Math.round(km)+' m to go'
$('phase').textContent=isGround?Math.round(f*720)+'°':riding?'On track':'In flight'
$('lap').value=Math.min(1,2*f)
$('launch').textContent=leg?'Return to ground':riding?'Ride to next ground  ↗':'Fly to next ground  ↗'
$('alt').textContent=Math.round(agl).toLocaleString('en-GB')+' m AGL   ·   '+String((Math.round(yaw*360/tau)+720)%360).padStart(3,'0')+'°'
for(let [i,b] of [...$('angles').children].entries())b.classList.toggle('selected',!leg&&Math.abs(2*f-(.69+i*Math.PI/2)/tau)<.073)
updateAerial(p,n,f);surroundings(p,n)
cam.position.copy(p);cam.rotation.set(pitch,-yaw,bank||0,'YXZ')
sky.position.copy(p);scene.fog.density=uniforms.haze.value=1/Math.max(2100,Math.min(21800,agl*10+1200))
renderer.render(scene,cam)
if(riding)paintTrack(pose.track)
drawMap(n,p)
$('seek').value=pos;$('seek').style.background='linear-gradient(to right,var(--lime) '+pos/92*100+'%,#ffffff45 0)'}
function state(on){
if(!on&&speaking)speechSynthesis.cancel()
playing=on;last=performance.now()
if(on&&pos>=92)pos=0
$('play').textContent=on?'Ⅱ   Pause':pos>=92?'Replay':riding?'▶   Ride':'▶   Fly'
cancelAnimationFrame(raf);if(on){announce(previous);raf=requestAnimationFrame(tick)}}
function tick(now){
let dt=Math.max(0,Math.min(.15,(now-last)/1000));last=now
pos+=dt*speed*(pos%1<.5?1/36:.5/tours[Math.floor(pos)].time)
if(pos>=92){pos=92;state(false)}
render();if(playing)raf=requestAnimationFrame(tick)}
function jump(i){pos=(i+92)%92;render();state(playing)}
function localView(a){state(false);pos=idx+.5*a;render()}
$('lap').oninput=e=>localView(+e.target.value)
$('launch').onclick=()=>{if(pos-idx>.5)jump(idx);else{pos=idx+.50001;render();state(true)}}
Array.from($('angles').children).forEach((b,i)=>b.onclick=()=>localView((.69+i*Math.PI/2)/tau))
$('view').style.touchAction='none'
let drag=null
$('view').onpointerdown=e=>{drag=[e.clientX,Math.min(1,(pos-idx)*2)];$('view').setPointerCapture(e.pointerId)}
$('view').onpointermove=e=>{if(!drag||Math.abs(e.clientX-drag[0])<3)return
localView(((drag[1]-(e.clientX-drag[0])/innerWidth)%1+1)%1)}
$('view').onlostpointercapture=()=>drag=null

let riding=false,railStage=-1,curves=[]
const railLayer=document.createElement('canvas')
railLayer.style.pointerEvents='none'
$('view').after(railLayer)
function changeRide(on){
riding=on;cam.fov=cam.aspect<.9?84:riding?76:62;cam.updateProjectionMatrix()
$('coaster').classList.toggle('active',on);$('heli').classList.toggle('active',!on)
$('coaster').setAttribute('aria-pressed',on);$('heli').setAttribute('aria-pressed',!on)
railLayer.hidden=!on
$('play').textContent=playing?'Ⅱ   Pause':on?'▶   Ride':'▶   Fly'
$('overview').style.opacity=on?'.84':'1'
document.querySelector('.logo small').innerHTML=(on?'Stadium coaster':'Helicopter tour')+'<br>2026 / 27'
infoKey='';render()}
$('coaster').onclick=()=>changeRide(true);$('heli').onclick=()=>changeRide(false)
function buildCoaster(n){
railStage=n;curves=[]
let tour=tours[n],samples=[]
function sample(a,b,count,fn){
for(let j=0;j<count;j++){let u=j/count
samples.push({time:mix(a,b,u),p:fn(u)})}}
function ring(site,u){
let a=-.69+tau*u
return site.p.clone().add(V(-161*Math.cos(a),92+24*Math.cos(2*a)+9*Math.sin(3*a),-148*Math.sin(a)))}
sample(0,.5,140,u=>ring(hubs[n],u))
let at=t=>.5+.5*t/tour.time
for(let s of tour.stages){
let a=s.a,b=s.b
let start=u=>ring(a,u)
let finish=u=>ring(b,u)
let p=start(1),q=finish(0),length=p.distanceTo(q)
let v=p.clone().sub(start(.99)).normalize(),w=finish(.01).sub(q).normalize()
let ahead=q.clone().sub(p).normalize(),cross=V(-ahead.z,0,ahead.x)
let nodes=[p,p.clone().addScaledVector(v,65)]
for(let k=1;k<8;k++){
let u=k/8,pos=p.clone().lerp(q,u).addScaledVector(cross,Math.sin(tau*u)*Math.min(190,length*.09))
pos.y=alt(pos)+105+Math.sin(u*9.425)*38+Math.sin(u*22)*13
nodes.push(pos)}
nodes.push(q.clone().addScaledVector(w,-65),q)
let c=new T.CatmullRomCurve3(nodes)
sample(at(s.begin),at(s.via),400,u=>c.getPoint(u))
}
samples.push({time:1,p:ring(tour.route.at(-1),0)})
let dist=0
for(let j=0;j<samples.length;j++){
if(j)dist+=samples[j].p.distanceTo(samples[j-1].p)
samples[j].distance=dist}
curves=samples
}
function rider(n,f,pose){
if(railStage!==n)buildCoaster(n)
let j=1
while(j<curves.length-1&&curves[j].time<f)j++
let a=curves[j-1],b=curves[j],s=mix(a.distance,b.distance,(f-a.time)/(b.time-a.time)),end=curves.at(-1).distance
function path(d){
if(d>end||d<0){let site=d<0?hubs[n]:hubs[(n+1)%92],t=-.69+(d<0?d:d-end)/157
return site.p.clone().add(V(-161*Math.cos(t),92+24*Math.cos(2*t)+9*Math.sin(3*t),-148*Math.sin(t)))}
let k=j
while(k>1&&curves[k-1].distance>d)k--
while(k<curves.length-1&&curves[k].distance<d)k++
let x=curves[k-1],y=curves[k];return x.p.clone().lerp(y.p,(d-x.distance)/(y.distance-x.distance||1))}
let origin=path(s),forward=path(s+17).sub(path(s-6)).normalize(),right=V(-forward.z,0,forward.x).normalize()
let bank=Math.max(-.32,Math.min(.32,path(s+18).sub(origin).add(path(s-18).sub(origin)).dot(right)*.053))
let aim=forward.clone(),bias=f<=.5?.56:0
if(f>.5&&pose.section==='leg'){
let t=(f-.5)*2*tours[n].time,st=tours[n].stages.find(st=>st.end>=t)||tours[n].stages.at(-1)
bias=(.56)*(1-ease((t-st.begin)/1.4))+(.56)*(1-ease((st.via-t)/1.4))}
let side=V(Math.sin(pose.yaw),-.64,-Math.cos(pose.yaw))
aim.lerp(side,bias);aim.y-=.115
let p=origin.clone().add(V(0,2.1,0))
return {...pose,p,yaw:bearing(aim),pitch:Math.asin(aim.normalize().y),bank:-bank,track:{s,path}}}
function paintTrack({s,path}){
let g=railLayer.getContext('2d'),r=Math.min(1.5,devicePixelRatio)
if(railLayer.width!==Math.floor(innerWidth*r)||railLayer.height!==Math.floor(innerHeight*r)){railLayer.width=innerWidth*r;railLayer.height=innerHeight*r}
g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,innerWidth,innerHeight)
cam.updateMatrixWorld()
function screen(v){
v.applyMatrix4(cam.matrixWorldInverse);return v}
const fx=cam.projectionMatrix.elements[0]*innerWidth/2,fy=cam.projectionMatrix.elements[5]*innerHeight/2
function stroke(a,b,c,w){
if(!a||!b||(a.z>-.35&&b.z>-.35))return
if(a.z>-.35)a=a.clone().lerp(b,(-.35-a.z)/(b.z-a.z))
if(b.z>-.35)b=b.clone().lerp(a,(-.35-b.z)/(a.z-b.z))
g.beginPath();g.moveTo(innerWidth/2-fx*a.x/a.z,innerHeight/2+fy*a.y/a.z);g.lineTo(innerWidth/2-fx*b.x/b.z,innerHeight/2+fy*b.y/b.z)
g.lineWidth=w;g.strokeStyle=c;g.stroke()}
let nodes=[],step=2.65
for(let k=-1;k<115;k++){
let d=(Math.floor(s/step)+k)*step,o=path(d),v=path(d+3).sub(path(d-3)).normalize(),side=V(-v.z,0,v.x).normalize()
let roll=Math.max(-.32,Math.min(.32,path(d+18).sub(o).add(path(d-18).sub(o)).dot(side)*.053))
side.applyAxisAngle(v,roll)
let pt=(x,y)=>screen(o.clone().addScaledVector(side,x).add(V(0,y,0)))
let px=innerHeight/(2*Math.tan(cam.fov*Math.PI/360)*Math.max(2,cam.position.distanceTo(o)))
nodes.push({a:pt(-1.25,0),b:pt(1.25,0),l:pt(-1.55,-.18),r:pt(1.55,-.18),m:pt(0,-.87),base:Math.floor(d/step+.001)%10===0?pt(0,alt(o)-o.y):null,px,d})}
g.lineCap='round'
for(let i=nodes.length-2;i>=0;i--){
let o=nodes[i],q=nodes[i+1],w=o.px
g.globalAlpha=1-ease((i-64)/48)
if(o.base&&Math.floor(o.d/step+.001)%10===0)stroke(o.base,o.m,'#354653',w*.97)
stroke(o.m,q.m,'#912927',w*.66);stroke(o.l,o.r,'#303b47',w*.19)
stroke(o.a,o.m,'#b74621',w*.22);stroke(o.b,o.m,'#b74621',w*.22)
for(let a of ['a','b']){stroke(o[a],q[a],'#962d1e',w*.34);stroke(o[a],q[a],'#f66623',w*.25);stroke(o[a],q[a],'#ffd074',w*.075)}}
g.globalAlpha=1}

$('play').onclick=()=>state(!playing);$('next').onclick=()=>jump(idx+1);$('prev').onclick=()=>jump(idx-1)
$('speed').onclick=()=>{speed=({1:1.5,1.5:2,2:4,4:.5,.5:1})[speed];$('speed').textContent=speed+'×'}
$('seek').oninput=e=>{pos=+e.target.value;render();if(pos===92)state(false)}
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
leagues.forEach((l,i)=>$('filter').add(new Option(l,i)))
function directory(){
$('list').replaceChildren()
data.forEach((d,i)=>{if(($('filter').value===''||+$('filter').value===d[4])&&d.slice(0,3).join(' ').toLowerCase().includes($('search').value.toLowerCase().trim())){
let b=document.createElement('button');b.innerHTML=(d[8]?'<img alt="" src="'+d[10]+'">':'◆')+'<div>'+d[0]+'<span>'+d[2]+' · '+leagues[d[4]]+'</span></div>';b.onclick=()=>{$('menu').close();jump(i);announce(previous)};$('list').append(b)}})
if(!$('list').children.length)$('list').textContent='No matching stops.'}
$('search').oninput=$('filter').onchange=directory
$('browse').onclick=()=>{state(false);$('search').value=$('filter').value='';directory();$('menu').showModal();$('search').focus()}
$('closeMenu').onclick=()=>$('menu').close()
onkeydown=e=>{if($('menu').open)return;if(['Space','ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();if(e.code==='Space')state(!playing);else jump(idx+(e.code==='ArrowRight'?1:-1))}}
onresize=()=>{renderer.setPixelRatio(Math.min(Math.max(1.25,devicePixelRatio),1.6,Math.sqrt(2600000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.9?84:62;cam.updateProjectionMatrix();render()}
await Promise.all([warm(0),warm(1),warm(2)]);pos=0;onresize();state(false);$("boot").remove()

$('basicMode').textContent=renderer.basic?'Try standard graphics':'Use compatibility graphics'
$('basicMode').onclick=()=>{location.hash=renderer.basic?'standard':'basic';location.reload()}
window.checkFlight={getPose,tours,jump,render,move(x){pos=x;render()}}
})().catch(e=>{console.error(e.stack);if(document.getElementById('boot'))document.getElementById('boot').textContent='Unable to load flight: '+e.message})