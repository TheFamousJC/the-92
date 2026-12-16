(async()=>{async function photo(s){const im=new Image();im.src=s;await im.decode();return im}
const baked=["media/town134.webp","media/town92.webp","media/town46.webp","media/town78.webp","media/town86.webp","media/town114.webp","media/town115.webp","media/town124.webp","media/town104.webp","media/town0.webp","media/town60.webp","media/town105.webp","media/town91.webp","media/town65.webp","media/town61.webp","media/town47.webp","media/town32.webp","media/town30.webp","media/town43.webp","media/town89.webp","media/town81.webp","media/town20.webp","media/town19.webp","media/town84.webp","media/town45.webp","media/town63.webp","media/town9.webp","media/town22.webp","media/town93.webp","media/town4.webp","media/town88.webp","media/town18.webp","media/town69.webp","media/town125.webp","media/town6.webp","media/town62.webp","media/town116.webp","media/town82.webp","media/town54.webp","media/town85.webp","media/town64.webp","media/town41.webp","media/town126.webp","media/town94.webp","media/town95.webp","media/town106.webp","media/town117.webp","media/town118.webp","media/town127.webp","media/town128.webp","media/town27.webp","media/town77.webp","media/town96.webp","media/town33.webp","media/town129.webp","media/town87.webp","media/town83.webp","media/town107.webp","media/town39.webp","media/town119.webp","media/town97.webp","media/town98.webp","media/town44.webp","media/town38.webp","media/town108.webp","media/town7.webp","media/town130.webp","media/town99.webp","media/town42.webp","media/town73.webp","media/town2.webp","media/town40.webp","media/town28.webp","media/town109.webp","media/town12.webp","media/town50.webp","media/town52.webp","media/town70.webp","media/town36.webp","media/town5.webp","media/town75.webp","media/town120.webp","media/town100.webp","media/town34.webp","media/town21.webp","media/town74.webp","media/town8.webp","media/town72.webp","media/town71.webp","media/town49.webp","media/town16.webp","media/town110.webp","media/town10.webp","media/town121.webp","media/town76.webp","media/town80.webp","media/town55.webp","media/town31.webp","media/town122.webp","media/town111.webp","media/town90.webp","media/town112.webp","media/town101.webp","media/town15.webp","media/town48.webp","media/town123.webp","media/town68.webp","media/town51.webp","media/town67.webp","media/town66.webp","media/town24.webp","media/town79.webp","media/town113.webp","media/town11.webp","media/town131.webp","media/town102.webp","media/town103.webp","media/town53.webp","media/town56.webp","media/town132.webp","media/town35.webp","media/town23.webp","media/town17.webp","media/town133.webp","media/town1.webp","media/town26.webp","media/town58.webp","media/town13.webp","media/town59.webp","media/town3.webp","media/town29.webp","media/town57.webp","media/town25.webp","media/town14.webp","media/town37.webp"];
const local=await photo('media/grounds.webp'),atlas=await photo('media/atlas.webp'),mapping=[[0,0,160.79999999999927,160.00000000000364,12000],[320,0,259.2000000000007,160.39999999997508,12000],[640,0,160.80000000000018,160.4000000000092,6000],[960,0,160.40000000000055,160.80000000000837,6000],[1280,0,160,9.000000000003183,6000],[1600,0,160,12.00000000001728,6000],[1920,0,160.19999999999982,160.2000000000146,6000],[2240,0,164.80000000000018,160.39999999998145,6000],[2560,0,160.19999999999982,160.39999999998054,6000],[2880,0,221.20000000000005,160.19999999999163,6000],[0,320,160.60000000000036,160.79999999998836,6000],[320,320,160.39999999999964,160.80000000001098,6000],[640,320,160.80000000000018,160.80000000000075,6000],[960,320,160,53.20000000000573,6000],[1280,320,160.19999999999982,160.39999999999327,6000],[1600,320,103.19999999999996,160.80000000002065,6000],[1920,320,160,160.99999999997908,6000],[2240,320,160.40000000000055,160.60000000000537,6000],[2560,320,160.20000000000164,160.00000000000716,6000],[2880,320,160.9999999999991,10.80000000002019,6000],[0,640,160.20000000000073,160.00000000001364,6000],[320,640,67.20000000000059,160.20000000001983,6000],[640,640,160.39999999999964,91.20000000000346,6000],[960,640,160.40000000000106,98.79999999998472,6000],[1280,640,160.59999999999968,160.39999999999418,6000],[1600,640,160.9999999999991,160.59999999997945,6000],[1920,640,160.9999999999991,160.39999999998054,6000],[2240,640,164.0000000000009,160.00000000001728,6000],[2560,640,160.20000000000073,160.200000000013,6000],[2880,640,28.599999999999,160.19999999998618,6000],[0,960,160.39999999999964,160.40000000001874,6000],[320,960,160.60000000000082,160.800000000012,6000],[640,960,160.40000000000146,147.80000000001883,6000],[960,960,160.40000000000055,160.59999999998206,6000],[1280,960,160.80000000000064,146.39999999999986,6000],[1600,960,160.79999999999927,160.59999999999673,6000],[1920,960,160.59999999999945,160.200000000008,6000],[2240,960,160,90.00000000000341,6000],[2560,960,160.19999999999982,160.4000000000094,6000],[2880,960,160.60000000000036,160.19999999998117,6000],[0,1280,160.5999999999999,160.599999999984,6000],[320,1280,160.60000000000036,189.79999999998654,6000],[640,1280,160.79999999999973,160.20000000000505,6000],[960,1280,160.00000000000068,150.79999999999063,6000],[1280,1280,160.60000000000014,26.20000000000482,6000],[1600,1280,160.1999999999989,160.79999999999382,6000],[1920,1280,160,160.99999999998226,6000],[2240,1280,312.80000000000064,160.39999999999918,6000],[2560,1280,160,160.1999999999839,6000],[2880,1280,107.80000000000109,160.80000000000473,6000],[0,1600,160.20000000000073,30.00000000001819,6000],[320,1600,160.9999999999991,165.1999999999798,6000],[640,1600,155.60000000000036,149.40000000001692,6000],[960,1600,201.60000000000036,160.7999999999829,6000],[1280,1600,160.20000000000027,160.00000000000819,6000],[1600,1600,160.60000000000127,160.799999999992,6000],[1920,1600,160.39999999999873,70.19999999998561,6000],[2240,1600,98.19999999999982,160.20000000000528,6000],[2560,1600,56.400000000000446,160.60000000001946,6000],[2880,1600,160.60000000000014,192.80000000000064,6000],[0,1920,160.79999999999973,192.80000000000064,6000],[320,1920,160.7999999999995,73.79999999998017,6000],[640,1920,274.39999999999964,160.40000000002055,6000],[960,1920,160.40000000000055,44.60000000000355,6000],[1280,1920,160.79999999999973,160.00000000000512,6000],[1600,1920,123,160.80000000000518,6000],[1920,1920,244.40000000000055,160.59999999999764,6000],[2240,1920,103.19999999999936,160.199999999998,6000],[2560,1920,160,160.00000000000227,6000],[2880,1920,160.00000000000045,160.40000000000782,6000],[0,2240,160,59.800000000014734,6000],[320,2240,58,160.99999999998465,6000],[640,2240,83.19999999999982,160.59999999999093,6000],[960,2240,26.799999999999272,160.199999999998,6000],[1280,2240,160.59999999999997,160.19999999998618,6000],[1600,2240,160.99999999999977,160.400000000006,6000],[1920,2240,295.199999999998,160.39999999999145,6000],[2240,2240,160.00000000000045,160.80000000000723,6000],[2560,2240,266.1999999999997,160.8000000000061,6000],[2880,2240,160.4000000000001,160.20000000000437,6000],[0,2560,160.59999999999945,160.60000000000946,6000],[320,2560,160.19999999999982,160.19999999998595,6000],[640,2560,160.59999999999945,160.80000000000837,6000],[960,2560,160.60000000000036,160.19999999998072,6000],[1280,2560,122.4,160.99999999999636,6000],[1600,2560,160.39999999999964,160.20000000000618,6000],[1920,2560,160.80000000000018,160.00000000000136,6000],[2240,2560,160.80000000000018,77.99999999999136,6000],[2560,2560,160.39999999999964,37.8000000000211,6000],[2880,2560,160.80000000000018,303.19999999999936,6000],[0,2880,160.80000000000018,192.80000000000064,6000],[320,2880,153.79999999999927,160.39999999998508,6000],[0,3200,160.3199999999979,169.95999999996275,12000],[320,3200,160.27999999999702,160.36000000002628,12000],[640,3200,158.34000000000083,79.68000000001302,6000],[960,3200,160.65999999999983,79.68000000001302,6000],[1280,3200,160.31999999999994,160.32000000000517,6000],[1600,3200,160.6800000000012,160.98000000001696,6000],[1920,3200,206.63999999999942,160.98000000001184,6000],[2240,3200,199.6399999999976,160.97999999997955,6000],[2560,3200,120.00000000000011,160.99999999999318,6000],[2880,3200,48.98000000000047,177.64000000000442,6000],[0,3520,66.59999999999945,160.79999999999472,6000],[320,3520,160.599999999999,192.39999999999986,6000],[640,3520,160.20000000000027,160.19999999998527,6000],[960,3520,160.5999999999981,109.20000000000391,6000],[1280,3520,160.60000000000036,160.0000000000109,6000],[1600,3520,160.60000000000196,160.2000000000105,6000],[1920,3520,160.99999999999818,280.40000000000964,6000],[2240,3520,160.4000000000001,160.2000000000088,6000],[2560,3520,160.40000000000236,160.40000000000703,6000],[2880,3520,160.0000000000009,21.199999999994134,6000],[0,3840,189.59999999999945,160.60000000001128,6000],[320,3840,90.79999999999973,160.00000000000819,6000],[640,3840,160.20000000000007,160.39999999999782,6000],[960,3840,160.99999999999977,160.40000000001055,6000],[1280,3840,160.60000000000127,160.40000000001146,6000],[1600,3840,160.80000000000018,160.60000000001946,6000],[1920,3840,17.200000000001637,160.40000000002033,6000],[2240,3840,160.40000000000236,160.3999999999869,6000],[2560,3840,160.20000000000118,160.99999999997908,6000],[2880,3840,160.59999999999945,181.400000000006,6000],[0,4160,160.39999999999873,160.19999999998072,6000],[320,4160,160.0000000000009,160.5999999999981,6000],[640,4160,160.39999999999873,31.20000000001255,6000],[960,4160,160.40000000000236,160.3999999999869,6000],[1280,4160,160.79999999999927,160.00000000001398,6000],[1600,4160,260.39999999999964,160.4000000000043,6000],[1920,4160,297.9999999999991,41.19999999999118,6000],[2240,4160,160.3999999999994,39.40000000001646,6000],[2560,4160,160.20000000000073,66.99999999999727,6000],[2880,4160,160.98000000000013,160.65999999999804,6000],[0,4480,160.59999999999764,160.39999999998793,6000],[320,4480,160.9999999999991,160.40000000001487,6000],[640,4480,160.76000000000022,160.76000000004024,12000]];async function unpack(s){if(s.startsWith("media/")){let r=await fetch(s);if(!r.ok)throw Error(s);return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}let a=atob(s),buf=new Uint8Array(a.length);for(let i=0;i<a.length;i++)buf[i]=a.charCodeAt(i);return await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
const streets=JSON.parse(new TextDecoder().decode(await unpack('media/houses.bin')))
const cover=new Uint8Array(await unpack('media/cover.bin')),height=new Uint16Array(await unpack('media/height.bin')),legs=[[[134,51.55602,-0.27952]],[[92,57.15917,-2.08889]],[[68,53.7655,-2.371]],[[2,50.7352,-1.8383]],[[44,51.4315,-0.1867]],[[114,55.8596,-3.9598]],[[115,56.1166,-3.778]],[[124,54.9948,-3.2606]],[[104,56.5523,-2.5913]],[[0,51.555,-0.1086]],[[1,52.5092,-1.8847]],[[105,55.4698,-4.6199]],[[69,51.6026,-0.2917]],[[45,53.5522,-1.4675]],[[20,52.4757,-1.8682]],[[21,53.7286,-2.4892]],[[46,53.8047,-3.0481]],[[22,53.5806,-2.5356]],[[47,53.8042,-1.759]],[[3,51.4908,-0.2887]],[[4,50.8618,-0.0833]],[[23,51.44,-2.6203]],[[70,51.4862,-2.583]],[[48,51.39,0.0204]],[[24,53.7892,-2.2303]],[[49,52.8219,-1.6276]],[[50,52.2128,0.1542]],[[25,51.4728,-3.2031]],[[93,55.84972,-4.20556]],[[26,51.4865,0.0365]],[[5,51.4817,-0.1911]],[[71,51.906,-2.0603]],[[72,53.2536,-1.426]],[[125,55.7826,-4.0581]],[[73,51.9233,0.8972]],[[6,52.4481,-1.4956]],[[116,57.1136,-2.0944]],[[74,51.0997,-0.1954]],[[75,53.0875,-2.4358]],[[7,51.3983,-0.0856]],[[27,52.915,-1.4472]],[[51,53.5097,-1.1139]],[[126,55.9385,-4.5617]],[[94,56.47472,-2.97361]],[[95,56.47472,-2.96889]],[[106,56.0755,-3.4419]],[[117,56.1889,-3.0082]],[[118,55.7606,-4.1438]],[[127,55.9561,-3.1566]],[[128,57.6518,-3.321]],[[8,53.425,-3.002]],[[76,50.7307,-3.521]],[[96,56.00528,-3.75278]],[[77,53.9164,-3.0246]],[[129,56.6521,-2.8841]],[[9,51.475,-0.2217]],[[78,51.3843,0.5601]],[[107,55.9413,-4.7269]],[[79,53.5703,-0.0469]],[[119,55.7826,-4.0581]],[[97,55.93917,-3.23222]],[[98,55.96167,-3.16556]],[[52,53.6543,-1.7684]],[[10,53.7461,-0.3678]],[[108,57.4946,-4.2175]],[[11,52.0551,1.1448]],[[130,56.1355,-3.3783]],[[99,55.60417,-4.50806]],[[12,53.7778,-1.5722]],[[53,52.6203,-1.1422]],[[54,51.5601,-0.0127]],[[28,53.2184,-0.5409]],[[13,53.4308,-2.9608]],[[109,55.8863,-3.5221]],[[55,51.8842,-0.4317]],[[14,53.483,-2.2003]],[[15,53.4631,-2.2914]],[[56,53.1367,-1.2]],[[29,54.5783,-1.2169]],[[30,51.486,-0.051]],[[57,52.0096,-0.7335]],[[120,56.7165,-2.4593]],[[100,55.78,-3.98]],[[16,54.9756,-1.6217]],[[80,51.5883,-2.9888]],[[81,52.2353,-0.9334]],[[31,52.6221,1.3087]],[[17,52.9399,-1.1328]],[[58,52.9425,-1.137]],[[82,53.5552,-2.1287]],[[59,51.7165,-1.208]],[[110,55.8816,-4.2696]],[[60,52.5647,-0.2404]],[[121,57.5111,-1.7954]],[[61,50.3881,-4.1508]],[[32,50.7964,-1.0639]],[[83,53.0497,-2.1929]],[[33,53.7722,-2.6889]],[[122,55.0703,-3.6251]],[[111,55.8258,-4.252]],[[34,51.5092,-0.2322]],[[112,56.0999,-3.1684]],[[101,55.85306,-4.30917]],[[62,51.4222,-0.9828]],[[84,53.6208,-2.1795]],[[123,57.5959,-4.4185]],[[85,53.427,-1.363]],[[86,53.5138,-2.277]],[[35,53.3703,-1.4708]],[[63,53.4114,-1.5006]],[[87,52.6886,-2.7494]],[[36,50.9058,-1.3911]],[[113,56.028,-3.8142]],[[64,51.9017,-0.1936]],[[131,56.11889,-3.91167]],[[102,56.4097,-3.4769]],[[103,55.8506,-4.4439]],[[65,53.3997,-2.1664]],[[37,52.9883,-2.1756]],[[132,54.9031,-5.0124]],[[18,54.9144,-1.3882]],[[38,51.6422,-3.9351]],[[88,51.5644,-1.7711]],[[133,55.9721,-3.2225]],[[19,51.6043,-0.0664]],[[89,53.3736,-3.0325]],[[90,52.5654,-1.9906]],[[39,51.6498,-0.4015]],[[40,52.5092,-1.9639]],[[41,51.5387,-0.0166]],[[66,53.5478,-2.6539]],[[42,52.5903,-2.1303]],[[43,53.0519,-3.003]],[[67,51.6306,-0.8003]],[[91,53.985,-1.052]]],data=[["Wembley Stadium","London","Wembley Stadium",90000,8,0,0,134,1,"#c92037","media/wembley.svg"],["Aberdeen","Aberdeen","Pittodrie Stadium",0,4,0,0,92,2,"#d62235","media/scot0.webp"],["Accrington Stanley","Accrington","Crown Ground",5450,3,-237,376,68,3,"#C8142F","media/badge-68.png"],["AFC Bournemouth","Bournemouth","Dean Court",12357,0,-184,73,2,4,"#f42727","media/badge-0.png"],["AFC Wimbledon","London (Wimbledon)","Plough Lane",9215,2,-19,143,44,5,"#0000d4","media/badge-44.png"],["Airdrieonians","Airdrie","Excelsior Stadium",0,6,0,0,114,6,"#c82832","media/scot22.webp"],["Alloa Athletic","Alloa","Recreation Park",0,6,0,0,115,7,"#edac23","media/scot23.webp"],["Annan Athletic","Annan","Galabank",0,7,0,0,124,8,"#efba20","media/scot32.webp"],["Arbroath","Arbroath","Gayfield Park",0,5,0,0,104,9,"#852c43","media/scot12.webp"],["Arsenal","London (Holloway)","Emirates Stadium",60704,0,-11,156,0,10,"#e20520","media/badge-1.png"],["Aston Villa","Birmingham","Villa Park",36887,0,-188,251,1,11,"#660e36","media/badge-2.png"],["Ayr United","Ayr","Somerset Park",0,5,0,0,105,12,"#27292e","media/scot13.webp"],["Barnet","London (Canons Park)","The Hive Stadium",6500,3,-29,160,69,13,"#fe7a00","media/badge-69.png"],["Barnsley","Barnsley","Oakwell",23287,2,-147,355,45,14,"#f42727","media/badge-45.png"],["Birmingham City","Birmingham (Bordesley)","St Andrew's",29409,1,-187,247,20,15,"#0000fa","media/badge-20.png"],["Blackburn Rovers","Blackburn","Ewood Park",31367,1,-249,373,21,16,"#0000fa","media/badge-21.png"],["Blackpool","Blackpool","Bloomfield Road",16500,2,-305,380,46,17,"#F5A12D","media/badge-46.png"],["Bolton Wanderers","Horwich","Toughsheet Community Stadium",28723,1,-254,358,22,18,"#ffffff","media/badge-22.png"],["Bradford City","Bradford","Valley Parade",24840,2,-176,380,47,19,"#890000","media/badge-47.png"],["Brentford","London (Brentford)","Gtech Community Stadium",17250,0,-29,149,3,20,"#f42727","media/badge-3.png"],["Brighton & Hove Albion","Falmer","Amex Stadium",32176,0,-8,86,4,21,"#0606fa","media/badge-4.png"],["Bristol City","Bristol","Ashton Gate",26462,1,-262,144,23,22,"#f42727","media/badge-23.png"],["Bristol Rovers","Bristol (Horfield)","Memorial Stadium",12500,3,-258,149,70,23,"#000099","media/badge-70.png"],["Bromley","London (Bromley)","Hayes Lane",6100,2,2,139,48,24,"#ffffff","media/badge-48.png"],["Burnley","Burnley","Turf Moor",21990,1,-223,379,24,25,"#6C1D45","media/badge-24.png"],["Burton Albion","Burton upon Trent","Pirelli Stadium",6912,2,-163,282,49,26,"#ffff00","media/badge-49.png"],["Cambridge United","Cambridge","Abbey Stadium",7937,2,15,221,50,27,"#FECD32","media/badge-50.png"],["Cardiff City","Cardiff","Cardiff City Stadium",33280,1,-320,147,25,28,"#0000fa","media/badge-25.png"],["Celtic","Glasgow","Celtic Park",0,4,0,0,93,29,"#138552","media/scot1.webp"],["Charlton Athletic","London (Charlton)","The Valley",27111,1,4,149,26,30,"#C8142F","media/badge-26.png"],["Chelsea","London (Fulham)","Stamford Bridge",40044,0,-19,148,5,31,"#144992","media/badge-5.png"],["Cheltenham Town","Cheltenham","Whaddon Road",7066,3,-206,190,71,32,"#C8142F","media/badge-71.png"],["Chesterfield","Chesterfield","SMH Group Stadium",10292,3,-143,325,72,33,"#000099","media/badge-72.png"],["Clyde","Hamilton","New Douglas Park",0,7,0,0,125,34,"#cb2236","media/scot33.webp"],["Colchester United","Colchester","Colchester Community Stadium",10105,3,90,192,73,35,"#0e00f7","media/badge-73.png"],["Coventry City","Coventry","Coventry Building Society Arena",32609,0,-150,245,6,36,"#87cced","media/badge-6.png"],["Cove Rangers","Aberdeen","Balmoral Stadium",0,6,0,0,116,37,"#155ea3","media/scot24.webp"],["Crawley Town","Crawley","Broadfield Stadium",6134,3,-19,110,74,38,"#C8142F","media/badge-74.png"],["Crewe Alexandra","Crewe","Gresty Road",10153,3,-243,309,75,39,"#C8142F","media/badge-75.png"],["Crystal Palace","London (Selhurst)","Selhurst Park",25194,0,-9,140,7,40,"#0202fb","media/badge-7.png"],["Derby County","Derby","Pride Park Stadium",33597,1,-145,291,27,41,"#ffffff","media/badge-27.png"],["Doncaster Rovers","Doncaster","Eco-Power Stadium",15231,2,-111,351,51,42,"#C8142F","media/badge-51.png"],["Dumbarton","Dumbarton","Dumbarton Football Stadium",0,7,0,0,126,43,"#e8b125","media/scot34.webp"],["Dundee","Dundee","Dens Park",0,4,0,0,94,44,"#212d58","media/scot2.webp"],["Dundee United","Dundee","Tannadice Park",0,4,0,0,95,45,"#ed7417","media/scot3.webp"],["Dunfermline Athletic","Dunfermline","East End Park",0,5,0,0,106,46,"#202329","media/scot14.webp"],["East Fife","Methil","Bayview Stadium",0,6,0,0,117,47,"#e8ac25","media/scot25.webp"],["East Kilbride","East Kilbride","K-Park",0,6,0,0,118,48,"#204dad","media/scot26.webp"],["Edinburgh City","Edinburgh","Meadowbank Stadium",0,7,0,0,127,49,"#343740","media/scot35.webp"],["Elgin City","Elgin","Borough Briggs",0,7,0,0,128,50,"#28292c","media/scot36.webp"],["Everton","Liverpool (Vauxhall)","Hill Dickinson Stadium",52769,0,-300,343,8,51,"#0606fa","media/badge-8.png"],["Exeter City","Exeter","St James Park",8219,3,-352,73,76,52,"#C8142F","media/badge-76.png"],["Falkirk","Falkirk","Falkirk Stadium",0,4,0,0,96,53,"#182d5a","media/scot4.webp"],["Fleetwood Town","Fleetwood","Highbury Stadium",5327,3,-302,392,77,54,"#C8142F","media/badge-77.png"],["Forfar Athletic","Forfar","Station Park",0,7,0,0,129,55,"#4489b7","media/scot37.webp"],["Fulham","London (Fulham)","Craven Cottage",28107,0,-22,147,9,56,"#ffffff","media/badge-9.png"],["Gillingham","Gillingham","Priestfield Stadium",11582,3,56,138,78,57,"#000099","media/badge-78.png"],["Greenock Morton","Greenock","Cappielow Park",0,5,0,0,107,58,"#15549c","media/scot15.webp"],["Grimsby Town","Cleethorpes","Blundell Park",9546,3,-5,357,79,59,"#1a1a1a","media/badge-79.png"],["Hamilton Academical","Hamilton","New Douglas Park",0,6,0,0,119,60,"#cb2236","media/scot27.webp"],["Heart of Midlothian","Edinburgh","Tynecastle Park",0,4,0,0,97,61,"#772439","media/scot5.webp"],["Hibernian","Edinburgh","Easter Road",0,4,0,0,98,62,"#107749","media/scot6.webp"],["Huddersfield Town","Huddersfield","Kirklees Stadium",24121,2,-177,365,52,63,"#0074d0","media/badge-52.png"],["Hull City","Kingston upon Hull","MKM Stadium",24983,0,-37,375,10,64,"#f28800","media/badge-10.png"],["Inverness Caledonian Thistle","Inverness","Caledonian Stadium",0,5,0,0,108,65,"#234f9f","media/scot16.webp"],["Ipswich Town","Ipswich","Portman Road",30056,0,115,205,11,66,"#0000fa","media/badge-11.png"],["Kelty Hearts","Kelty","New Central Park",0,7,0,0,130,67,"#83253c","media/scot38.webp"],["Kilmarnock","Kilmarnock","Rugby Park",0,4,0,0,99,68,"#164896","media/scot7.webp"],["Leeds United","Leeds","Elland Road",37633,0,-157,378,12,69,"#ffffff","media/badge-12.png"],["Leicester City","Leicester","King Power Stadium",32259,2,-114,262,53,70,"#0202fb","media/badge-53.png"],["Leyton Orient","London (Leyton)","Brisbane Road",9271,2,-1,156,54,71,"#C8142F","media/badge-54.png"],["Lincoln City","Lincoln","Sincil Bank",11400,1,-54,322,28,72,"#C8142F","media/badge-28.png"],["Liverpool","Liverpool (Anfield)","Anfield",61276,0,-296,343,13,73,"#d11317","media/badge-13.png"],["Livingston","Livingston","Almondvale Stadium",0,5,0,0,109,74,"#eeb528","media/scot17.webp"],["Luton Town","Luton","Kenilworth Road",12056,2,-43,188,55,75,"#ff4f00","media/badge-55.png"],["Manchester City","Manchester (Bradford)","Etihad Stadium",61038,0,-220,348,14,76,"#99c5ea","media/badge-14.png"],["Manchester United","Manchester (Trafford)","Old Trafford",74158,0,-229,346,15,77,"#da020e","media/badge-15.png"],["Mansfield Town","Mansfield","Field Mill",10022,2,-120,314,56,78,"#FECD32","media/badge-56.png"],["Middlesbrough","Middlesbrough","Riverside Stadium",34742,1,-122,458,29,79,"#f42727","media/badge-29.png"],["Millwall","London (Bermondsey)","The Den",20146,1,-5,149,30,80,"#091453","media/badge-30.png"],["Milton Keynes Dons","Milton Keynes","Stadium MK",30500,2,-73,201,57,81,"#ffffff","media/badge-57.png"],["Montrose","Montrose","Links Park",0,6,0,0,120,82,"#1a5a93","media/scot28.webp"],["Motherwell","Motherwell","Fir Park",0,4,0,0,100,83,"#edab21","media/scot8.webp"],["Newcastle United","Newcastle upon Tyne","St James' Park",52729,0,-162,498,16,84,"#000000","media/badge-16.png"],["Newport County","Newport","Rodney Parade",7850,3,-299,159,80,85,"#FECD32","media/badge-80.gif"],["Northampton Town","Northampton (Sixfields)","Sixfields Stadium",8203,3,-93,224,81,86,"#8E003B","media/badge-81.png"],["Norwich City","Norwich","Carrow Road",27359,1,131,262,31,87,"#ffff00","media/badge-31.png"],["Nottingham Forest","West Bridgford","City Ground",31212,0,-113,294,17,88,"#c8102e","media/badge-17.png"],["Notts County","Nottingham","Meadow Lane",19841,2,-114,294,58,89,"#1a1a1a","media/badge-58.png"],["Oldham Athletic","Oldham","Boundary Park",13186,3,-213,355,82,90,"#0e00f7","media/badge-82.png"],["Oxford United","Oxford","Kassam Stadium",12500,2,-121,172,59,91,"#ffff00","media/badge-59.png"],["Partick Thistle","Glasgow","Firhill Stadium",0,5,0,0,110,92,"#df3031","media/scot18.webp"],["Peterborough United","Peterborough","London Road Stadium",13512,2,-24,256,60,93,"#0000fa","media/badge-60.png"],["Peterhead","Peterhead","Balmoor Stadium",0,6,0,0,121,94,"#255ead","media/scot29.webp"],["Plymouth Argyle","Plymouth","Home Park",17900,2,-414,39,61,95,"#003e00","media/badge-61.png"],["Portsmouth","Portsmouth","Fratton Park",20867,1,-106,80,32,96,"#0000fa","media/badge-32.png"],["Port Vale","Stoke-on-Trent (Burslem)","Vale Park",16800,3,-219,305,83,97,"#ffffff","media/badge-83.png"],["Preston North End","Preston","Deepdale",23408,1,-269,377,33,98,"#ffffff","media/badge-33.png"],["Queen of the South","Dumfries","Palmerston Park",0,6,0,0,122,99,"#2457ab","media/scot30.webp"],["Queen's Park","Glasgow","Hampden Park",0,5,0,0,111,100,"#214ba1","media/scot19.webp"],["Queens Park Rangers","London (Shepherd's Bush)","Loftus Road",18439,1,-23,151,34,101,"#0000d4","media/badge-34.png"],["Raith Rovers","Kirkcaldy","Stark's Park",0,5,0,0,112,102,"#184e9e","media/scot20.webp"],["Rangers","Glasgow","Ibrox Stadium",0,4,0,0,101,103,"#184eb1","media/scot9.webp"],["Reading","Reading","Madejski Stadium",24161,2,-98,142,62,104,"#0000fa","media/badge-62.png"],["Rochdale","Rochdale","Spotland Stadium",10249,3,-218,362,84,105,"#101087","media/badge-84.png"],["Ross County","Dingwall","Victoria Park",0,6,0,0,123,106,"#213362","media/scot31.webp"],["Rotherham United","Rotherham","New York Stadium",12021,3,-136,343,85,107,"#f42727","media/badge-85.png"],["Salford City","Salford","Moor Lane",5108,3,-228,351,86,108,"#FF6600","media/badge-86.png"],["Sheffield United","Sheffield (Highfield)","Bramall Lane",32050,1,-147,337,35,109,"#f42727","media/badge-35.png"],["Sheffield Wednesday","Sheffield (Hillsborough)","Hillsborough Stadium",39732,2,-150,341,63,110,"#0000ff","media/badge-63.png"],["Shrewsbury Town","Shrewsbury","New Meadow",9875,3,-275,269,87,111,"#0000fa","media/badge-87.png"],["Southampton","Southampton","St Mary's Stadium",32384,1,-139,91,36,112,"#ED1A3B","media/badge-36.png"],["Stenhousemuir","Stenhousemuir","Ochilview Park",0,5,0,0,113,113,"#842c40","media/scot21.webp"],["Stevenage","Stevenage","Broadhall Way",7318,2,-19,189,64,114,"#ffffff","media/badge-64.png"],["Stirling Albion","Stirling","Forthbank Stadium",0,7,0,0,131,115,"#b72536","media/scot39.webp"],["St. Johnstone","Perth","McDiarmid Park",0,4,0,0,102,116,"#1e55a0","media/scot10.webp"],["St. Mirren","Paisley","St Mirren Park",0,4,0,0,103,117,"#28292d","media/scot11.webp"],["Stockport County","Stockport (Edgeley)","Edgeley Park",10852,2,-217,340,65,118,"#0000FF","media/badge-65.png"],["Stoke City","Stoke-on-Trent","bet365 Stadium",30089,1,-218,299,37,119,"#f42727","media/badge-37.png"],["Stranraer","Stranraer","Stair Park",0,7,0,0,132,120,"#1c5baa","media/scot40.webp"],["Sunderland","Sunderland","Stadium of Light",48095,0,-139,491,18,121,"#EB172B","media/badge-18.png"],["Swansea City","Swansea","Swansea.com Stadium",21088,1,-394,164,38,122,"#ffffff","media/badge-38.png"],["Swindon Town","Swindon","County Ground",14753,3,-177,156,88,123,"#C8142F","media/badge-88.png"],["The Spartans","Edinburgh","Ainslie Park",0,7,0,0,133,124,"#b91e37","media/scot41.webp"],["Tottenham Hotspur","London (Tottenham)","Tottenham Hotspur Stadium",62850,0,-7,160,19,125,"#ffffff","media/badge-19.png"],["Tranmere Rovers","Birkenhead (Prenton)","Prenton Park",16587,3,-303,337,89,126,"#ffffff","media/badge-89.png"],["Walsall","Walsall (Bescot)","Bescot Stadium",11300,3,-199,256,90,127,"#C8142F","media/badge-90.png"],["Watford","Watford","Vicarage Road",22200,1,-40,165,39,128,"#ffff00","media/badge-39.png"],["West Bromwich Albion","West Bromwich","The Hawthorns",26850,1,-196,251,40,129,"#091453","media/badge-40.png"],["West Ham United","London (Stratford)","London Stadium",62500,1,-2,154,41,130,"#7c2c3b","media/badge-41.png"],["Wigan Athletic","Wigan","Brick Community Stadium",25138,2,-265,355,66,131,"#0000fa","media/badge-66.png"],["Wolverhampton Wanderers","Wolverhampton","Molineux Stadium",31750,1,-213,259,42,132,"#fdb913","media/badge-42.png"],["Wrexham","Wrexham","Racecourse Ground",10771,1,-300,305,43,133,"#C8142F","media/badge-43.png"],["Wycombe Wanderers","High Wycombe","Adams Park",10446,2,-80,163,67,134,"#4cb8e5","media/badge-67.png"],["York City","York","York Community Stadium",8500,3,-105,399,91,135,"#C8142F","media/badge-91.png"]];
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
let rx=x*750/dx+3000,rz=z*750/dz+4950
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
b42935 2d65a4 mix 14 10 10 10 YORK
d62235 ffffff tiers 19 28 17 13 AFC
138552 ffffff corner 35 32 19 32 CELTIC
212d58 ffffff gable 16 17 11 17 DFC
ed7417 171717 corner 16 16 18 14 UNITED
182d5a ffffff arch 20 14 0 14 FALKIRK
772439 ffffff truss 23 21 23 21 HEARTS
107749 ffffff tiers 22 22 21 22 HIBS
164896 ffffff post 17 21 16 21 KILLIE
edab21 792138 post 15 22 12 15 MFC
184eb1 ffffff truss 27 28 34 28 RANGERS
1e55a0 ffffff mix 16 14 14 14 SAINTS
28292d ffffff tiers 15 12 12 12 SMFC
852c43 ffffff terrace 10 5 6 5 AFC
27292e ffffff terrace 12 6 7 6 AUFC
202329 ffffff post 15 19 11 18 PARS
15549c ffffff terrace 11 6 8 5 MORTON
234f9f cf2535 tiers 15 11 0 11 ICT
eeb528 202020 corner 15 13 14 13 LIONS
df3031 f6db33 gable 17 0 12 15 THISTLE
214ba1 ffffff oval 20 19 30 19 SCOTLAND
184e9e ffffff gable 10 17 11 17 ROVERS
842c40 ffffff terrace 10 6 0 0 WARRIORS
c82832 ffffff tiers 16 13 14 13 AIRDRIE
edac23 181818 terrace 9 4 7 4 ALLOA
155ea3 ffffff terrace 9 5 5 5 COVE
e8ac25 202020 tiers 12 0 0 0 EAST FIFE
204dad f5ce22 terrace 8 0 5 0 EK
cb2236 ffffff tiers 15 14 5 0 ACCIES
1a5a93 ffffff terrace 11 5 5 0 MFC
255ead ffffff tiers 10 0 9 0 PFC
2457ab ffffff terrace 12 9 12 5 QUEENS
213362 ffffff post 12 11 10 12 COUNTY
efba20 242424 terrace 9 5 0 5 ANNAN
cb2236 ffffff tiers 15 14 5 0 ACCIES
e8b125 191919 tiers 12 0 0 0 SONS
343740 ffffff tiers 8 0 0 0 CITY
28292c ffffff terrace 9 5 6 0 ELGIN
4489b7 ffffff terrace 10 6 6 5 FORFAR
83253c ffffff terrace 8 5 7 5 KELTY
b72536 ffffff tiers 12 5 10 5 STIRLING
1c5baa ffffff terrace 10 5 7 0 BLUES
b91e37 ffffff terrace 9 0 5 0 SPARTANS
c91f35 ffffff oval 42 42 42 42 WEMBLEY`.split('\n').map(l=>{let [c,a,type,...r]=l.split(' ');return {c:'#'+c,a:'#'+a,type,H:r.slice(0,4).map(Number),text:r.slice(4).join(' ')}})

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
if(id===134){
  const count=renderer.basic?36:72
  const arc=t=>V(x-157.5*Math.cos(t),3+130*Math.sin(t),-s-28-57*Math.sin(t))
  const chord=(t,k)=>arc(t).add(V(3.6*Math.cos(t)*Math.cos(k),-3.6*Math.sin(t)*Math.cos(k),3.6*Math.sin(k)))
  for(let i=0;i<count;i++){
    let t=i*Math.PI/count,u=(i+1)*Math.PI/count
    if(renderer.basic)beam(white,arc(t),arc(u),5.5,box)
    else for(let j=0;j<6;j++){
      const k=j*tau/6,h=k+tau/6
      beam(white,chord(t,k),chord(u,k),.85,box)
      beam(0xbac5cc,chord(t,k),chord(t,h),.56,box)
      beam(white,chord(t,k),chord(u,h),.48,box)
    }
    if(i%3===0&&Math.abs(Math.cos(t))<.57){
      const r=Math.cos(t)
      beam(0xc5ccd0,arc(t),V(x-r*143,49,-s-75+55*r*r),.56,box)
      beam(0xc5ccd0,arc(t),V(x-r*135,49,-s+75-55*r*r),.49,box)
    }
  }
}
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
if(id===134){
  for(let i=0;i<144;i++){
    const apron=(j,r,y)=>V(x+Math.cos(tau*j/144)*r,y,-s+Math.sin(tau*j/144)*r*.78)
    skin.quad(apron(i,80,.4),apron(i+1,80,.4),apron(i+1,163,.4),apron(i,163,.4),'#a5a4a0')
    skin.quad(apron(i,150,.5),apron(i+1,150,.5),apron(i+1,155,.5),apron(i,155,.5),'#696e73')
  }
}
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
function P(u,r,h){let v=at(u,r,h);if(oval){let t=2*u-1,z=Math.abs(t),ang= Math.atan(t),D=id===134?59:6+.69*(H[j]+.5*((H[(j+(t>0?1:3))%4])-H[j])*z**4),extra=id===41?17:5;let rad=1/Math.pow(1+Math.pow(z,3.2),1/3.2),A=(57+extra+D*r)*rad,C=(39+extra+D*r)*rad;return V(x+A*(Math.cos(b)*t+Math.sin(b)),v.y,-s+C*(Math.sin(b)*t-Math.cos(b)))}if(round){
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
let lip=id===134?.18:j===2?.58:.32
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
if(j===(H[2]?2:0)){let z=-P(.5,1.05,.5).z-1;board(ground,dark,x,.75+H[j]*.56,z,Math.min(68,ground.length*3.4),Math.min(6,H[j]*.32))}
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
if(id===9||id===1||id===32||id===101){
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
const uv=p=>[p.x/dx+4,p.z/dz+6.6]
function coverAt(p){let [u,v]=uv(p);return cover[Math.floor(u*1000)+8000*Math.floor(v*1000)]}
function alt(p){
let [u,v]=uv(p),x=u*200-.5,z=v*200-.5,i=Math.floor(x)+Math.floor(z)*1600
x-=Math.floor(x);z-=Math.floor(z)
return ((1-x)*height[i]+x*height[i+1])*(1-z)+((1-x)*height[i+1600]+x*height[i+1601])*z}
let landTex=new T.DataTexture(cover,8000,10000,T.RedFormat)
landTex.needsUpdate=true
let bits=new Uint8Array(height.length*2)
height.forEach((v,i)=>{bits[2*i]=v>>8;bits[2*i+1]=v%256})
let demTex=new T.DataTexture(bits,1600,2000,T.RGFormat)
demTex.magFilter=demTex.minFilter=T.LinearFilter;demTex.needsUpdate=true
const flats=Array.from({length:8},()=>V(1e6,0,1e6))

let hood=null,detail=null,selectedTile=null,globalPixels=null
function readPixels(im,x,y,w,h){
const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(im,x,y,w,h,0,0,w,h)
return new Uint32Array(g.getImageData(0,0,w,h).data.buffer)}
if(renderer.basic)globalPixels=readPixels(atlas,0,0,6000,7200)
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
if(idx>=0&&!playing&&(idx===i||(idx+1)%data.length===i))render()
})
pending.set(i,job);return job}
function updateAerial(p,n,f){
let next=(n+1)%data.length
warm(n);warm(next);if(f<.5)warm((n+2)%data.length)
for(let [i,v] of ready)if(![n,next,(n+data.length-1)%data.length,(n+2)%data.length].includes(i)){v.tex.dispose();ready.delete(i)}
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
tex=(p/vec2(67600.,111195.)+vec2(4.,6.6))/vec2(8.,10.);
float h=dot(texture2D(dem,tex).rg,vec2(65280.,255.));
for(int i=0;i<8;i++)h=mix(flats[i].y,h,smoothstep(155.,300.,distance(p,flats[i].xz)));
wp=vec3(p.x,h,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
fragmentShader:`uniform sampler2D regional,nearby,city;uniform vec4 offset,tileArea;uniform float haze;varying vec3 wp;varying vec2 tex;
uniform sampler2D cityB;uniform vec4 tileAreaB,offsetB;uniform float blend,enabled;
vec3 layer(vec3 base,sampler2D town,vec4 rect,vec4 uvOff){
vec2 st=(wp.xz-rect.xy)*rect.zw+uvOff.zw;
vec2 edge=min(st,320.-st);
float alpha=smoothstep(2.,34.,min(edge.x,edge.y))*smoothstep(0.,.42,1.-length((cameraPosition.xz-rect.xy)*rect.zw)/155.);
vec3 col=mix(base,texture2D(nearby,(uvOff.xy+st)/vec2(3200.,4800.)).rgb,alpha);
vec2 district=wp.xz-rect.xy;
col=mix(col,texture2D(town,district/1200.+.5).rgb,(1.-smoothstep(435.,590.,max(abs(district.x),abs(district.y))))*(1.-smoothstep(650.,1000.,distance(cameraPosition.xz,rect.xy))));
return col;}
void main(){
float dist=length(cameraPosition-wp);
vec3 base=texture2D(regional,tex*vec2(1.,10./9.6)).rgb;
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
let close=[hubs[n],hubs[(n+1)%data.length]]
for(let other of hubs)if(!close.includes(other)&&other.p.distanceTo(p)<1450&&close.length<6)close.push(other)
flats.forEach((f,i)=>close[i]?f.copy(close[i].p):f.set(1e6,0,1e6))
let ahead=hubs[(n+2)%data.length]
close.push(ahead);close=[...new Set(close.map(o=>o.id===125?hubs.find(h=>h.id===119):o))]
for(let key of builds.keys())if(!close.includes(key))builds.delete(key)
for(let [item,g] of cityCache){if(!close.includes(item)){
scene.remove(g);g.children.forEach(m=>{if(m.isInstancedMesh)m.dispose();else{m.geometry.dispose();m.material.map?.dispose();m.material.dispose()}});cityCache.delete(item)}}
for(let item of close)prepareModel(item,item!==ahead||!playing||item.p.distanceTo(p)<1700)
}

const coast=[[[-45,154],[-47,156],[-48,157],[-51,158],[-54,160],[-55,161],[-58,162],[-64,162],[-65,162],[-65,161],[-66,160],[-66,160],[-67,160],[-68,163],[-69,163],[-73,166],[-73,166],[-74,166],[-75,167],[-77,169],[-77,169],[-77,171],[-77,171],[-78,172],[-79,172],[-79,172],[-79,172],[-78,174],[-79,177],[-80,178],[-81,178],[-82,178],[-87,180],[-104,178],[-105,177],[-106,176],[-108,173],[-112,169],[-113,169],[-115,170],[-116,169],[-117,168],[-118,167],[-118,166],[-118,166],[-118,166],[-118,166],[-118,164],[-118,163],[-119,162],[-120,160],[-120,158],[-121,158],[-122,157],[-123,156],[-124,154],[-124,153],[-125,153],[-128,153],[-133,154],[-134,154],[-135,155],[-135,156],[-135,157],[-135,158],[-134,159],[-133,160],[-136,160],[-136,160],[-137,161],[-137,161],[-137,160],[-137,160],[-138,159],[-138,159],[-139,159],[-139,159],[-140,160],[-140,161],[-140,160],[-141,160],[-143,159],[-143,159],[-144,160],[-145,160],[-146,162],[-146,162],[-147,162],[-148,161],[-149,161],[-149,162],[-150,162],[-154,161],[-155,161],[-155,160],[-155,160],[-155,159],[-154,158],[-154,157],[-155,156],[-155,154],[-152,153],[-152,153],[-152,151],[-151,151],[-151,152],[-151,152],[-151,152],[-151,153],[-150,153],[-148,152],[-145,152],[-141,151],[-140,149],[-140,148],[-140,147],[-140,147],[-140,147],[-141,148],[-142,148],[-142,149],[-145,148],[-149,146],[-150,147],[-155,148],[-157,147],[-158,146],[-160,144],[-161,142],[-158,142],[-157,142],[-156,141],[-157,141],[-159,141],[-160,140],[-160,138],[-160,138],[-160,137],[-159,136],[-159,135],[-160,135],[-160,135],[-161,136],[-161,137],[-162,137],[-162,138],[-163,138],[-163,137],[-164,136],[-165,136],[-166,137],[-165,138],[-164,139],[-166,141],[-169,141],[-174,140],[-176,140],[-178,141],[-179,141],[-181,143],[-181,145],[-182,145],[-182,146],[-182,146],[-182,147],[-183,150],[-184,150],[-185,149],[-185,149],[-187,151],[-193,151],[-194,151],[-195,152],[-195,152],[-196,153],[-196,154],[-198,155],[-198,156],[-199,156],[-199,156],[-200,155],[-204,154],[-206,153],[-205,152],[-206,149],[-210,148],[-211,147],[-210,146],[-205,147],[-205,147],[-206,146],[-206,145],[-205,145],[-203,146],[-202,146],[-201,146],[-199,145],[-196,144],[-194,143],[-193,143],[-192,143],[-192,142],[-194,140],[-195,138],[-194,135],[-191,135],[-191,134],[-192,134],[-194,135],[-197,136],[-198,136],[-197,136],[-196,137],[-196,138],[-196,139],[-196,140],[-196,141],[-197,143],[-202,144],[-203,144],[-213,143],[-214,143],[-213,145],[-214,146],[-215,146],[-215,145],[-215,144],[-218,141],[-220,141],[-218,141],[-217,141],[-217,140],[-216,139],[-215,138],[-212,137],[-211,137],[-210,136],[-210,135],[-210,132],[-210,130],[-211,129],[-211,127],[-212,126],[-213,127],[-214,126],[-217,126],[-218,125],[-219,126],[-222,126],[-224,126],[-223,126],[-223,126],[-223,125],[-223,124],[-223,124],[-223,124],[-222,123],[-222,123],[-223,121],[-222,120],[-220,120],[-219,120],[-217,118],[-216,117],[-214,117],[-211,116],[-209,114],[-209,111],[-208,111],[-208,110],[-208,110],[-208,109],[-208,108],[-206,108],[-205,108],[-204,108],[-200,110],[-199,110],[-197,110],[-197,108],[-196,108],[-194,109],[-192,110],[-191,109],[-192,108],[-192,107],[-192,106],[-191,105],[-189,105],[-188,104],[-187,103],[-185,100],[-184,99],[-183,99],[-181,100],[-181,97],[-178,96],[-170,96],[-169,96],[-169,95],[-168,94],[-168,94],[-166,93],[-165,92],[-163,91],[-161,89],[-160,88],[-159,88],[-158,88],[-157,87],[-149,80],[-145,74],[-143,71],[-142,68],[-141,63],[-141,61],[-140,59],[-139,57],[-139,56],[-140,55],[-139,53],[-139,52],[-138,52],[-137,53],[-136,53],[-135,53],[-132,50],[-132,49],[-133,49],[-137,51],[-139,51],[-140,50],[-143,46],[-144,44],[-143,41],[-142,39],[-141,36],[-140,36],[-139,35],[-139,34],[-139,33],[-139,33],[-138,33],[-135,31],[-134,30],[-136,30],[-137,31],[-139,31],[-144,25],[-145,22],[-145,21],[-145,20],[-144,20],[-143,19],[-143,17],[-144,15],[-144,15],[-144,13],[-144,12],[-144,12],[-140,9],[-140,9],[-140,9],[-140,8],[-141,9],[-142,10],[-143,9],[-143,8],[-145,9],[-147,10],[-151,9],[-156,10],[-157,11],[-158,12],[-163,12],[-164,13],[-165,14],[-168,17],[-168,17],[-167,17],[-168,18],[-169,19],[-169,21],[-168,22],[-169,23],[-170,23],[-170,23],[-171,23],[-172,22],[-173,22],[-175,21],[-175,20],[-176,21],[-177,21],[-177,22],[-178,22],[-179,22],[-183,22],[-184,23],[-185,24],[-186,24],[-187,23],[-186,22],[-186,22],[-186,21],[-186,21],[-185,19],[-175,8],[-174,7],[-173,7],[-172,7],[-171,6],[-165,2],[-164,0],[-159,-3],[-159,-5],[-159,-7],[-158,-11],[-158,-13],[-158,-13],[-157,-13],[-157,-12],[-157,-11],[-156,-12],[-156,-13],[-156,-14],[-153,-17],[-152,-18],[-151,-18],[-150,-19],[-149,-22],[-147,-24],[-145,-25],[-143,-26],[-141,-26],[-141,-26],[-140,-26],[-140,-25],[-139,-26],[-137,-27],[-136,-27],[-133,-29],[-126,-32],[-124,-32],[-124,-34],[-126,-36],[-127,-38],[-126,-37],[-124,-37],[-123,-36],[-122,-35],[-121,-36],[-120,-35],[-118,-34],[-117,-33],[-116,-32],[-108,-32],[-106,-33],[-93,-39],[-90,-39],[-87,-38],[-86,-37],[-85,-36],[-85,-35],[-76,-29],[-75,-28],[-74,-27],[-74,-26],[-73,-27],[-73,-29],[-73,-31],[-74,-32],[-75,-34],[-77,-37],[-79,-40],[-80,-42],[-80,-44],[-79,-45],[-78,-45],[-75,-46],[-74,-46],[-72,-48],[-70,-48],[-68,-46],[-64,-36],[-63,-34],[-62,-33],[-60,-32],[-57,-32],[-57,-32],[-57,-33],[-57,-33],[-57,-34],[-56,-34],[-55,-33],[-54,-33],[-53,-33],[-52,-33],[-51,-34],[-51,-36],[-51,-37],[-50,-38],[-50,-38],[-49,-38],[-48,-38],[-48,-38],[-47,-39],[-48,-39],[-52,-38],[-52,-38],[-53,-36],[-54,-36],[-55,-36],[-57,-36],[-60,-37],[-63,-39],[-65,-41],[-66,-44],[-74,-61],[-74,-62],[-74,-64],[-74,-65],[-69,-73],[-65,-77],[-65,-78],[-64,-79],[-62,-81],[-61,-82],[-67,-82],[-69,-83],[-71,-86],[-71,-89],[-71,-98],[-71,-101],[-70,-103],[-69,-104],[-63,-106],[-61,-106],[-61,-105],[-60,-105],[-60,-106],[-60,-106],[-59,-107],[-58,-107],[-58,-108],[-59,-109],[-56,-111],[-56,-113],[-57,-112],[-58,-112],[-61,-111],[-61,-112],[-62,-114],[-62,-115],[-62,-116],[-61,-116],[-60,-117],[-59,-119],[-58,-120],[-56,-121],[-55,-122],[-54,-125],[-55,-127],[-57,-130],[-58,-132],[-58,-133],[-56,-133],[-55,-135],[-54,-137],[-54,-139],[-54,-139],[-55,-137],[-55,-136],[-57,-134],[-60,-133],[-61,-132],[-62,-131],[-62,-129],[-63,-128],[-67,-128],[-67,-129],[-68,-131],[-69,-132],[-68,-133],[-69,-135],[-69,-136],[-70,-136],[-71,-136],[-71,-134],[-71,-133],[-71,-131],[-71,-130],[-72,-129],[-74,-127],[-75,-124],[-76,-123],[-77,-122],[-78,-121],[-77,-120],[-77,-118],[-80,-122],[-80,-122],[-82,-122],[-82,-122],[-83,-123],[-84,-124],[-84,-125],[-83,-127],[-83,-129],[-84,-130],[-84,-131],[-82,-131],[-82,-134],[-82,-138],[-82,-140],[-83,-140],[-83,-139],[-84,-136],[-83,-134],[-84,-133],[-86,-133],[-87,-133],[-88,-133],[-90,-134],[-92,-138],[-94,-141],[-95,-142],[-96,-144],[-95,-145],[-95,-146],[-95,-147],[-95,-148],[-96,-149],[-96,-150],[-97,-150],[-100,-155],[-101,-156],[-108,-165],[-109,-165],[-109,-166],[-110,-167],[-110,-168],[-110,-169],[-109,-170],[-109,-170],[-108,-174],[-106,-183],[-103,-188],[-102,-190],[-102,-191],[-101,-192],[-100,-192],[-99,-193],[-98,-194],[-97,-196],[-97,-198],[-97,-200],[-95,-206],[-94,-209],[-92,-211],[-91,-212],[-90,-211],[-89,-210],[-88,-210],[-88,-210],[-85,-211],[-86,-212],[-89,-214],[-87,-215],[-86,-216],[-82,-217],[-81,-217],[-81,-217],[-80,-216],[-80,-216],[-77,-215],[-76,-215],[-70,-217],[-69,-217],[-74,-217],[-74,-218],[-72,-218],[-71,-219],[-70,-219],[-69,-219],[-69,-220],[-71,-220],[-71,-220],[-77,-219],[-98,-220],[-99,-221],[-100,-221],[-101,-222],[-102,-221],[-102,-221],[-102,-221],[-102,-221],[-102,-220],[-103,-220],[-104,-220],[-106,-222],[-107,-219],[-107,-218],[-106,-215],[-106,-213],[-106,-211],[-107,-209],[-108,-209],[-114,-209],[-116,-209],[-118,-207],[-122,-208],[-122,-207],[-122,-207],[-122,-207],[-123,-206],[-123,-206],[-123,-207],[-124,-208],[-123,-209],[-123,-209],[-122,-208],[-122,-209],[-123,-209],[-123,-210],[-124,-208],[-125,-208],[-124,-206],[-124,-206],[-125,-206],[-126,-205],[-123,-203],[-124,-202],[-127,-201],[-133,-197],[-136,-197],[-138,-197],[-138,-198],[-138,-198],[-139,-198],[-139,-198],[-139,-198],[-139,-199],[-139,-199],[-139,-199],[-139,-200],[-138,-202],[-139,-203],[-139,-203],[-140,-204],[-141,-203],[-141,-201],[-142,-199],[-141,-198],[-144,-197],[-147,-199],[-149,-203],[-149,-208],[-150,-207],[-151,-205],[-152,-204],[-154,-205],[-159,-207],[-159,-207],[-160,-208],[-161,-210],[-161,-211],[-161,-212],[-162,-212],[-163,-212],[-163,-210],[-164,-209],[-164,-208],[-163,-205],[-163,-204],[-162,-203],[-161,-203],[-160,-203],[-160,-202],[-159,-201],[-158,-200],[-159,-198],[-159,-197],[-158,-195],[-159,-194],[-159,-191],[-159,-189],[-159,-188],[-160,-188],[-160,-188],[-160,-187],[-161,-187],[-163,-187],[-164,-188],[-166,-189],[-166,-189],[-169,-189],[-169,-190],[-173,-195],[-176,-197],[-183,-202],[-187,-203],[-188,-204],[-189,-207],[-191,-208],[-193,-208],[-195,-207],[-196,-206],[-198,-204],[-199,-203],[-199,-202],[-200,-201],[-200,-201],[-200,-200],[-200,-199],[-199,-198],[-199,-196],[-198,-196],[-198,-195],[-197,-192],[-196,-190],[-194,-188],[-194,-187],[-194,-185],[-194,-184],[-194,-183],[-193,-182],[-195,-182],[-198,-183],[-199,-184],[-200,-185],[-200,-186],[-200,-188],[-199,-189],[-200,-190],[-200,-191],[-200,-191],[-200,-192],[-201,-192],[-202,-193],[-202,-193],[-202,-194],[-203,-196],[-203,-197],[-204,-198],[-205,-198],[-211,-206],[-213,-209],[-215,-213],[-215,-217],[-215,-221],[-214,-223],[-213,-224],[-212,-224],[-211,-224],[-211,-225],[-211,-226],[-210,-225],[-209,-224],[-209,-223],[-208,-222],[-207,-221],[-207,-220],[-207,-218],[-207,-216],[-207,-215],[-206,-214],[-205,-213],[-204,-212],[-203,-214],[-202,-214],[-202,-214],[-202,-215],[-204,-220],[-205,-221],[-205,-222],[-205,-222],[-206,-224],[-206,-225],[-206,-228],[-206,-229],[-206,-230],[-205,-232],[-204,-234],[-204,-236],[-203,-238],[-202,-239],[-199,-241],[-195,-247],[-195,-247],[-194,-247],[-194,-247],[-194,-249],[-194,-249],[-192,-253],[-192,-254],[-192,-255],[-192,-257],[-192,-259],[-191,-259],[-189,-262],[-188,-263],[-187,-263],[-187,-265],[-186,-267],[-186,-268],[-184,-270],[-179,-272],[-178,-274],[-177,-277],[-178,-280],[-179,-282],[-182,-283],[-180,-285],[-180,-285],[-181,-287],[-182,-290],[-184,-291],[-188,-293],[-190,-293],[-191,-293],[-190,-294],[-190,-295],[-194,-298],[-196,-299],[-197,-301],[-194,-304],[-193,-307],[-194,-310],[-194,-312],[-195,-313],[-195,-314],[-195,-319],[-195,-319],[-196,-322],[-195,-325],[-194,-327],[-193,-328],[-191,-329],[-189,-329],[-188,-329],[-184,-327],[-183,-327],[-182,-327],[-181,-326],[-169,-325],[-168,-326],[-175,-327],[-178,-328],[-181,-329],[-184,-333],[-187,-334],[-188,-336],[-189,-337],[-190,-338],[-191,-342],[-191,-342],[-192,-343],[-192,-342],[-192,-341],[-192,-339],[-189,-335],[-188,-333],[-188,-332],[-190,-332],[-191,-332],[-193,-332],[-193,-334],[-194,-336],[-194,-340],[-194,-341],[-191,-347],[-186,-355],[-186,-356],[-186,-357],[-187,-356],[-188,-355],[-192,-347],[-193,-346],[-194,-346],[-195,-347],[-195,-350],[-195,-352],[-196,-353],[-197,-353],[-197,-352],[-197,-350],[-196,-346],[-195,-343],[-195,-341],[-196,-340],[-196,-340],[-196,-337],[-196,-335],[-196,-334],[-196,-332],[-196,-332],[-197,-332],[-199,-333],[-200,-333],[-200,-332],[-199,-332],[-198,-331],[-197,-331],[-197,-329],[-197,-328],[-198,-327],[-199,-326],[-199,-325],[-200,-323],[-200,-322],[-200,-321],[-201,-320],[-202,-319],[-202,-319],[-205,-320],[-206,-321],[-207,-324],[-207,-327],[-208,-329],[-210,-332],[-211,-334],[-211,-335],[-212,-334],[-211,-332],[-209,-326],[-208,-324],[-209,-323],[-210,-323],[-214,-326],[-215,-328],[-215,-330],[-216,-329],[-216,-328],[-217,-326],[-217,-325],[-217,-324],[-219,-322],[-218,-319],[-217,-317],[-216,-315],[-218,-315],[-221,-316],[-223,-317],[-224,-318],[-224,-321],[-224,-321],[-225,-322],[-225,-322],[-226,-323],[-226,-324],[-226,-326],[-226,-327],[-225,-328],[-225,-329],[-225,-330],[-226,-333],[-224,-335],[-217,-347],[-213,-348],[-210,-350],[-209,-351],[-207,-356],[-206,-358],[-204,-359],[-201,-360],[-199,-362],[-197,-364],[-199,-364],[-201,-361],[-202,-361],[-205,-360],[-206,-360],[-207,-359],[-208,-358],[-210,-354],[-210,-353],[-218,-348],[-224,-340],[-224,-340],[-226,-340],[-226,-339],[-226,-339],[-226,-337],[-227,-336],[-227,-336],[-228,-335],[-229,-334],[-231,-334],[-232,-335],[-232,-335],[-232,-336],[-232,-337],[-233,-337],[-233,-336],[-233,-335],[-233,-335],[-234,-329],[-233,-328],[-232,-328],[-232,-328],[-231,-326],[-231,-324],[-231,-323],[-231,-322],[-230,-322],[-230,-321],[-230,-321],[-230,-320],[-230,-320],[-229,-320],[-230,-319],[-230,-319],[-230,-319],[-227,-315],[-225,-312],[-224,-309],[-225,-308],[-226,-307],[-228,-306],[-229,-306],[-232,-303],[-233,-302],[-233,-300],[-234,-299],[-234,-298],[-234,-296],[-234,-295],[-236,-294],[-236,-294],[-236,-293],[-235,-293],[-236,-290],[-235,-290],[-234,-289],[-234,-288],[-234,-287],[-235,-286],[-236,-286],[-235,-284],[-237,-281],[-237,-280],[-237,-279],[-237,-277],[-237,-276],[-238,-276],[-238,-276],[-238,-276],[-240,-272],[-241,-271],[-242,-270],[-242,-269],[-241,-269],[-241,-269],[-240,-268],[-240,-268],[-238,-265],[-238,-265],[-238,-264],[-238,-262],[-241,-259],[-242,-258],[-243,-257],[-244,-256],[-246,-256],[-247,-256],[-248,-257],[-249,-257],[-250,-257],[-251,-256],[-252,-255],[-254,-255],[-255,-256],[-256,-257],[-257,-262],[-257,-265],[-256,-267],[-254,-268],[-252,-271],[-251,-272],[-251,-275],[-251,-277],[-252,-280],[-251,-283],[-251,-284],[-251,-284],[-252,-285],[-251,-286],[-250,-290],[-248,-294],[-248,-296],[-249,-297],[-245,-300],[-245,-302],[-244,-303],[-243,-305],[-242,-307],[-241,-307],[-239,-308],[-237,-310],[-235,-313],[-234,-316],[-240,-310],[-243,-308],[-243,-307],[-244,-307],[-244,-309],[-246,-309],[-247,-310],[-247,-311],[-248,-313],[-248,-316],[-248,-316],[-246,-320],[-245,-321],[-245,-323],[-244,-324],[-242,-325],[-241,-326],[-243,-326],[-245,-323],[-247,-322],[-248,-321],[-249,-321],[-249,-322],[-250,-323],[-250,-324],[-242,-335],[-242,-336],[-242,-337],[-242,-337],[-241,-338],[-242,-338],[-243,-338],[-244,-337],[-245,-336],[-246,-334],[-248,-331],[-248,-329],[-249,-327],[-250,-326],[-250,-327],[-251,-327],[-251,-328],[-250,-329],[-250,-332],[-247,-336],[-242,-343],[-242,-343],[-242,-344],[-242,-344],[-241,-345],[-241,-344],[-240,-344],[-240,-344],[-240,-344],[-240,-344],[-239,-343],[-239,-343],[-239,-344],[-239,-345],[-239,-345],[-240,-345],[-240,-345],[-240,-347],[-241,-348],[-240,-349],[-238,-352],[-238,-353],[-237,-355],[-239,-354],[-241,-352],[-242,-350],[-244,-349],[-243,-351],[-242,-354],[-241,-356],[-240,-358],[-241,-359],[-240,-360],[-238,-361],[-237,-361],[-236,-362],[-236,-363],[-237,-363],[-237,-364],[-240,-363],[-241,-363],[-242,-362],[-242,-361],[-243,-361],[-243,-362],[-243,-364],[-242,-366],[-242,-370],[-241,-372],[-240,-373],[-238,-372],[-236,-372],[-233,-374],[-233,-374],[-235,-374],[-238,-373],[-239,-374],[-238,-377],[-237,-378],[-237,-379],[-236,-379],[-235,-379],[-235,-380],[-234,-383],[-231,-384],[-225,-384],[-219,-383],[-217,-383],[-215,-385],[-211,-390],[-209,-395],[-207,-396],[-209,-396],[-210,-394],[-210,-392],[-211,-390],[-214,-388],[-216,-386],[-216,-385],[-219,-385],[-226,-386],[-228,-385],[-229,-385],[-231,-390],[-231,-389],[-232,-388],[-234,-386],[-234,-386],[-232,-392],[-232,-393],[-230,-392],[-228,-391],[-227,-391],[-226,-392],[-222,-394],[-221,-395],[-220,-395],[-219,-396],[-221,-395],[-222,-395],[-224,-395],[-224,-395],[-225,-394],[-226,-394],[-227,-393],[-228,-393],[-229,-393],[-230,-394],[-231,-394],[-231,-395],[-230,-395],[-230,-396],[-230,-396],[-229,-397],[-229,-398],[-229,-398],[-227,-401],[-227,-402],[-224,-404],[-223,-405],[-223,-405],[-224,-406],[-224,-407],[-224,-407],[-222,-409],[-220,-408],[-220,-409],[-218,-410],[-216,-410],[-213,-409],[-212,-410],[-209,-411],[-204,-412],[-203,-413],[-214,-411],[-219,-413],[-219,-414],[-218,-415],[-218,-416],[-213,-421],[-212,-422],[-211,-425],[-215,-421],[-215,-420],[-216,-420],[-216,-419],[-217,-419],[-218,-419],[-219,-418],[-219,-417],[-219,-416],[-219,-415],[-220,-414],[-221,-413],[-222,-412],[-223,-412],[-224,-412],[-224,-411],[-226,-411],[-226,-410],[-227,-409],[-229,-406],[-230,-406],[-231,-406],[-232,-405],[-233,-403],[-234,-403],[-235,-402],[-235,-402],[-236,-401],[-239,-397],[-243,-392],[-248,-389],[-248,-389],[-249,-389],[-250,-391],[-250,-391],[-252,-391],[-253,-392],[-254,-393],[-255,-393],[-254,-395],[-254,-396],[-253,-397],[-254,-397],[-256,-394],[-261,-395],[-271,-402],[-271,-403],[-271,-405],[-270,-406],[-269,-406],[-266,-406],[-264,-406],[-261,-405],[-260,-403],[-259,-404],[-261,-405],[-261,-406],[-261,-407],[-254,-412],[-253,-412],[-248,-410],[-247,-409],[-243,-410],[-241,-410],[-240,-411],[-246,-410],[-247,-410],[-251,-412],[-253,-413],[-261,-409],[-263,-409],[-264,-409],[-265,-409],[-267,-410],[-267,-410],[-272,-410],[-277,-411],[-279,-411],[-280,-410],[-281,-409],[-283,-409],[-285,-410],[-285,-411],[-286,-412],[-286,-412],[-286,-413],[-286,-414],[-286,-415],[-286,-415],[-285,-414],[-285,-415],[-283,-417],[-283,-417],[-272,-419],[-271,-419],[-269,-420],[-268,-421],[-267,-421],[-266,-420],[-266,-419],[-265,-419],[-261,-417],[-260,-417],[-260,-418],[-261,-419],[-262,-420],[-263,-420],[-263,-421],[-262,-421],[-261,-421],[-260,-421],[-260,-420],[-259,-421],[-257,-422],[-255,-421],[-254,-421],[-259,-423],[-260,-425],[-260,-426],[-259,-427],[-252,-428],[-250,-429],[-247,-431],[-248,-431],[-250,-431],[-251,-430],[-252,-429],[-253,-429],[-256,-429],[-255,-430],[-253,-433],[-256,-434],[-262,-432],[-265,-433],[-263,-434],[-260,-434],[-260,-435],[-261,-435],[-262,-436],[-261,-437],[-260,-440],[-260,-442],[-259,-444],[-258,-446],[-256,-447],[-254,-448],[-252,-447],[-251,-447],[-250,-445],[-249,-444],[-248,-443],[-247,-442],[-245,-442],[-241,-443],[-238,-444],[-238,-445],[-239,-445],[-240,-444],[-241,-444],[-242,-444],[-244,-444],[-245,-444],[-247,-445],[-248,-445],[-249,-446],[-249,-447],[-249,-449],[-250,-450],[-251,-450],[-252,-449],[-253,-449],[-254,-449],[-255,-450],[-256,-451],[-256,-451],[-255,-453],[-252,-457],[-252,-458],[-251,-458],[-250,-458],[-248,-458],[-248,-459],[-246,-459],[-245,-459],[-242,-457],[-241,-456],[-234,-456],[-234,-456],[-233,-457],[-232,-457],[-231,-457],[-230,-457],[-230,-457],[-230,-457],[-231,-458],[-237,-457],[-238,-457],[-239,-457],[-240,-457],[-242,-459],[-242,-460],[-248,-461],[-249,-462],[-248,-464],[-246,-467],[-245,-469],[-246,-471],[-245,-473],[-242,-474],[-240,-475],[-237,-473],[-235,-471],[-233,-470],[-230,-470],[-230,-471],[-233,-472],[-234,-472],[-235,-474],[-235,-475],[-236,-475],[-237,-476],[-236,-477],[-234,-479],[-233,-479],[-233,-480],[-234,-481],[-235,-480],[-236,-479],[-237,-478],[-238,-478],[-241,-476],[-242,-476],[-243,-476],[-246,-477],[-247,-477],[-250,-476],[-252,-476],[-252,-478],[-252,-478],[-250,-482],[-250,-482],[-248,-483],[-248,-484],[-247,-484],[-247,-484],[-246,-483],[-246,-483],[-244,-483],[-237,-486],[-234,-489],[-233,-492],[-234,-492],[-236,-490],[-239,-486],[-241,-485],[-242,-485],[-244,-486],[-246,-486],[-244,-487],[-244,-488],[-244,-489],[-245,-490],[-245,-491],[-245,-491],[-246,-490],[-251,-485],[-252,-484],[-256,-484],[-257,-484],[-259,-489],[-258,-489],[-258,-489],[-258,-489],[-258,-489],[-258,-490],[-258,-491],[-259,-491],[-259,-492],[-258,-493],[-258,-494],[-258,-494],[-260,-495],[-261,-495],[-261,-496],[-262,-498],[-262,-500],[-262,-500],[-261,-502],[-260,-503],[-260,-505],[-260,-506],[-260,-507],[-259,-507],[-259,-507],[-259,-509],[-260,-509],[-258,-510],[-257,-509],[-256,-509],[-252,-505],[-251,-505],[-251,-505],[-249,-503],[-249,-503],[-247,-502],[-246,-502],[-246,-502],[-247,-503],[-247,-503],[-247,-504],[-242,-505],[-239,-504],[-238,-504],[-237,-505],[-240,-507],[-243,-507],[-246,-507],[-247,-505],[-250,-508],[-249,-508],[-249,-509],[-251,-510],[-252,-511],[-253,-513],[-254,-515],[-255,-516],[-256,-516],[-257,-516],[-258,-518],[-257,-519],[-256,-520],[-256,-521],[-256,-522],[-254,-523],[-252,-524],[-250,-522],[-250,-522],[-249,-522],[-248,-524],[-249,-524],[-250,-524],[-250,-525],[-251,-526],[-252,-526],[-257,-527],[-257,-529],[-257,-532],[-257,-533],[-257,-534],[-258,-536],[-258,-537],[-257,-539],[-257,-540],[-256,-541],[-255,-541],[-254,-542],[-252,-542],[-250,-541],[-248,-540],[-249,-539],[-248,-537],[-248,-535],[-247,-533],[-247,-532],[-246,-531],[-245,-530],[-244,-530],[-244,-531],[-245,-532],[-245,-533],[-244,-533],[-244,-533],[-242,-532],[-243,-534],[-242,-536],[-242,-537],[-243,-539],[-246,-541],[-247,-542],[-246,-544],[-247,-544],[-247,-544],[-247,-544],[-246,-545],[-245,-547],[-244,-548],[-243,-547],[-243,-547],[-240,-547],[-240,-543],[-238,-541],[-236,-540],[-234,-540],[-234,-540],[-233,-541],[-232,-545],[-232,-546],[-231,-546],[-228,-545],[-227,-544],[-225,-542],[-223,-541],[-218,-539],[-219,-540],[-220,-541],[-222,-542],[-224,-545],[-229,-546],[-229,-547],[-229,-548],[-230,-548],[-230,-548],[-229,-549],[-229,-549],[-228,-548],[-228,-548],[-228,-550],[-226,-549],[-224,-546],[-223,-546],[-222,-546],[-221,-546],[-220,-547],[-219,-546],[-218,-545],[-217,-545],[-216,-545],[-214,-542],[-211,-541],[-209,-538],[-208,-537],[-208,-538],[-208,-539],[-209,-540],[-209,-541],[-209,-542],[-216,-547],[-218,-547],[-218,-548],[-216,-548],[-216,-549],[-216,-550],[-217,-552],[-217,-552],[-220,-553],[-221,-553],[-223,-554],[-225,-557],[-227,-557],[-227,-558],[-227,-558],[-227,-558],[-228,-559],[-229,-560],[-232,-559],[-231,-560],[-231,-560],[-231,-561],[-231,-561],[-231,-562],[-233,-565],[-232,-567],[-229,-566],[-228,-563],[-226,-564],[-225,-564],[-223,-564],[-222,-566],[-222,-566],[-222,-567],[-222,-568],[-222,-569],[-222,-569],[-222,-569],[-222,-570],[-223,-571],[-222,-572],[-220,-572],[-219,-572],[-219,-573],[-221,-573],[-222,-573],[-223,-574],[-223,-575],[-223,-575],[-224,-576],[-225,-576],[-225,-576],[-225,-577],[-225,-578],[-225,-579],[-226,-579],[-226,-579],[-229,-583],[-229,-585],[-228,-585],[-227,-585],[-224,-583],[-223,-583],[-222,-583],[-219,-585],[-217,-585],[-216,-585],[-215,-584],[-214,-585],[-213,-585],[-212,-586],[-212,-586],[-210,-586],[-208,-584],[-207,-584],[-204,-584],[-203,-584],[-198,-581],[-199,-582],[-200,-583],[-202,-584],[-201,-585],[-199,-585],[-198,-585],[-202,-586],[-203,-586],[-204,-586],[-205,-585],[-206,-585],[-206,-585],[-208,-586],[-208,-586],[-209,-587],[-211,-589],[-212,-590],[-212,-590],[-213,-592],[-214,-592],[-214,-594],[-214,-595],[-215,-595],[-213,-595],[-214,-597],[-214,-598],[-213,-599],[-213,-600],[-213,-600],[-213,-601],[-213,-602],[-212,-602],[-212,-602],[-211,-602],[-211,-601],[-207,-599],[-204,-599],[-206,-600],[-206,-601],[-206,-602],[-207,-603],[-207,-602],[-208,-602],[-209,-602],[-209,-602],[-209,-603],[-209,-603],[-209,-603],[-209,-604],[-209,-604],[-209,-604],[-210,-605],[-206,-606],[-205,-606],[-203,-605],[-210,-610],[-210,-612],[-210,-613],[-209,-614],[-206,-616],[-205,-616],[-204,-618],[-204,-618],[-204,-620],[-204,-623],[-203,-625],[-202,-626],[-193,-624],[-192,-623],[-191,-622],[-190,-621],[-190,-620],[-190,-618],[-190,-618],[-190,-617],[-190,-616],[-190,-615],[-191,-614],[-189,-615],[-189,-616],[-189,-617],[-189,-619],[-188,-620],[-188,-621],[-187,-622],[-188,-623],[-186,-623],[-184,-620],[-183,-620],[-181,-618],[-181,-618],[-180,-618],[-180,-617],[-180,-616],[-180,-615],[-181,-614],[-183,-612],[-185,-609],[-186,-607],[-187,-606],[-185,-606],[-181,-610],[-181,-610],[-180,-612],[-179,-613],[-178,-613],[-177,-614],[-176,-616],[-175,-618],[-175,-620],[-173,-620],[-170,-620],[-167,-619],[-164,-617],[-164,-616],[-164,-615],[-164,-615],[-164,-614],[-166,-613],[-167,-611],[-167,-608],[-169,-606],[-168,-606],[-166,-607],[-165,-610],[-164,-610],[-165,-611],[-165,-611],[-164,-611],[-164,-611],[-161,-614],[-161,-614],[-158,-616],[-157,-617],[-156,-617],[-155,-616],[-153,-615],[-151,-614],[-152,-615],[-151,-616],[-151,-616],[-151,-617],[-150,-617],[-149,-617],[-148,-617],[-147,-617],[-147,-617],[-146,-619],[-145,-619],[-143,-619],[-141,-618],[-141,-618],[-140,-619],[-139,-620],[-139,-622],[-138,-622],[-137,-622],[-137,-622],[-137,-622],[-136,-620],[-135,-619],[-134,-620],[-128,-619],[-122,-620],[-119,-621],[-115,-624],[-112,-625],[-108,-626],[-106,-626],[-104,-625],[-105,-624],[-105,-624],[-104,-623],[-102,-623],[-98,-624],[-94,-623],[-92,-623],[-91,-625],[-92,-625],[-94,-626],[-95,-627],[-96,-629],[-94,-631],[-93,-631],[-92,-631],[-92,-630],[-91,-629],[-91,-628],[-91,-628],[-89,-628],[-84,-629],[-81,-629],[-78,-627],[-76,-627],[-71,-628],[-69,-627],[-69,-625],[-71,-623],[-71,-621],[-72,-620],[-73,-618],[-73,-617],[-75,-616],[-76,-615],[-76,-613],[-76,-611],[-76,-610],[-74,-609],[-73,-609],[-73,-610],[-72,-610],[-71,-609],[-71,-608],[-72,-607],[-72,-606],[-73,-606],[-73,-602],[-76,-597],[-80,-592],[-83,-590],[-85,-589],[-91,-587],[-94,-585],[-97,-582],[-98,-581],[-98,-579],[-100,-577],[-102,-575],[-117,-564],[-122,-562],[-124,-561],[-124,-559],[-125,-557],[-125,-556],[-126,-556],[-127,-555],[-130,-555],[-134,-552],[-135,-552],[-135,-551],[-135,-550],[-135,-549],[-136,-549],[-137,-550],[-136,-550],[-137,-551],[-139,-551],[-141,-552],[-141,-552],[-141,-551],[-140,-550],[-139,-549],[-137,-549],[-136,-548],[-136,-548],[-134,-546],[-136,-544],[-136,-543],[-136,-541],[-137,-541],[-139,-542],[-140,-542],[-141,-542],[-142,-540],[-142,-540],[-144,-540],[-148,-542],[-150,-542],[-155,-541],[-157,-542],[-159,-544],[-160,-545],[-162,-546],[-158,-541],[-156,-539],[-153,-539],[-151,-540],[-149,-540],[-148,-539],[-147,-538],[-145,-537],[-144,-537],[-145,-539],[-140,-536],[-138,-536],[-134,-538],[-132,-538],[-131,-537],[-132,-535],[-129,-535],[-127,-536],[-125,-538],[-123,-540],[-122,-541],[-121,-541],[-120,-540],[-120,-538],[-121,-537],[-130,-526],[-132,-525],[-134,-523],[-134,-522],[-136,-522],[-137,-522],[-137,-523],[-136,-525],[-138,-527],[-140,-526],[-146,-522],[-147,-521],[-148,-521],[-153,-520],[-154,-520],[-155,-520],[-156,-519],[-156,-518],[-157,-517],[-158,-517],[-162,-513],[-163,-512],[-164,-511],[-164,-509],[-164,-509],[-163,-510],[-161,-510],[-160,-511],[-159,-512],[-158,-513],[-157,-514],[-154,-516],[-152,-519],[-149,-520],[-148,-520],[-148,-520],[-147,-519],[-143,-518],[-142,-518],[-141,-519],[-140,-520],[-137,-521],[-136,-521],[-136,-520],[-137,-518],[-139,-515],[-141,-514],[-143,-511],[-143,-510],[-143,-510],[-143,-509],[-142,-509],[-145,-509],[-147,-508],[-148,-507],[-147,-506],[-148,-506],[-149,-506],[-153,-506],[-153,-505],[-151,-505],[-150,-505],[-149,-505],[-150,-502],[-151,-501],[-152,-500],[-150,-500],[-148,-499],[-147,-500],[-146,-501],[-145,-502],[-145,-502],[-144,-502],[-143,-503],[-142,-504],[-141,-505],[-140,-506],[-139,-506],[-138,-507],[-138,-508],[-141,-510],[-139,-510],[-133,-511],[-126,-510],[-124,-511],[-114,-518],[-110,-518],[-110,-517],[-111,-517],[-111,-516],[-110,-515],[-109,-516],[-109,-516],[-108,-516],[-109,-519],[-106,-518],[-105,-518],[-104,-518],[-103,-519],[-102,-520],[-101,-522],[-102,-523],[-101,-524],[-100,-524],[-100,-524],[-99,-524],[-98,-524],[-96,-525],[-95,-525],[-87,-525],[-82,-522],[-73,-519],[-70,-519],[-67,-520],[-63,-523],[-62,-523],[-51,-523],[-51,-523],[-50,-522],[-49,-521],[-49,-522],[-48,-522],[-48,-522],[-47,-521],[-45,-522],[-39,-521],[-37,-521],[-36,-519],[-35,-519],[-35,-520],[-34,-521],[-32,-521],[-29,-519],[-29,-520],[-28,-520],[-28,-519],[-27,-519],[-26,-519],[-25,-520],[-24,-521],[-23,-520],[-22,-520],[-22,-520],[-22,-521],[-21,-521],[-21,-522],[-20,-522],[-19,-522],[-16,-520],[-14,-520],[-12,-520],[-8,-523],[-7,-523],[0,-523],[0,-523],[1,-522],[1,-521],[2,-520],[3,-520],[4,-521],[5,-521],[5,-520],[6,-519],[12,-513],[12,-511],[12,-509],[13,-507],[14,-505],[14,-505],[14,-503],[14,-502],[16,-500],[15,-500],[15,-499],[15,-498],[15,-498],[16,-497],[16,-497],[14,-496],[11,-492],[10,-490],[10,-489],[3,-483],[1,-480],[-3,-470],[-5,-464],[-5,-462],[-5,-460],[-4,-459],[-3,-458],[-4,-456],[-4,-456],[-11,-447],[-13,-443],[-14,-439],[-13,-438],[-13,-437],[-13,-437],[-13,-435],[-13,-435],[-14,-433],[-14,-433],[-15,-431],[-16,-429],[-18,-428],[-20,-425],[-22,-423],[-23,-422],[-26,-419],[-28,-418],[-29,-417],[-29,-416],[-30,-415],[-31,-410],[-31,-409],[-32,-408],[-33,-406],[-33,-405],[-33,-404],[-32,-403],[-33,-402],[-34,-401],[-35,-399],[-36,-398],[-42,-394],[-43,-392],[-45,-391],[-47,-390],[-48,-389],[-49,-386],[-50,-386],[-50,-386],[-51,-386],[-52,-386],[-55,-386],[-71,-384],[-72,-384],[-74,-383],[-77,-381],[-84,-374],[-87,-373],[-89,-374],[-89,-373],[-87,-373],[-85,-373],[-83,-373],[-80,-375],[-78,-375],[-64,-382],[-64,-382],[-63,-383],[-61,-384],[-60,-385],[-59,-384],[-57,-383],[-55,-383],[-54,-381],[-54,-379],[-55,-377],[-56,-375],[-57,-374],[-55,-374],[-55,-374],[-54,-372],[-54,-372],[-54,-372],[-53,-372],[-52,-371],[-52,-371],[-46,-370],[-44,-369],[-42,-367],[-41,-367],[-39,-365],[-39,-364],[-43,-361],[-44,-359],[-45,-358],[-49,-358],[-53,-355],[-54,-355],[-56,-355],[-60,-357],[-64,-357],[-65,-356],[-66,-356],[-66,-355],[-70,-352],[-74,-348],[-75,-348],[-76,-347],[-77,-346],[-78,-342],[-79,-341],[-80,-340],[-84,-340],[-86,-339],[-88,-338],[-91,-337],[-93,-336],[-96,-336],[-107,-339],[-113,-339],[-116,-340],[-118,-342],[-118,-342],[-120,-344],[-122,-345],[-123,-346],[-124,-346],[-124,-345],[-120,-343],[-120,-342],[-119,-342],[-117,-338],[-116,-337],[-116,-337],[-114,-337],[-114,-337],[-114,-336],[-113,-336],[-113,-335],[-112,-335],[-108,-336],[-107,-335],[-95,-332],[-92,-332],[-91,-333],[-90,-333],[-89,-332],[-88,-331],[-76,-330],[-75,-330],[-74,-328],[-74,-328],[-73,-328],[-69,-328],[-64,-330],[-62,-331],[-61,-333],[-60,-335],[-58,-335],[-58,-336],[-59,-337],[-59,-337],[-58,-338],[-56,-340],[-54,-341],[-43,-340],[-42,-339],[-40,-337],[-38,-336],[-39,-334],[-39,-334],[-39,-334],[-37,-334],[-36,-333],[-35,-334],[-35,-334],[-34,-335],[-33,-334],[-31,-332],[-28,-331],[-24,-328],[-21,-326],[-10,-324],[-9,-324],[-9,-323],[-9,-322],[-9,-321],[-8,-321],[-7,-320],[-5,-319],[-2,-312],[-1,-310],[8,-300],[9,-297],[10,-296],[11,-295],[12,-294],[12,-293],[12,-293],[13,-293],[13,-293],[14,-294],[14,-294],[15,-294],[16,-294],[16,-293],[17,-291],[16,-291],[16,-291],[16,-290],[19,-291],[20,-291],[25,-287],[25,-287],[25,-286],[25,-285],[25,-284],[26,-284],[25,-283],[25,-282],[26,-282],[27,-281],[27,-280],[26,-279],[27,-278],[27,-278],[28,-278],[28,-276],[28,-269],[28,-268],[28,-266],[28,-265],[28,-264],[28,-262],[30,-259],[30,-257],[30,-256],[30,-256],[30,-256],[29,-255],[29,-254],[29,-253],[29,-253],[30,-252],[30,-251],[31,-250],[32,-248],[32,-246],[32,-246],[33,-245],[33,-244],[33,-243],[33,-242],[32,-241],[33,-240],[34,-238],[34,-237],[34,-235],[35,-233],[35,-232],[35,-232],[36,-231],[37,-231],[37,-231],[37,-230],[38,-227],[39,-226],[39,-225],[39,-224],[40,-222],[40,-222],[41,-222],[43,-220],[43,-218],[43,-218],[43,-217],[43,-217],[43,-214],[43,-213],[44,-213],[44,-212],[48,-198],[49,-194],[51,-191],[52,-191],[56,-189],[56,-188],[55,-188],[55,-188],[55,-187],[55,-187],[55,-186],[56,-185],[56,-184],[56,-184],[56,-183],[55,-182],[54,-182],[54,-181],[54,-180],[55,-180],[55,-180],[55,-180],[56,-181],[56,-181],[56,-181],[56,-181],[56,-180],[57,-179],[56,-179],[57,-179],[58,-180],[58,-183],[59,-182],[61,-181],[62,-180],[65,-180],[68,-178],[82,-174],[97,-164],[99,-162],[100,-161],[100,-160],[100,-159],[100,-158],[101,-157],[103,-155],[104,-154],[105,-153],[106,-150],[107,-147],[107,-145],[107,-144],[108,-144],[108,-143],[109,-143],[109,-142],[108,-141],[109,-141],[110,-139],[111,-138],[113,-137],[114,-137],[115,-136],[116,-135],[117,-134],[117,-131],[118,-131],[119,-129],[128,-126],[130,-124],[124,-120],[122,-118],[120,-114],[122,-111],[124,-103],[125,-100],[132,-89],[144,-71],[145,-68],[144,-64],[144,-64],[143,-63],[144,-66],[144,-68],[143,-69],[142,-69],[139,-71],[138,-72],[136,-72],[134,-70],[132,-70],[131,-70],[129,-70],[128,-71],[126,-72],[120,-80],[118,-82],[115,-82],[115,-82],[106,-79],[105,-79],[101,-79],[98,-79],[98,-79],[96,-81],[96,-81],[92,-81],[91,-81],[86,-78],[87,-78],[87,-77],[88,-77],[88,-76],[89,-78],[91,-79],[93,-79],[95,-79],[98,-77],[98,-76],[99,-75],[100,-76],[102,-77],[114,-79],[116,-79],[118,-76],[122,-69],[125,-67],[128,-65],[129,-64],[131,-64],[132,-63],[135,-60],[142,-54],[143,-54],[144,-53],[145,-53],[147,-52],[147,-51],[147,-50],[147,-49],[147,-48],[148,-48],[150,-47],[150,-46],[151,-45],[152,-43],[153,-42],[153,-40],[158,-25],[159,-21],[159,-16],[158,-10],[157,-10],[157,-9],[155,-9],[154,-8],[148,-2],[147,-2],[146,-1],[141,7],[139,8],[138,9],[137,10],[136,11],[136,13],[138,13],[141,12],[142,12],[144,14],[145,14],[147,15],[150,21],[152,23],[153,22],[155,22],[157,22],[158,23],[160,25],[161,26],[161,25],[161,23],[162,21],[164,19],[165,18],[165,15],[166,12],[167,9],[168,7],[170,5],[174,3],[177,3],[181,3],[180,2],[181,2],[183,2],[184,3],[186,3],[192,3],[194,4],[197,5],[201,6],[204,4],[203,4],[202,4],[201,4],[201,4],[201,3],[221,8],[230,12],[246,25],[248,27],[250,30],[251,35],[252,38],[253,42],[253,44],[253,46],[253,48],[253,52],[255,57],[255,58],[254,59],[252,65],[252,66],[252,67],[249,75],[247,79],[246,80],[245,81],[245,84],[245,89],[245,91],[244,95],[244,97],[243,100],[243,102],[242,102],[237,104],[236,106],[235,105],[234,106],[234,107],[234,108],[233,108],[232,111],[227,116],[226,118],[225,118],[221,112],[219,111],[215,108],[213,108],[213,109],[216,111],[217,112],[220,113],[221,113],[221,114],[221,116],[221,116],[220,116],[219,116],[218,116],[217,116],[216,116],[214,115],[212,115],[209,116],[207,116],[209,117],[221,118],[222,117],[222,119],[216,125],[217,125],[218,126],[221,126],[221,126],[222,124],[222,124],[222,127],[221,128],[218,132],[214,135],[212,135],[207,136],[206,136],[205,135],[204,133],[202,130],[201,129],[201,131],[200,132],[198,133],[196,135],[195,135],[195,136],[195,137],[195,139],[194,139],[193,139],[192,140],[192,141],[191,141],[189,140],[189,140],[187,140],[184,141],[182,142],[183,143],[185,143],[186,144],[187,145],[189,143],[193,142],[195,142],[197,140],[198,140],[199,141],[199,142],[199,143],[199,144],[199,144],[199,145],[199,146],[200,147],[199,148],[199,149],[199,151],[198,152],[198,152],[197,153],[199,153],[199,153],[200,154],[198,157],[194,160],[191,162],[190,163],[187,164],[182,163],[180,163],[180,163],[179,163],[179,163],[179,163],[179,163],[177,164],[176,165],[175,165],[175,165],[174,166],[173,165],[172,165],[171,165],[166,166],[166,167],[165,168],[165,169],[164,170],[163,171],[162,171],[161,172],[166,171],[166,171],[166,170],[167,169],[167,169],[171,168],[182,169],[183,170],[184,172],[184,173],[183,173],[182,174],[180,173],[179,173],[176,175],[174,176],[173,177],[173,177],[174,178],[174,179],[175,179],[181,179],[183,180],[183,178],[183,177],[183,176],[184,176],[184,177],[185,179],[186,181],[187,182],[201,184],[210,181],[231,179],[233,180],[232,183],[232,184],[232,185],[232,185],[231,186],[229,186],[228,186],[229,189],[229,190],[230,193],[231,198],[230,202],[229,206],[227,208],[222,209],[221,211],[220,211],[218,211],[218,211],[217,212],[216,213],[216,213],[214,214],[210,214],[209,214],[207,215],[205,218],[201,223],[201,224],[201,227],[201,231],[199,232],[194,231],[189,229],[187,230],[180,237],[177,238],[163,241],[160,243],[160,243],[159,244],[158,245],[158,245],[156,247],[154,250],[151,251],[150,250],[147,249],[146,249],[143,249],[143,249],[142,247],[140,247],[138,247],[136,246],[123,241],[121,241],[121,241],[119,242],[117,241],[108,244],[97,244],[86,248],[85,248],[85,248],[84,247],[83,247],[83,248],[83,251],[83,252],[82,252],[80,252],[74,248],[74,247],[74,246],[75,245],[77,244],[77,244],[76,243],[75,242],[74,241],[74,242],[73,242],[72,242],[73,241],[72,240],[72,240],[70,239],[68,239],[67,239],[66,240],[65,242],[65,244],[64,247],[62,247],[61,245],[61,243],[63,241],[63,240],[62,239],[62,239],[57,239],[56,240],[59,242],[59,243],[59,245],[59,246],[58,247],[57,247],[56,246],[55,245],[55,245],[54,244],[52,243],[50,241],[48,240],[47,240],[46,238],[45,237],[37,232],[36,231],[36,232],[37,233],[38,233],[39,233],[40,236],[46,242],[46,243],[46,245],[45,245],[40,246],[39,246],[40,246],[40,247],[40,247],[37,248],[35,249],[35,249],[34,249],[32,249],[30,253],[30,254],[30,254],[28,253],[27,252],[22,251],[22,251],[21,251],[19,252],[17,253],[15,254],[14,253],[11,253],[10,253],[8,253],[7,254],[7,254],[6,255],[5,256],[4,257],[4,256],[4,255],[3,254],[1,254],[-1,254],[-1,254],[-2,253],[-2,253],[-2,252],[-3,251],[-3,252],[-6,256],[-5,256],[-4,255],[-3,255],[-2,254],[-1,257],[0,258],[1,258],[2,258],[3,258],[4,259],[3,261],[4,262],[5,262],[2,265],[2,267],[1,267],[-4,267],[-6,267],[-11,265],[-23,263],[-25,262],[-27,262],[-29,263],[-30,264],[-31,266],[-31,269],[-31,270],[-29,270],[-29,272],[-30,273],[-31,275],[-31,275],[-31,271],[-33,268],[-47,257],[-58,252],[-60,252],[-64,253],[-65,253],[-67,255],[-69,255],[-72,254],[-72,255],[-74,256],[-74,256],[-75,257],[-76,257],[-77,257],[-78,257],[-79,257],[-80,257],[-82,258],[-85,259],[-86,260],[-87,261],[-88,263],[-92,265],[-94,265],[-95,265],[-96,264],[-97,262],[-98,259],[-98,259],[-98,259],[-98,258],[-99,258],[-99,258],[-99,258],[-99,259],[-99,259],[-98,260],[-97,264],[-97,266],[-98,267],[-99,268],[-100,270],[-101,273],[-102,276],[-102,278],[-101,283],[-102,283],[-104,283],[-105,284],[-105,286],[-105,287],[-104,288],[-101,288],[-101,289],[-101,291],[-101,291],[-102,291],[-102,291],[-103,292],[-103,295],[-104,295],[-105,295],[-106,294],[-107,296],[-108,297],[-110,298],[-110,299],[-111,301],[-111,303],[-112,306],[-111,308],[-112,309],[-115,310],[-116,310],[-118,310],[-119,309],[-120,309],[-121,310],[-123,308],[-127,302],[-132,298],[-133,298],[-133,298],[-135,299],[-136,299],[-136,299],[-137,301],[-137,301],[-138,301],[-139,300],[-140,299],[-140,299],[-140,298],[-141,297],[-143,296],[-143,294],[-142,292],[-145,293],[-146,292],[-146,292],[-147,291],[-147,290],[-148,289],[-148,287],[-148,286],[-147,284],[-146,283],[-147,283],[-148,283],[-149,283],[-149,283],[-149,284],[-150,284],[-150,285],[-151,285],[-151,286],[-150,286],[-150,287],[-150,289],[-151,289],[-152,290],[-155,289],[-154,291],[-150,290],[-148,292],[-151,292],[-151,293],[-150,293],[-149,293],[-149,294],[-147,294],[-147,295],[-148,295],[-149,296],[-149,296],[-148,297],[-148,298],[-150,298],[-150,296],[-151,295],[-152,294],[-158,292],[-161,293],[-166,296],[-169,297],[-180,298],[-180,298],[-180,298],[-180,299],[-181,299],[-182,295],[-182,295],[-183,296],[-183,296],[-183,296],[-185,296],[-186,297],[-187,298],[-186,299],[-186,300],[-187,300],[-187,301],[-188,302],[-188,303],[-188,303],[-188,304],[-188,305],[-188,307],[-189,307],[-189,308],[-193,308],[-194,308],[-195,310],[-196,310],[-199,311],[-200,312],[-203,318],[-204,316],[-204,312],[-205,311],[-206,312],[-206,313],[-206,314],[-207,315],[-207,316],[-207,316],[-206,318],[-206,318],[-207,318],[-208,318],[-208,319],[-208,320],[-208,321],[-209,321],[-209,322],[-211,323],[-211,323],[-210,323],[-209,324],[-209,324],[-208,324],[-208,324],[-207,324],[-207,326],[-207,326],[-207,327],[-207,329],[-209,332],[-210,332],[-211,332],[-212,332],[-213,332],[-215,335],[-215,338],[-216,338],[-216,338],[-217,337],[-219,335],[-219,334],[-220,334],[-220,332],[-220,331],[-220,330],[-220,329],[-222,326],[-223,325],[-225,324],[-229,322],[-232,321],[-234,320],[-235,319],[-236,319],[-238,320],[-239,321],[-239,322],[-239,324],[-240,326],[-241,327],[-242,327],[-245,328],[-248,329],[-250,328],[-251,324],[-251,324],[-250,324],[-250,324],[-250,323],[-250,322],[-250,322],[-250,322],[-251,320],[-251,319],[-250,318],[-250,318],[-249,316],[-249,315],[-247,314],[-242,312],[-240,311],[-237,309],[-236,309],[-234,311],[-232,312],[-231,311],[-230,309],[-230,308],[-229,307],[-229,307],[-227,307],[-224,305],[-216,297],[-214,295],[-213,295],[-213,294],[-213,293],[-213,291],[-213,289],[-212,289],[-211,289],[-211,289],[-206,286],[-206,285],[-205,284],[-205,279],[-205,277],[-205,275],[-204,274],[-203,273],[-201,273],[-201,272],[-200,271],[-199,271],[-199,272],[-199,273],[-198,274],[-198,276],[-198,275],[-198,275],[-197,275],[-196,276],[-193,276],[-192,276],[-193,275],[-194,274],[-196,273],[-198,272],[-197,271],[-197,270],[-197,269],[-197,268],[-196,268],[-191,268],[-189,267],[-188,266],[-187,264],[-186,262],[-186,260],[-186,259],[-185,259],[-184,259],[-180,255],[-179,253],[-178,251],[-177,250],[-174,247],[-172,244],[-173,234],[-172,229],[-171,228],[-171,225],[-171,225],[-171,223],[-171,221],[-171,221],[-165,221],[-164,221],[-163,222],[-162,222],[-158,223],[-157,222],[-156,222],[-151,216],[-151,216],[-150,215],[-150,214],[-149,214],[-150,213],[-150,210],[-151,209],[-151,208],[-152,207],[-152,206],[-150,206],[-150,206],[-149,204],[-149,203],[-150,202],[-151,202],[-151,201],[-145,199],[-133,198],[-131,197],[-129,196],[-124,196],[-123,196],[-121,195],[-120,195],[-111,197],[-105,197],[-97,199],[-95,201],[-94,202],[-86,201],[-81,200],[-79,199],[-74,200],[-71,199],[-70,198],[-69,199],[-70,200],[-69,201],[-68,199],[-68,198],[-68,196],[-68,196],[-68,195],[-68,194],[-68,190],[-68,188],[-69,186],[-68,187],[-67,187],[-67,187],[-67,186],[-67,184],[-66,183],[-65,182],[-65,181],[-66,180],[-64,178],[-62,179],[-60,176],[-55,170],[-54,169],[-53,168],[-51,168],[-50,167],[-48,167],[-47,165],[-41,155],[-41,154],[-40,154],[-39,154],[-39,153],[-39,152],[-38,151],[-38,150],[-38,149],[-34,145],[-31,142],[-30,141],[-27,140],[-26,139],[-26,138],[-26,136],[-27,135],[-27,137],[-28,139],[-30,139],[-31,139],[-33,140],[-34,141],[-34,142],[-35,144],[-39,147],[-40,147],[-41,148],[-45,154]],[[62,254],[63,257],[63,257],[63,257],[63,258],[63,258],[63,258],[60,259],[59,259],[57,261],[57,262],[56,262],[57,265],[56,266],[56,266],[49,269],[46,268],[37,262],[37,261],[35,259],[34,259],[31,259],[30,260],[29,260],[31,257],[33,255],[39,252],[39,252],[39,253],[39,254],[41,253],[42,252],[44,249],[46,248],[48,248],[58,252],[60,252],[60,252],[61,253],[61,253],[61,254],[61,254],[61,254],[62,254],[62,254]],[[70,244],[70,244],[71,245],[71,246],[72,246],[72,247],[66,246],[66,245],[68,245],[69,241],[70,241],[71,242],[71,243],[71,243],[70,244]],[[197,177],[198,178],[199,180],[198,181],[197,182],[189,181],[188,181],[186,179],[185,178],[185,177],[186,174],[186,173],[187,173],[195,176],[196,176],[197,177]],[[-174,-30],[-174,-30],[-173,-29],[-173,-28],[-173,-27],[-174,-27],[-175,-27],[-176,-28],[-177,-31],[-178,-31],[-179,-32],[-181,-31],[-181,-32],[-182,-34],[-182,-34],[-180,-36],[-180,-36],[-179,-36],[-178,-36],[-177,-35],[-176,-34],[-175,-33],[-174,-32],[-174,-30]],[[-142,-34],[-140,-35],[-139,-34],[-138,-34],[-139,-32],[-142,-28],[-143,-27],[-145,-27],[-147,-26],[-148,-24],[-150,-23],[-150,-23],[-150,-22],[-150,-22],[-150,-21],[-150,-20],[-150,-20],[-151,-20],[-153,-19],[-154,-17],[-158,-15],[-159,-14],[-160,-15],[-162,-15],[-162,-15],[-162,-15],[-163,-15],[-163,-15],[-163,-15],[-163,-16],[-163,-17],[-163,-18],[-162,-18],[-162,-19],[-161,-20],[-162,-21],[-163,-20],[-164,-18],[-165,-18],[-166,-18],[-168,-20],[-168,-20],[-168,-20],[-169,-20],[-169,-20],[-169,-21],[-169,-22],[-169,-22],[-169,-23],[-169,-23],[-170,-25],[-173,-29],[-174,-31],[-174,-31],[-173,-33],[-173,-34],[-173,-37],[-173,-40],[-173,-42],[-174,-44],[-173,-45],[-164,-47],[-163,-47],[-158,-47],[-157,-47],[-155,-45],[-154,-45],[-154,-43],[-153,-42],[-153,-41],[-153,-41],[-152,-40],[-151,-40],[-151,-40],[-151,-39],[-151,-38],[-151,-38],[-151,-38],[-151,-37],[-150,-36],[-149,-35],[-149,-34],[-149,-33],[-148,-33],[-147,-33],[-146,-34],[-145,-34],[-144,-34],[-144,-35],[-143,-35],[-143,-35],[-142,-35],[-142,-34]],[[-286,-257],[-283,-257],[-282,-256],[-282,-255],[-282,-254],[-283,-252],[-284,-252],[-283,-253],[-283,-253],[-283,-253],[-283,-254],[-285,-255],[-286,-255],[-288,-255],[-290,-255],[-289,-256],[-288,-257],[-287,-257],[-286,-257]],[[-208,-279],[-209,-278],[-209,-277],[-208,-275],[-208,-273],[-209,-272],[-211,-271],[-214,-271],[-217,-271],[-221,-272],[-223,-274],[-226,-276],[-226,-277],[-226,-278],[-227,-281],[-227,-281],[-227,-282],[-227,-282],[-227,-283],[-226,-283],[-226,-284],[-228,-286],[-229,-288],[-230,-291],[-229,-294],[-228,-297],[-227,-299],[-225,-301],[-222,-301],[-223,-302],[-223,-302],[-223,-303],[-221,-303],[-221,-303],[-216,-301],[-215,-300],[-214,-298],[-213,-295],[-211,-290],[-212,-288],[-209,-285],[-209,-283],[-210,-283],[-211,-282],[-211,-282],[-211,-281],[-210,-280],[-208,-279]],[[-205,-306],[-204,-305],[-204,-304],[-203,-303],[-204,-303],[-205,-303],[-205,-304],[-206,-306],[-211,-310],[-211,-311],[-212,-315],[-212,-316],[-215,-318],[-215,-318],[-216,-320],[-216,-322],[-216,-324],[-214,-325],[-212,-323],[-210,-321],[-209,-321],[-209,-321],[-208,-320],[-208,-318],[-207,-317],[-207,-317],[-206,-316],[-205,-315],[-205,-313],[-204,-312],[-204,-309],[-204,-308],[-204,-307],[-205,-306]],[[-272,-303],[-273,-302],[-273,-301],[-272,-300],[-272,-299],[-272,-298],[-273,-298],[-273,-297],[-274,-297],[-274,-296],[-275,-297],[-276,-295],[-278,-294],[-279,-293],[-281,-292],[-284,-293],[-285,-292],[-285,-290],[-286,-289],[-286,-289],[-288,-287],[-290,-287],[-291,-287],[-292,-290],[-292,-292],[-291,-294],[-287,-296],[-288,-300],[-289,-301],[-292,-302],[-292,-302],[-292,-304],[-290,-306],[-287,-309],[-289,-309],[-291,-310],[-293,-309],[-294,-308],[-296,-305],[-297,-303],[-299,-301],[-301,-298],[-302,-297],[-304,-297],[-304,-298],[-304,-300],[-304,-302],[-304,-302],[-304,-303],[-304,-303],[-304,-305],[-301,-309],[-303,-310],[-302,-311],[-302,-312],[-301,-313],[-301,-314],[-301,-316],[-300,-317],[-298,-318],[-294,-320],[-294,-321],[-293,-321],[-292,-321],[-292,-320],[-293,-317],[-293,-316],[-293,-314],[-292,-314],[-291,-313],[-291,-314],[-292,-316],[-290,-319],[-288,-321],[-286,-322],[-284,-324],[-283,-325],[-282,-325],[-281,-326],[-280,-326],[-280,-327],[-279,-327],[-279,-326],[-279,-326],[-278,-321],[-277,-315],[-277,-311],[-277,-310],[-276,-309],[-275,-308],[-274,-308],[-274,-308],[-274,-307],[-274,-306],[-274,-305],[-274,-304],[-274,-304],[-272,-303]],[[-284,-345],[-284,-345],[-283,-345],[-282,-345],[-282,-346],[-283,-346],[-283,-347],[-282,-347],[-280,-347],[-280,-347],[-279,-346],[-282,-343],[-282,-340],[-282,-338],[-284,-338],[-285,-337],[-287,-337],[-289,-338],[-288,-339],[-287,-340],[-287,-341],[-286,-343],[-285,-344],[-284,-345]],[[-257,-346],[-253,-349],[-251,-351],[-250,-350],[-249,-349],[-249,-347],[-249,-346],[-250,-345],[-251,-343],[-253,-342],[-256,-336],[-261,-325],[-263,-321],[-263,-321],[-265,-319],[-266,-319],[-267,-318],[-267,-314],[-268,-312],[-270,-311],[-272,-311],[-275,-312],[-276,-315],[-276,-321],[-276,-323],[-275,-324],[-274,-325],[-273,-326],[-272,-327],[-270,-328],[-265,-329],[-263,-331],[-264,-331],[-267,-330],[-269,-330],[-270,-332],[-269,-335],[-267,-337],[-265,-340],[-264,-341],[-262,-341],[-257,-346]],[[-249,-356],[-249,-355],[-248,-353],[-250,-352],[-252,-352],[-253,-351],[-253,-353],[-252,-354],[-249,-356]],[[-246,-363],[-245,-362],[-245,-362],[-245,-362],[-244,-363],[-244,-361],[-245,-360],[-245,-358],[-246,-355],[-247,-355],[-248,-358],[-247,-359],[-246,-362],[-246,-363]],[[-246,-369],[-245,-370],[-243,-369],[-242,-370],[-243,-368],[-243,-368],[-244,-367],[-243,-365],[-245,-364],[-246,-365],[-247,-367],[-246,-369]],[[-241,-380],[-238,-380],[-237,-380],[-237,-380],[-238,-378],[-239,-377],[-241,-377],[-242,-377],[-242,-378],[-242,-378],[-241,-380]],[[-281,-386],[-285,-386],[-286,-386],[-288,-387],[-288,-388],[-287,-389],[-286,-390],[-285,-390],[-284,-389],[-282,-387],[-281,-386]],[[-326,-393],[-322,-395],[-321,-395],[-320,-393],[-321,-391],[-325,-391],[-325,-389],[-326,-388],[-328,-387],[-329,-387],[-330,-385],[-330,-383],[-331,-383],[-336,-385],[-336,-386],[-337,-388],[-337,-390],[-336,-390],[-331,-391],[-330,-392],[-327,-393],[-326,-393]],[[-249,-382],[-249,-381],[-248,-380],[-247,-378],[-248,-377],[-250,-377],[-251,-378],[-251,-379],[-252,-379],[-252,-380],[-252,-380],[-253,-380],[-253,-378],[-254,-377],[-256,-375],[-256,-374],[-255,-375],[-253,-376],[-251,-376],[-250,-375],[-250,-374],[-251,-373],[-257,-369],[-260,-368],[-262,-370],[-262,-370],[-261,-371],[-260,-372],[-260,-373],[-261,-373],[-262,-373],[-263,-373],[-264,-372],[-264,-372],[-265,-371],[-265,-371],[-268,-370],[-273,-368],[-274,-366],[-275,-366],[-276,-366],[-277,-366],[-277,-367],[-278,-367],[-280,-365],[-280,-365],[-287,-365],[-287,-365],[-287,-364],[-288,-363],[-288,-363],[-289,-363],[-291,-363],[-293,-364],[-294,-366],[-295,-367],[-295,-369],[-295,-371],[-293,-372],[-291,-372],[-290,-372],[-289,-371],[-288,-369],[-287,-368],[-286,-369],[-286,-370],[-286,-370],[-287,-370],[-287,-370],[-287,-371],[-286,-371],[-283,-370],[-282,-371],[-281,-372],[-276,-373],[-273,-375],[-272,-376],[-272,-377],[-274,-376],[-278,-374],[-281,-373],[-282,-374],[-284,-375],[-284,-376],[-284,-377],[-283,-378],[-282,-378],[-282,-378],[-281,-379],[-280,-381],[-280,-382],[-280,-383],[-279,-383],[-278,-384],[-276,-383],[-272,-385],[-271,-386],[-271,-387],[-271,-388],[-271,-389],[-272,-390],[-276,-388],[-277,-387],[-278,-387],[-278,-387],[-279,-386],[-280,-387],[-281,-389],[-281,-390],[-282,-391],[-284,-392],[-290,-393],[-291,-393],[-292,-394],[-293,-395],[-290,-397],[-291,-398],[-292,-400],[-292,-401],[-290,-401],[-289,-402],[-288,-403],[-287,-402],[-287,-401],[-286,-401],[-285,-402],[-285,-404],[-283,-405],[-281,-406],[-278,-406],[-278,-406],[-274,-405],[-274,-404],[-275,-403],[-275,-403],[-273,-402],[-271,-400],[-268,-394],[-268,-393],[-268,-393],[-268,-392],[-267,-392],[-260,-392],[-260,-391],[-259,-391],[-259,-390],[-258,-391],[-257,-391],[-256,-391],[-256,-391],[-255,-389],[-254,-388],[-253,-388],[-252,-388],[-252,-388],[-251,-387],[-250,-386],[-249,-385],[-249,-384],[-248,-384],[-247,-384],[-247,-383],[-247,-381],[-248,-382],[-248,-382],[-249,-382]],[[-301,-409],[-302,-408],[-303,-406],[-304,-405],[-304,-404],[-305,-404],[-305,-403],[-306,-403],[-309,-400],[-312,-398],[-313,-397],[-315,-398],[-316,-398],[-316,-397],[-316,-396],[-317,-396],[-317,-398],[-318,-399],[-316,-399],[-314,-401],[-311,-405],[-310,-406],[-308,-408],[-307,-408],[-305,-410],[-304,-410],[-302,-410],[-301,-410],[-301,-409]],[[-365,-446],[-364,-445],[-364,-444],[-364,-443],[-363,-443],[-365,-443],[-366,-443],[-366,-442],[-367,-441],[-367,-441],[-368,-441],[-368,-440],[-368,-439],[-369,-438],[-370,-438],[-375,-439],[-376,-440],[-376,-441],[-375,-442],[-374,-442],[-373,-443],[-373,-444],[-373,-445],[-373,-446],[-372,-447],[-370,-447],[-369,-448],[-368,-451],[-368,-451],[-368,-451],[-367,-451],[-367,-450],[-367,-450],[-366,-450],[-366,-450],[-367,-448],[-367,-447],[-365,-446],[-365,-446]],[[-292,-451],[-289,-449],[-287,-448],[-289,-447],[-289,-446],[-287,-446],[-288,-442],[-289,-440],[-291,-439],[-294,-438],[-295,-439],[-296,-442],[-297,-442],[-298,-443],[-300,-445],[-301,-445],[-297,-449],[-295,-451],[-292,-451]],[[-311,-451],[-310,-451],[-308,-453],[-307,-453],[-306,-452],[-304,-452],[-304,-451],[-305,-450],[-307,-450],[-310,-450],[-311,-451]],[[-268,-476],[-269,-477],[-271,-479],[-271,-480],[-270,-481],[-267,-481],[-266,-479],[-265,-477],[-268,-476]],[[-354,-481],[-354,-480],[-353,-479],[-352,-479],[-351,-479],[-352,-477],[-352,-477],[-353,-476],[-354,-475],[-354,-474],[-355,-472],[-355,-471],[-357,-471],[-362,-472],[-362,-471],[-358,-470],[-356,-469],[-356,-467],[-355,-465],[-356,-463],[-356,-461],[-357,-462],[-359,-462],[-361,-462],[-361,-461],[-360,-461],[-358,-461],[-357,-461],[-356,-460],[-355,-459],[-354,-458],[-353,-458],[-353,-457],[-354,-456],[-360,-457],[-362,-456],[-364,-458],[-364,-459],[-366,-465],[-366,-467],[-366,-468],[-366,-469],[-367,-470],[-368,-471],[-369,-471],[-368,-472],[-367,-473],[-367,-475],[-366,-476],[-366,-477],[-366,-478],[-365,-478],[-364,-479],[-365,-483],[-367,-488],[-366,-489],[-363,-490],[-362,-490],[-356,-486],[-356,-486],[-357,-486],[-358,-486],[-358,-486],[-357,-485],[-355,-484],[-353,-483],[-353,-483],[-355,-482],[-356,-482],[-358,-483],[-360,-485],[-362,-487],[-363,-488],[-365,-487],[-364,-487],[-364,-486],[-363,-486],[-363,-485],[-363,-484],[-363,-484],[-362,-484],[-361,-484],[-360,-483],[-359,-483],[-359,-482],[-358,-481],[-356,-481],[-354,-481]],[[-356,-498],[-356,-498],[-356,-498],[-356,-498],[-356,-498],[-356,-497],[-355,-497],[-355,-498],[-354,-498],[-354,-498],[-352,-496],[-352,-496],[-353,-496],[-355,-495],[-356,-495],[-355,-494],[-355,-493],[-353,-493],[-352,-493],[-352,-492],[-352,-491],[-358,-490],[-360,-490],[-365,-493],[-366,-494],[-365,-496],[-364,-498],[-363,-499],[-361,-499],[-361,-499],[-360,-498],[-359,-499],[-358,-499],[-358,-499],[-357,-498],[-357,-498],[-356,-498]],[[-275,-483],[-275,-484],[-276,-486],[-275,-493],[-275,-495],[-273,-496],[-272,-496],[-272,-497],[-272,-498],[-272,-498],[-273,-499],[-272,-500],[-271,-500],[-270,-499],[-270,-500],[-271,-502],[-270,-501],[-270,-501],[-270,-501],[-269,-500],[-270,-498],[-271,-495],[-272,-491],[-272,-488],[-271,-487],[-270,-485],[-270,-483],[-271,-483],[-272,-482],[-273,-481],[-274,-481],[-275,-482],[-275,-483],[-275,-483],[-275,-483]],[[-268,-502],[-269,-503],[-270,-504],[-270,-506],[-269,-507],[-269,-507],[-269,-507],[-269,-508],[-269,-508],[-268,-509],[-268,-509],[-267,-508],[-268,-504],[-268,-502]],[[-347,-517],[-346,-517],[-344,-517],[-343,-517],[-342,-515],[-343,-515],[-344,-513],[-345,-512],[-346,-512],[-346,-513],[-347,-514],[-347,-515],[-348,-515],[-350,-516],[-353,-516],[-353,-515],[-352,-515],[-351,-515],[-351,-515],[-352,-514],[-352,-513],[-350,-513],[-349,-513],[-349,-511],[-348,-510],[-347,-510],[-345,-511],[-346,-508],[-348,-507],[-352,-507],[-353,-507],[-354,-506],[-354,-506],[-354,-507],[-355,-508],[-355,-508],[-356,-508],[-359,-506],[-359,-505],[-354,-505],[-350,-506],[-349,-506],[-348,-506],[-347,-505],[-347,-505],[-347,-504],[-349,-502],[-351,-502],[-353,-502],[-354,-501],[-355,-502],[-357,-501],[-359,-502],[-359,-502],[-360,-502],[-360,-504],[-361,-504],[-361,-505],[-361,-505],[-361,-505],[-360,-506],[-362,-506],[-366,-509],[-368,-509],[-368,-508],[-369,-508],[-369,-508],[-370,-508],[-371,-508],[-372,-509],[-375,-511],[-375,-511],[-373,-512],[-372,-514],[-371,-517],[-370,-518],[-369,-518],[-364,-518],[-364,-518],[-365,-518],[-366,-517],[-365,-515],[-363,-517],[-361,-520],[-359,-521],[-359,-521],[-360,-520],[-360,-520],[-360,-518],[-357,-517],[-355,-517],[-355,-518],[-356,-518],[-357,-518],[-355,-519],[-352,-521],[-350,-521],[-349,-520],[-349,-519],[-350,-518],[-351,-518],[-350,-517],[-348,-518],[-347,-517]],[[-309,-483],[-310,-482],[-316,-484],[-317,-485],[-319,-487],[-319,-488],[-320,-491],[-323,-493],[-323,-496],[-319,-496],[-320,-497],[-321,-498],[-321,-499],[-320,-500],[-319,-502],[-319,-502],[-318,-502],[-315,-497],[-314,-496],[-314,-495],[-312,-494],[-311,-494],[-312,-496],[-312,-496],[-312,-496],[-311,-497],[-311,-497],[-312,-498],[-312,-498],[-312,-499],[-313,-500],[-313,-500],[-313,-501],[-312,-501],[-312,-501],[-312,-502],[-311,-502],[-309,-501],[-309,-503],[-311,-505],[-313,-506],[-315,-506],[-314,-507],[-313,-509],[-313,-511],[-314,-511],[-314,-512],[-312,-512],[-311,-511],[-311,-510],[-309,-510],[-309,-509],[-309,-508],[-309,-507],[-308,-506],[-307,-506],[-304,-504],[-304,-504],[-303,-503],[-302,-502],[-301,-502],[-300,-502],[-299,-502],[-300,-499],[-300,-499],[-298,-501],[-297,-503],[-297,-502],[-291,-496],[-291,-497],[-292,-497],[-292,-498],[-292,-498],[-292,-500],[-293,-501],[-296,-504],[-297,-506],[-296,-507],[-296,-508],[-295,-511],[-296,-511],[-296,-511],[-297,-511],[-297,-511],[-297,-513],[-298,-514],[-298,-515],[-298,-515],[-298,-517],[-298,-517],[-298,-517],[-295,-519],[-295,-519],[-294,-520],[-294,-522],[-293,-523],[-292,-522],[-292,-522],[-292,-523],[-291,-523],[-291,-522],[-290,-521],[-289,-520],[-288,-519],[-286,-517],[-286,-516],[-283,-514],[-282,-512],[-281,-511],[-281,-510],[-280,-503],[-280,-499],[-279,-498],[-280,-496],[-280,-494],[-280,-492],[-281,-491],[-282,-490],[-283,-489],[-282,-489],[-281,-490],[-280,-490],[-279,-490],[-278,-489],[-279,-488],[-279,-487],[-280,-486],[-280,-485],[-279,-483],[-278,-483],[-277,-482],[-278,-481],[-280,-480],[-281,-479],[-275,-479],[-273,-479],[-273,-478],[-274,-477],[-276,-476],[-276,-476],[-274,-476],[-272,-477],[-271,-477],[-269,-475],[-269,-475],[-268,-475],[-266,-475],[-265,-474],[-265,-473],[-264,-472],[-264,-472],[-263,-472],[-262,-472],[-262,-473],[-261,-473],[-259,-473],[-257,-475],[-255,-476],[-253,-476],[-252,-474],[-247,-474],[-248,-471],[-248,-471],[-247,-470],[-248,-468],[-248,-468],[-250,-466],[-252,-464],[-253,-464],[-256,-463],[-256,-463],[-256,-460],[-257,-459],[-258,-458],[-260,-457],[-260,-456],[-261,-455],[-265,-450],[-266,-449],[-267,-449],[-271,-448],[-272,-448],[-272,-450],[-272,-452],[-270,-454],[-271,-455],[-271,-456],[-270,-456],[-270,-456],[-270,-457],[-270,-458],[-269,-458],[-268,-461],[-267,-461],[-266,-462],[-260,-465],[-260,-466],[-262,-465],[-264,-464],[-269,-464],[-270,-464],[-270,-465],[-270,-466],[-270,-467],[-272,-469],[-273,-470],[-273,-470],[-273,-469],[-273,-468],[-272,-467],[-273,-465],[-273,-464],[-274,-464],[-273,-463],[-274,-462],[-275,-461],[-275,-459],[-276,-459],[-277,-460],[-278,-462],[-278,-464],[-278,-466],[-279,-466],[-279,-466],[-279,-466],[-280,-466],[-280,-466],[-281,-467],[-282,-467],[-282,-467],[-282,-467],[-281,-466],[-282,-465],[-292,-463],[-292,-464],[-291,-464],[-289,-467],[-289,-467],[-290,-467],[-292,-467],[-293,-466],[-294,-466],[-295,-468],[-296,-470],[-295,-470],[-295,-470],[-294,-471],[-294,-472],[-297,-472],[-298,-472],[-301,-476],[-301,-476],[-302,-477],[-302,-478],[-302,-478],[-303,-478],[-303,-479],[-303,-479],[-300,-481],[-299,-482],[-297,-482],[-296,-481],[-295,-479],[-293,-478],[-291,-478],[-292,-479],[-297,-483],[-297,-484],[-298,-484],[-299,-484],[-299,-484],[-301,-483],[-302,-483],[-301,-484],[-301,-485],[-301,-485],[-303,-486],[-302,-486],[-302,-486],[-302,-486],[-302,-487],[-303,-487],[-303,-488],[-303,-489],[-304,-489],[-305,-488],[-306,-487],[-305,-488],[-305,-489],[-306,-490],[-306,-491],[-307,-490],[-308,-489],[-308,-489],[-309,-488],[-309,-487],[-308,-485],[-309,-483]],[[-353,-524],[-350,-526],[-349,-527],[-348,-526],[-349,-524],[-351,-524],[-353,-524]],[[-448,-537],[-447,-537],[-444,-536],[-443,-536],[-444,-535],[-446,-534],[-447,-535],[-448,-537]],[[-341,-545],[-341,-544],[-342,-543],[-342,-543],[-343,-543],[-343,-544],[-343,-544],[-343,-544],[-343,-544],[-341,-547],[-339,-547],[-338,-547],[-338,-544],[-339,-544],[-341,-545]],[[-329,-580],[-329,-580],[-329,-580],[-329,-581],[-329,-581],[-330,-582],[-330,-584],[-330,-585],[-329,-584],[-326,-582],[-326,-582],[-325,-582],[-325,-581],[-324,-580],[-324,-579],[-329,-579],[-329,-580]],[[-335,-527],[-336,-526],[-337,-527],[-340,-530],[-341,-530],[-345,-535],[-346,-535],[-346,-536],[-346,-537],[-346,-538],[-345,-538],[-345,-538],[-344,-537],[-344,-537],[-343,-535],[-338,-540],[-337,-541],[-335,-541],[-332,-541],[-335,-544],[-335,-544],[-332,-546],[-330,-546],[-328,-546],[-327,-545],[-327,-546],[-328,-546],[-329,-547],[-329,-547],[-329,-547],[-328,-548],[-327,-548],[-327,-549],[-331,-549],[-332,-549],[-334,-551],[-335,-551],[-339,-551],[-340,-552],[-341,-553],[-342,-553],[-342,-553],[-346,-555],[-345,-556],[-344,-557],[-343,-557],[-342,-557],[-342,-558],[-342,-558],[-342,-558],[-342,-558],[-342,-559],[-340,-559],[-338,-560],[-334,-562],[-340,-560],[-342,-560],[-342,-561],[-341,-562],[-340,-562],[-340,-562],[-340,-562],[-342,-562],[-341,-563],[-340,-563],[-340,-564],[-340,-565],[-343,-563],[-343,-563],[-345,-567],[-346,-567],[-345,-568],[-346,-569],[-346,-569],[-347,-570],[-346,-571],[-346,-572],[-346,-573],[-345,-573],[-345,-574],[-345,-574],[-344,-575],[-345,-575],[-345,-575],[-346,-576],[-346,-576],[-341,-577],[-339,-577],[-341,-578],[-342,-578],[-342,-580],[-342,-581],[-341,-582],[-340,-583],[-339,-583],[-336,-581],[-336,-581],[-335,-582],[-332,-580],[-332,-579],[-334,-579],[-333,-578],[-332,-576],[-331,-575],[-331,-573],[-330,-571],[-329,-569],[-329,-568],[-329,-569],[-329,-569],[-329,-571],[-329,-572],[-330,-574],[-330,-575],[-330,-575],[-329,-576],[-329,-577],[-329,-577],[-326,-578],[-326,-578],[-324,-578],[-323,-578],[-321,-576],[-320,-575],[-318,-577],[-320,-578],[-321,-579],[-321,-579],[-321,-581],[-322,-582],[-322,-582],[-323,-581],[-323,-582],[-324,-582],[-324,-583],[-324,-583],[-325,-584],[-325,-585],[-325,-585],[-325,-586],[-325,-586],[-324,-586],[-324,-586],[-324,-587],[-325,-587],[-325,-588],[-326,-588],[-320,-592],[-319,-594],[-318,-593],[-317,-594],[-317,-594],[-316,-595],[-314,-595],[-312,-595],[-308,-597],[-307,-597],[-306,-599],[-294,-607],[-290,-611],[-288,-613],[-287,-613],[-285,-611],[-284,-609],[-283,-607],[-283,-606],[-282,-604],[-282,-603],[-283,-602],[-283,-601],[-285,-597],[-284,-596],[-284,-596],[-283,-595],[-282,-595],[-282,-595],[-283,-594],[-286,-592],[-287,-591],[-287,-590],[-287,-589],[-288,-589],[-288,-588],[-289,-588],[-290,-587],[-292,-586],[-292,-585],[-292,-584],[-292,-583],[-293,-583],[-293,-582],[-295,-582],[-294,-581],[-291,-580],[-289,-580],[-287,-581],[-284,-584],[-283,-584],[-281,-585],[-281,-585],[-281,-584],[-281,-583],[-281,-583],[-281,-583],[-281,-582],[-282,-582],[-282,-581],[-281,-580],[-283,-579],[-284,-579],[-284,-578],[-285,-577],[-285,-577],[-286,-576],[-287,-577],[-289,-578],[-290,-578],[-293,-578],[-294,-578],[-296,-579],[-297,-579],[-296,-575],[-295,-574],[-296,-574],[-296,-573],[-296,-573],[-296,-572],[-297,-571],[-300,-570],[-302,-568],[-304,-567],[-304,-567],[-305,-568],[-306,-568],[-308,-566],[-311,-565],[-312,-566],[-312,-565],[-310,-565],[-301,-567],[-299,-568],[-298,-568],[-297,-567],[-296,-566],[-296,-565],[-296,-563],[-296,-563],[-295,-562],[-296,-562],[-296,-561],[-297,-561],[-297,-561],[-297,-561],[-296,-560],[-295,-560],[-294,-560],[-295,-559],[-296,-558],[-297,-557],[-299,-556],[-305,-557],[-307,-558],[-307,-558],[-308,-557],[-307,-557],[-306,-556],[-305,-555],[-302,-555],[-301,-553],[-301,-553],[-302,-552],[-303,-550],[-304,-550],[-305,-549],[-306,-549],[-306,-549],[-308,-550],[-308,-549],[-307,-549],[-307,-548],[-307,-548],[-307,-547],[-308,-547],[-310,-547],[-311,-548],[-311,-549],[-312,-550],[-312,-551],[-313,-551],[-313,-551],[-313,-549],[-312,-548],[-312,-547],[-312,-547],[-314,-548],[-315,-548],[-315,-549],[-316,-550],[-318,-553],[-318,-555],[-318,-556],[-317,-559],[-315,-561],[-313,-562],[-310,-562],[-310,-562],[-317,-562],[-317,-562],[-317,-561],[-319,-559],[-321,-557],[-322,-556],[-321,-555],[-320,-552],[-319,-551],[-318,-551],[-317,-550],[-317,-549],[-316,-548],[-316,-548],[-317,-548],[-317,-547],[-317,-547],[-317,-547],[-316,-546],[-316,-546],[-316,-546],[-315,-545],[-315,-543],[-321,-544],[-323,-545],[-324,-545],[-324,-544],[-324,-543],[-325,-543],[-324,-542],[-323,-542],[-322,-541],[-320,-539],[-320,-538],[-321,-537],[-321,-537],[-323,-536],[-324,-537],[-324,-536],[-323,-536],[-323,-535],[-325,-535],[-328,-537],[-329,-537],[-328,-536],[-328,-536],[-327,-535],[-328,-534],[-329,-533],[-330,-532],[-330,-532],[-330,-531],[-329,-531],[-331,-530],[-335,-527]],[[-64,-649],[-61,-649],[-60,-649],[-60,-647],[-62,-646],[-62,-646],[-62,-645],[-62,-644],[-62,-643],[-63,-643],[-62,-641],[-62,-639],[-62,-638],[-64,-637],[-67,-640],[-67,-641],[-66,-642],[-67,-643],[-69,-646],[-68,-646],[-67,-646],[-66,-646],[-65,-646],[-65,-647],[-70,-647],[-70,-648],[-67,-649],[-64,-649]],[[-84,-644],[-82,-644],[-78,-646],[-77,-646],[-78,-643],[-82,-643],[-88,-643],[-88,-643],[-89,-646],[-90,-647],[-90,-648],[-91,-648],[-92,-649],[-93,-651],[-93,-652],[-93,-652],[-93,-652],[-93,-653],[-94,-653],[-94,-653],[-95,-653],[-95,-653],[-96,-653],[-97,-653],[-97,-654],[-96,-657],[-96,-657],[-94,-658],[-91,-659],[-90,-659],[-89,-659],[-87,-657],[-86,-656],[-84,-656],[-81,-651],[-82,-650],[-82,-649],[-81,-649],[-80,-649],[-79,-648],[-79,-647],[-81,-647],[-82,-647],[-84,-646],[-84,-644]],[[-49,-664],[-48,-663],[-48,-663],[-48,-661],[-48,-660],[-48,-659],[-50,-658],[-52,-658],[-53,-657],[-55,-655],[-56,-654],[-57,-654],[-62,-656],[-63,-657],[-63,-658],[-66,-662],[-66,-663],[-67,-663],[-68,-662],[-69,-661],[-70,-661],[-71,-660],[-72,-660],[-72,-661],[-73,-661],[-72,-659],[-74,-659],[-75,-659],[-76,-658],[-77,-658],[-81,-658],[-83,-659],[-84,-662],[-84,-664],[-83,-666],[-82,-668],[-82,-668],[-82,-669],[-83,-670],[-83,-671],[-83,-671],[-84,-671],[-84,-671],[-84,-670],[-84,-669],[-84,-668],[-85,-669],[-85,-669],[-86,-669],[-86,-668],[-86,-668],[-85,-667],[-85,-666],[-85,-666],[-85,-665],[-86,-664],[-87,-662],[-87,-662],[-89,-662],[-91,-665],[-92,-669],[-91,-672],[-91,-673],[-91,-678],[-89,-681],[-86,-683],[-83,-684],[-80,-684],[-78,-683],[-76,-681],[-75,-681],[-74,-681],[-73,-681],[-73,-681],[-72,-680],[-71,-679],[-72,-679],[-72,-678],[-71,-677],[-67,-675],[-68,-675],[-68,-675],[-68,-675],[-68,-674],[-68,-674],[-67,-674],[-71,-672],[-72,-673],[-72,-671],[-74,-669],[-75,-668],[-77,-668],[-75,-667],[-74,-667],[-72,-666],[-71,-667],[-70,-668],[-68,-669],[-66,-667],[-65,-667],[-64,-668],[-63,-668],[-62,-668],[-61,-667],[-61,-666],[-59,-667],[-60,-666],[-60,-665],[-60,-665],[-58,-664],[-57,-665],[-56,-666],[-55,-666],[-53,-666],[-53,-666],[-52,-665],[-53,-664],[-56,-663],[-57,-662],[-56,-660],[-55,-659],[-54,-659],[-52,-659],[-53,-662],[-54,-662],[-53,-662],[-50,-664],[-49,-664]],[[-37,-681],[-37,-679],[-37,-679],[-35,-678],[-36,-676],[-39,-676],[-40,-675],[-41,-678],[-42,-679],[-43,-679],[-44,-678],[-44,-677],[-45,-676],[-46,-677],[-45,-679],[-44,-680],[-43,-680],[-42,-680],[-42,-681],[-42,-682],[-44,-684],[-45,-684],[-42,-685],[-41,-685],[-41,-684],[-42,-684],[-42,-684],[-40,-684],[-39,-684],[-38,-683],[-39,-683],[-40,-683],[-40,-682],[-39,-681],[-39,-680],[-38,-681],[-36,-681],[-36,-681],[-36,-681],[-36,-681],[-37,-681]],[[-68,-681],[-70,-682],[-72,-682],[-74,-683],[-75,-685],[-76,-687],[-75,-688],[-73,-689],[-71,-689],[-71,-689],[-71,-688],[-70,-688],[-70,-688],[-70,-687],[-69,-687],[-66,-688],[-65,-688],[-64,-688],[-64,-687],[-64,-687],[-65,-687],[-65,-687],[-66,-685],[-66,-684],[-66,-682],[-68,-681]],[[-56,-689],[-55,-688],[-55,-688],[-54,-689],[-53,-689],[-53,-689],[-53,-691],[-53,-692],[-54,-694],[-53,-695],[-53,-695],[-51,-695],[-51,-694],[-52,-694],[-52,-694],[-51,-694],[-50,-694],[-50,-693],[-49,-692],[-50,-691],[-51,-689],[-51,-689],[-51,-687],[-51,-685],[-51,-685],[-50,-684],[-50,-684],[-52,-683],[-53,-683],[-53,-683],[-54,-685],[-54,-686],[-55,-687],[-56,-687],[-56,-689]],[[-30,-700],[-29,-702],[-28,-703],[-27,-702],[-27,-700],[-27,-699],[-30,-699],[-31,-698],[-32,-697],[-32,-696],[-34,-694],[-34,-693],[-35,-693],[-35,-695],[-36,-695],[-39,-692],[-39,-693],[-38,-694],[-38,-694],[-40,-694],[-40,-694],[-41,-694],[-43,-691],[-45,-690],[-46,-691],[-46,-689],[-46,-688],[-47,-689],[-47,-690],[-47,-691],[-46,-692],[-45,-692],[-45,-693],[-44,-694],[-43,-695],[-42,-696],[-41,-696],[-41,-696],[-40,-697],[-40,-698],[-40,-699],[-41,-700],[-40,-700],[-37,-701],[-35,-701],[-35,-700],[-36,-700],[-37,-699],[-39,-697],[-38,-697],[-38,-697],[-38,-697],[-37,-697],[-35,-698],[-33,-699],[-32,-700],[-31,-699],[-30,-700]],[[-71,-703],[-72,-703],[-72,-703],[-73,-703],[-73,-704],[-71,-704],[-69,-704],[-68,-704],[-66,-707],[-65,-707],[-64,-707],[-64,-706],[-64,-706],[-64,-706],[-64,-706],[-65,-705],[-65,-704],[-65,-703],[-66,-703],[-67,-703],[-67,-703],[-61,-701],[-61,-701],[-59,-698],[-59,-697],[-58,-697],[-57,-697],[-57,-697],[-56,-696],[-56,-695],[-57,-695],[-58,-695],[-60,-693],[-60,-694],[-60,-695],[-59,-695],[-59,-696],[-62,-699],[-64,-700],[-66,-700],[-66,-699],[-66,-699],[-65,-697],[-66,-698],[-66,-697],[-67,-697],[-67,-697],[-68,-697],[-69,-698],[-69,-698],[-70,-701],[-70,-701],[-70,-702],[-71,-703]],[[24,-726],[24,-728],[25,-729],[27,-729],[28,-729],[28,-729],[28,-729],[28,-729],[28,-729],[27,-728],[26,-728],[26,-727],[27,-727],[27,-726],[26,-726],[25,-725],[24,-724],[24,-726]],[[82,-847],[83,-847],[84,-846],[84,-845],[84,-844],[82,-842],[80,-843],[78,-844],[76,-844],[76,-843],[77,-843],[77,-842],[77,-842],[77,-841],[75,-842],[74,-844],[72,-847],[72,-848],[80,-848],[80,-848],[80,-847],[80,-846],[81,-846],[81,-846],[82,-846],[82,-847],[82,-847]],[[61,-825],[62,-827],[63,-828],[64,-828],[65,-828],[64,-827],[60,-822],[59,-821],[59,-820],[60,-820],[60,-820],[61,-822],[61,-822],[62,-822],[63,-822],[63,-821],[63,-821],[63,-819],[63,-818],[62,-818],[57,-817],[56,-817],[57,-816],[61,-815],[63,-814],[59,-811],[59,-811],[58,-811],[58,-810],[58,-809],[59,-809],[59,-809],[59,-809],[60,-809],[60,-809],[61,-809],[62,-809],[59,-806],[58,-806],[56,-806],[56,-808],[55,-809],[55,-809],[54,-808],[54,-807],[55,-807],[55,-806],[55,-806],[54,-806],[54,-805],[53,-805],[53,-804],[55,-804],[55,-803],[55,-803],[54,-801],[55,-803],[56,-803],[57,-803],[55,-800],[55,-798],[56,-799],[57,-800],[58,-799],[57,-797],[59,-796],[59,-795],[57,-795],[57,-794],[58,-794],[58,-793],[57,-794],[56,-794],[55,-793],[54,-793],[55,-792],[55,-791],[54,-790],[54,-790],[53,-790],[53,-790],[54,-790],[55,-789],[54,-788],[55,-786],[56,-785],[56,-785],[56,-783],[55,-783],[54,-782],[53,-783],[53,-781],[55,-778],[54,-777],[53,-777],[51,-778],[51,-776],[51,-773],[50,-771],[50,-770],[49,-770],[49,-771],[50,-769],[50,-768],[50,-767],[49,-765],[50,-764],[50,-764],[50,-763],[49,-762],[49,-763],[48,-764],[47,-763],[47,-763],[46,-764],[47,-765],[47,-766],[46,-767],[44,-766],[43,-767],[42,-768],[43,-770],[43,-771],[44,-772],[44,-773],[45,-773],[46,-773],[46,-774],[45,-775],[44,-775],[44,-776],[46,-776],[45,-778],[46,-780],[47,-781],[48,-787],[49,-789],[50,-791],[50,-794],[49,-795],[49,-794],[48,-795],[48,-796],[48,-796],[48,-797],[49,-799],[49,-799],[48,-798],[47,-798],[47,-798],[46,-798],[47,-799],[48,-802],[48,-803],[49,-804],[50,-805],[50,-806],[48,-806],[47,-805],[45,-801],[44,-804],[43,-806],[42,-807],[40,-807],[40,-806],[41,-806],[42,-805],[43,-803],[44,-802],[43,-800],[42,-801],[42,-802],[41,-802],[41,-800],[40,-798],[40,-798],[39,-800],[38,-799],[38,-798],[38,-797],[37,-796],[37,-796],[34,-797],[34,-798],[33,-799],[32,-799],[32,-800],[32,-800],[32,-801],[33,-802],[35,-802],[36,-803],[35,-803],[34,-805],[33,-805],[33,-803],[32,-802],[31,-802],[31,-803],[31,-804],[30,-804],[28,-803],[26,-802],[25,-803],[25,-803],[25,-803],[25,-804],[24,-804],[23,-804],[22,-805],[22,-808],[21,-810],[21,-811],[22,-812],[23,-812],[24,-813],[26,-813],[27,-813],[28,-813],[29,-812],[29,-811],[31,-811],[30,-812],[32,-812],[32,-812],[32,-812],[32,-813],[35,-814],[36,-813],[36,-809],[36,-809],[37,-810],[37,-810],[37,-811],[37,-812],[37,-812],[38,-812],[38,-813],[37,-814],[39,-815],[41,-814],[42,-813],[43,-810],[44,-811],[45,-812],[43,-814],[44,-817],[45,-817],[45,-816],[46,-816],[45,-818],[47,-818],[50,-818],[48,-819],[46,-819],[45,-820],[44,-822],[43,-821],[42,-821],[42,-821],[41,-822],[41,-823],[41,-824],[42,-825],[42,-825],[40,-825],[39,-826],[38,-826],[38,-828],[38,-830],[37,-833],[37,-831],[36,-830],[35,-829],[34,-830],[34,-831],[34,-832],[35,-832],[34,-832],[33,-832],[32,-832],[31,-833],[30,-832],[29,-831],[27,-832],[26,-832],[27,-833],[27,-835],[28,-835],[30,-835],[30,-835],[30,-836],[30,-837],[30,-838],[31,-838],[31,-839],[32,-840],[33,-840],[34,-839],[35,-837],[37,-835],[39,-834],[42,-835],[41,-836],[40,-836],[38,-836],[38,-836],[37,-837],[36,-838],[35,-838],[36,-839],[37,-841],[37,-841],[38,-842],[40,-843],[39,-844],[39,-844],[39,-845],[40,-845],[40,-846],[39,-846],[41,-847],[43,-846],[45,-846],[46,-844],[46,-845],[47,-845],[46,-846],[46,-847],[47,-850],[48,-848],[48,-847],[48,-846],[48,-845],[48,-844],[47,-844],[47,-844],[47,-841],[47,-840],[46,-839],[45,-838],[46,-838],[46,-837],[46,-837],[45,-837],[45,-837],[45,-836],[46,-836],[46,-836],[45,-832],[46,-832],[46,-833],[47,-833],[47,-834],[48,-833],[47,-831],[47,-831],[47,-830],[47,-829],[45,-829],[44,-825],[43,-824],[43,-823],[43,-823],[44,-823],[45,-823],[46,-824],[46,-826],[48,-827],[52,-828],[49,-830],[48,-831],[48,-832],[49,-832],[50,-832],[50,-830],[51,-831],[52,-833],[52,-833],[53,-834],[54,-833],[55,-832],[55,-831],[55,-830],[56,-830],[57,-829],[57,-828],[57,-827],[56,-827],[57,-826],[57,-826],[55,-826],[54,-826],[54,-825],[53,-825],[52,-824],[53,-824],[53,-824],[55,-825],[55,-824],[54,-824],[54,-823],[56,-824],[57,-824],[57,-822],[58,-822],[58,-823],[58,-823],[59,-823],[59,-823],[60,-824],[60,-825],[60,-825],[61,-826],[61,-826],[61,-826],[61,-825]],[[68,-856],[68,-855],[68,-854],[69,-851],[69,-850],[68,-849],[66,-851],[65,-852],[63,-852],[64,-851],[65,-850],[67,-847],[66,-846],[65,-846],[64,-846],[63,-847],[63,-846],[64,-845],[65,-844],[66,-844],[66,-844],[66,-844],[66,-844],[67,-843],[67,-841],[66,-840],[65,-840],[66,-838],[66,-837],[66,-836],[66,-834],[65,-834],[64,-835],[62,-835],[61,-835],[61,-836],[61,-836],[60,-835],[60,-835],[61,-834],[61,-833],[59,-834],[57,-835],[56,-837],[55,-848],[56,-850],[58,-851],[58,-850],[58,-849],[59,-847],[60,-846],[61,-847],[60,-847],[59,-850],[59,-852],[59,-852],[60,-854],[60,-854],[60,-855],[59,-856],[60,-857],[60,-858],[61,-859],[61,-860],[62,-860],[63,-858],[64,-860],[65,-860],[68,-860],[68,-858],[68,-858],[68,-857],[68,-857],[68,-856],[68,-856],[68,-856]],[[74,-854],[72,-854],[71,-854],[70,-855],[70,-856],[70,-857],[70,-858],[70,-859],[71,-858],[71,-859],[71,-861],[71,-862],[72,-862],[73,-864],[73,-866],[72,-867],[72,-867],[73,-868],[74,-869],[75,-870],[75,-871],[76,-872],[76,-872],[77,-871],[77,-870],[77,-869],[76,-868],[76,-867],[75,-867],[75,-866],[76,-867],[77,-867],[78,-868],[79,-872],[80,-873],[80,-872],[80,-872],[81,-872],[82,-872],[83,-871],[84,-870],[84,-869],[83,-869],[82,-868],[83,-867],[84,-867],[83,-866],[81,-866],[81,-865],[81,-864],[81,-863],[80,-863],[80,-863],[81,-862],[81,-862],[81,-861],[78,-859],[78,-858],[78,-857],[79,-856],[80,-855],[79,-854],[78,-854],[77,-854],[77,-854],[76,-854],[75,-855],[74,-854]],[[-291,341],[-290,341],[-290,342],[-290,343],[-290,344],[-291,343],[-291,342],[-291,341]],[[-293,338],[-293,338],[-292,339],[-293,340],[-293,340],[-294,338],[-294,338],[-294,338],[-293,338],[-293,338]],[[-180,202],[-180,203],[-180,204],[-181,205],[-181,204],[-181,202],[-181,201],[-181,201],[-180,202],[-180,202]],[[-790,-511],[-790,-511],[-790,-511],[-790,-511],[-790,-511],[-790,-511],[-790,-511],[-790,-511],[-790,-511]],[[46,-789],[47,-789],[47,-788],[47,-787],[46,-786],[46,-784],[45,-783],[45,-783],[45,-784],[45,-785],[45,-787],[45,-787],[45,-786],[45,-785],[44,-784],[43,-783],[43,-784],[43,-785],[44,-786],[44,-788],[45,-789],[45,-789],[44,-790],[44,-790],[45,-791],[46,-791],[46,-791],[46,-790],[46,-789],[46,-788],[46,-789]],[[-4,-796],[-3,-795],[-3,-793],[-4,-791],[-6,-792],[-7,-793],[-8,-794],[-7,-795],[-7,-795],[-6,-796],[-4,-796],[-4,-796]],[[63,-797],[64,-797],[64,-796],[64,-795],[64,-794],[63,-793],[63,-790],[62,-790],[60,-791],[59,-792],[60,-796],[58,-797],[58,-798],[60,-798],[61,-798],[62,-798],[62,-799],[62,-799],[63,-799],[63,-798],[63,-797],[63,-797]],[[73,-821],[74,-821],[74,-821],[73,-820],[72,-819],[71,-818],[69,-816],[67,-816],[65,-816],[66,-817],[66,-817],[66,-818],[66,-819],[67,-819],[68,-820],[69,-820],[69,-820],[70,-821],[72,-821],[73,-821],[73,-821]]]
let base=document.createElement('canvas'),m=$('airmap'),project
base.width=m.width=348;base.height=m.height=532
m.onclick=()=>{allMap=!allMap;render()}
function drawMap(n,p){
let key=n+':'+allMap
if(lastMap!==key){
lastMap=key
let g=base.getContext('2d'),route=tours[n].route,X=route.map(a=>a.p.x),Z=route.map(a=>a.p.z)
let x=allMap?-70000:(Math.min(...X)+Math.max(...X))/2,z=allMap?-264000:(Math.min(...Z)+Math.max(...Z))/2
let scale=allMap?2460:Math.max(13,(Math.max(...X)-Math.min(...X))/273,(Math.max(...Z)-Math.min(...Z))/422)
project=p=>[174+(p.x-x)/scale,266+(p.z-z)/scale]
let im=g.createImageData(348,532)
for(let i=0;i<348;i++)for(let j=0;j<532;j++){
let pt={x:x+(i-174)*scale,z:z+(j-266)*scale},c=pt.x< -4*dx||pt.x>=4*dx||pt.z< -6.6*dz||pt.z>=3.4*dz?80:coverAt(pt),k=(j*348+i)*4
let col=c===80||!c?[12,34,51]:c===50?[126,149,147]:c===10?[40,88,74]:[63,108,95]
im.data[k]=col[0];im.data[k+1]=col[1];im.data[k+2]=col[2];im.data[k+3]=255}
if(!allMap)g.putImageData(im,0,0)
else{
g.fillStyle='#0b2034';g.fillRect(0,0,348,532)
g.beginPath()
for(let path of coast){let first=true;for(let [x,z] of path){let pt=project({x:x*1000,z:z*1000});if(first)g.moveTo(...pt);else g.lineTo(...pt);first=false}g.closePath()}
g.fillStyle='#365f54';g.fill();g.lineWidth=.9;g.strokeStyle='#679589';g.stroke()
g.save();g.clip()
let relief=document.createElement('canvas');relief.width=348;relief.height=532
let r=relief.getContext('2d');r.putImageData(im,0,0);g.globalAlpha=.6;g.drawImage(relief,0,0);g.restore()
g.font='bold 14px Arial';g.fillStyle='#e2edf4';g.textAlign='left'
for(let [name,id,offset,y] of [['Inverness',108,12,-4],['Aberdeen',92,12,5],['Glasgow',93,-80,5],['Edinburgh',98,18,9],['Newcastle',16,13,3],['Liverpool',13,-80,3],['Cardiff',25,-63,1],['London',0,0,29]]){
let [u,v]=project(hubs.find(h=>h.id===id).p);g.fillText(name,u+offset,v+y)}
}
let line=(list,color,w)=>{g.beginPath();list.forEach(a=>g.lineTo(...project(a.p)));g.strokeStyle=color;g.lineWidth=w;g.stroke()}
if(allMap){
line(tours.slice(Math.max(0,n-1),n).flatMap(t=>t.route),'#d6ff3970',2)
for(let a of hubs){g.beginPath();g.arc(...project(a.p),2.6,0,tau);g.fillStyle=a.index<n?'#d6ff39':'#e6f4f6';g.fill()}}
line(route,'#fbfcfb',4)
for(let a of route){g.beginPath();g.arc(...project(a.p),a.d?6:4,0,tau);g.fillStyle=a.d?'#fff':'#ffb048';g.fill()}
$('mapTitle').textContent=allMap?'Full route  ⤢':'Flight leg  ⤡'}
let g=m.getContext('2d');g.drawImage(base,0,0);let [u,v]=project(p);g.beginPath();g.arc(u,v,17,0,tau);g.fillStyle='#d6ff3950';g.fill();g.beginPath();g.arc(...project(p),10,0,tau);g.fillStyle='#d6ff39';g.fill();g.strokeStyle='#112a39';g.lineWidth=4;g.stroke()}

const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,t)=>a+(b-a)*t
const sites=[],hubs=[],tours=[]
const layerIds=[134,92,46,78,86,114,115,124,104,0,60,105,91,65,61,47,32,30,43,89,81,20,19,84,45,63,9,22,93,4,88,18,69,125,6,62,116,82,54,85,64,41,126,94,95,106,117,118,127,128,27,77,96,33,129,87,83,107,39,119,97,98,44,38,108,7,130,99,42,73,2,40,28,109,12,50,52,70,36,5,75,120,100,34,21,74,8,72,71,49,16,110,10,121,76,80,55,31,122,111,90,112,101,15,48,123,68,51,67,66,24,79,113,11,131,102,103,53,56,132,35,23,17,133,1,26,58,13,59,3,29,57,25,14,37];let tileCount=0
function register(item){
item.index=tileCount;item.streets=streets[layerIds[tileCount]];item.tile=mapping[layerIds[tileCount++]]
item.p=position(item.lat,item.lon);item.p.y=alt(item.p)
let existing=sites.find(s=>s.name===item.name&&s.p.distanceTo(item.p)<180)
if(existing)return existing
sites.push(item);return item}
for(let [i,d] of data.entries()){let [id,lat,lon]=legs[i][0];if(id!==d[7])throw Error(d[0]);hubs.push(register({id,lat,lon,d,name:d[0]}))}
for(let i=0;i<data.length;i++){
let route=[hubs[i],hubs[(i+1)%data.length]]
let time=0,distance=0,stages=[]
for(let j=1;j<route.length;j++){
let a=route[j-1],b=route[j],length=b.p.distanceTo(a.p),flight=length<1?1.5:8+Math.min(16,Math.sqrt(length/1000)*1.4),pass=0
stages.push({a,b,length,flight,pass,begin:time,via:time+flight,end:time+flight+pass})
distance+=length;time+=flight+pass}
tours.push({route,stages,time,distance})}
function bearing(v){return Math.atan2(v.x,-v.z)}
function rotate(a,b,t){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t}
function orbit(item,u){
let a=-.69+tau*u,extra=cam.aspect<.95?(1-cam.aspect)*139:0
let w=item.id===134
if(w)extra*=2.45
let p=item.p.clone().add(V(-((w?255:152)+extra)*Math.cos(a),(w?178:130)+9*Math.cos(a*2),((w?228:139)+extra)*-Math.sin(a)))
let dir=item.p.clone().sub(p);dir.y+=w?46:17
return {p,yaw:bearing(dir),pitch:Math.asin(dir.normalize().y)}}
function getPose(n,f){
let tour=tours[n]
if(f<=.5)return {...orbit(hubs[n],f*2),label:hubs[n],section:'ground',km:tour.distance}
let t=(f*2-1)*tour.time,stage=tour.stages.find(x=>x.end>=t)||tour.stages.at(-1)
let {a,b,length,flight,pass,begin,via}=stage
let s=clamp((t-begin)/flight),q=s*s*s*(10+s*(6*s-15))
if(length<1)return {...orbit(a,1),section:'leg',label:b,km:0,from:a};let start=orbit(a,1),end=orbit(b,0)
let p=start.p.clone().lerp(end.p,q),delta=end.p.clone().sub(start.p)
let climb=Math.sin(q*Math.PI)**.72,maxY=Math.min(2350,190+Math.sqrt(length)*6.6)
let elev=alt(p)
p.y+=climb*(maxY+Math.max(0,elev-p.y))
p.y=Math.max(p.y,elev+Math.min(105,32+climb*150)*ease(s*12)*ease((1-s)*12))
let yaw=bearing(delta),out=ease(s/.34),into=ease((s-.66)/.34)
yaw=rotate(start.yaw,yaw,out)+Math.atan2(Math.sin(end.yaw-yaw),Math.cos(end.yaw-yaw))*into
let pitch=mix(mix(start.pitch,-.46-.048*climb,out),end.pitch,into)
return {p,yaw,pitch,bank:.052*Math.sin(tau*s),section:'leg',label:b,km:length*(1-q),from:a}}
const cache=new Map(),leagues=['Premier League','Championship','League One','League Two','Scottish Premiership','Scottish Championship','Scottish League One','Scottish League Two','National stadium']
let pos=0,idx=-1,playing=false,speed=1,last=0,raf,speaking=false,previous='',allMap=true,lastMap='',infoKey=''
function announce(txt){
if(!speaking)return
speechSynthesis.cancel();let v=new SpeechSynthesisUtterance(txt);v.lang='en-GB';v.rate=1.08
let voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang==='en-GB');if(voice)v.voice=voice;speechSynthesis.speak(v)}
if(!('speechSynthesis' in window))$('voice').hidden=true
$('voice').onclick=()=>{speaking=!speaking;$('voice').setAttribute('aria-pressed',speaking);if(speaking)announce(previous);else speechSynthesis.cancel()}
function render(){
let n=Math.min(data.length-1,Math.floor(pos)),f=pos-n,tour=tours[n],d=data[n],leg=f>.5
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
$('division').textContent=isGround?'Stop '+String(d[8]).padStart(2,'0')+' / '+data.length+'   •   '+leagues[d[4]]:riding?'Riding to':'Flying to'
$('nextName').textContent=tour.route.at(-1).name
previous=isGround?d[0]+'. '+d[2]:'Next, '+label.name
if(playing&&(isGround||section==='leg'))announce(previous)
}
$('ground').textContent=isGround?(d[7]===134?'90,000 seats':d[2])+'   ·   '+d[1]:km>1200?(km/1000).toFixed(1)+' km to go':Math.round(km)+' m to go'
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
$('seek').value=pos;$('seek').style.background='linear-gradient(to right,var(--lime) '+pos/data.length*100+'%,#ffffff45 0)'}
function state(on){
if(!on&&speaking)speechSynthesis.cancel()
playing=on;last=performance.now()
if(on&&pos>=data.length)pos=0
$('play').textContent=on?'Ⅱ   Pause':pos>=data.length?'Replay':riding?'▶   Ride':'▶   Fly'
cancelAnimationFrame(raf);if(on){announce(previous);raf=requestAnimationFrame(tick)}}
function tick(now){
let dt=Math.max(0,Math.min(.15,(now-last)/1000));last=now
pos+=dt*speed*(pos%1<.5?1/36:.5/tours[Math.floor(pos)].time)
if(pos>=data.length){pos=data.length;state(false)}
render();if(playing)raf=requestAnimationFrame(tick)}
function jump(i){pos=(i+data.length)%data.length;render();state(playing)}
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
if(site.id===134)return site.p.clone().add(V(-221*Math.cos(a),118+19*Math.cos(2*a)+9*Math.sin(3*a),-199*Math.sin(a)))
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
if(length<1){sample(at(s.begin),at(s.via),100,u=>ring(a,u));continue}let nodes=[p,p.clone().addScaledVector(v,65)]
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
if(d>end||d<0){let site=d<0?hubs[n]:hubs[(n+1)%data.length],t=-.69+(d<0?d:d-end)/157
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
$('seek').oninput=e=>{pos=+e.target.value;render();if(pos===data.length)state(false)}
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