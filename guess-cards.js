/* Original illustration puzzles for Read the Picture. No external image requests. */
(()=>{
  'use strict';
  const ink='#273349';
  const palette={red:'#ef6b63',blue:'#60a4e2',green:'#6aaf84',yellow:'#f4c750',purple:'#ab83c9',orange:'#f29951',pink:'#ed9db4',white:'#fffdf4',brown:'#af7854',black:'#35405a',teal:'#63b5b3'};
  const R=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" rx="'+r+'"/>';
  const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
  const E=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>';
  const P=(d,f='none',s=ink,w=4)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const W='#fffdf4', B='#a56c49', L='#68a88c', A='#a9d7ec';
  const art={
    apple:c=>P('M50 36C24 10 5 37 13 65S34 96 50 83C66 96 85 80 89 63S83 19 50 36Z',c)+P('M50 40Q48 24 57 13')+P('M54 26Q62 6 82 13Q71 32 54 26Z',L),
    banana:c=>P('M17 32Q35 81 91 42L96 52Q59 105 25 74Q10 60 9 37Z',c)+P('M10 37L8 27L17 24L22 35'),
    pear:c=>P('M50 30C68 30 64 48 79 60C100 90 53 103 28 90C5 81 15 65 29 53C39 44 33 30 50 30Z',c)+P('M50 31Q47 21 56 13')+P('M53 24Q64 13 79 20Q69 34 53 24Z',L),
    carrot:c=>P('M20 86Q34 39 60 30Q80 26 83 46Q79 66 20 86Z',c)+P('M72 31L73 13M77 34L95 23M68 31L62 17','none',L,6)+P('M44 50L55 59M34 64L42 71'),
    bread:c=>P('M18 39C8 29 14 14 36 14H65C87 14 93 29 82 39V85Q82 90 75 90H25Q18 90 18 85Z',c)+P('M24 39Q12 26 37 22H63Q88 26 76 39V82H24Z','#f8e2a8','none'),
    egg:c=>P('M49 9C67 9 82 41 83 62C86 97 16 102 17 63C18 43 34 9 49 9Z',c),
    cookie:c=>C(50,52,39,c)+[ [30,34],[48,22],[68,43],[28,58],[49,52],[53,76],[72,67] ].map(([x,y])=>C(x,y,5,B)).join('')+P('M49 13A39 39 0 1 0 50 91A39 39 0 1 0 49 13Z'),
    cup:c=>P('M70 36C106 27 102 68 72 67',W,ink,6)+P('M17 27H78L73 79Q72 88 47 88Q23 88 22 79Z',c)+E(48,26,30,7,W)+P('M18 27Q46 36 78 27'),
    plate:c=>E(50,61,46,24,c)+E(50,58,30,12,W)+P('M4 61A46 24 0 1 0 96 61A46 24 0 1 0 4 61Z'),
    spoon:c=>P('M43 47C12 43 25 7 48 8C72 8 86 45 55 47L55 89Q55 97 49 97Q43 97 43 89Z',c),
    bottle:c=>P('M40 20H60V35Q60 42 73 48V88Q50 97 27 88V48Q40 42 40 35Z',c)+P('M37 13H63V24H37Z',ink)+P('M28 59H72V76H28Z',W,'none'),
    bowl:c=>P('M9 42H91Q90 81 50 84Q10 81 9 42Z',c)+E(50,42,40,10,W)+P('M10 42Q50 61 90 42'),
    teapot:c=>P('M70 43C105 17 111 63 77 71',W)+P('M33 45L7 27Q4 58 27 64Z',c)+P('M26 51Q34 27 71 30Q86 32 89 57Q91 82 55 84Q22 82 26 51Z',c)+P('M34 33Q54 17 76 32')+C(55,20,7,ink),
    bag:c=>P('M32 40V28A18 18 0 0 1 68 28V40','none',ink,6)+P('M23 40H77L85 86H15Z',c)+P('M24 70H76'),
    book:c=>P('M50 31Q24 14 7 24V76Q22 71 50 85Q77 71 93 76V24Q76 14 50 31Z',c)+P('M50 31V85M17 37Q32 35 41 42M17 49Q32 47 41 54M60 42Q73 35 84 37M60 54Q73 47 84 49'),
    pencil:c=>P('M17 69L69 17L84 32L32 84L10 91Z',c)+P('M17 69L32 84L10 91Z','#ecd3a0')+P('M12 86L15 90M65 21L79 35M29 68L70 27'),
    ruler:c=>P('M7 55L84 20L94 42L17 77Z',c)+P('M22 48L27 59M35 42L38 49M48 36L53 47M61 30L64 37M74 25L79 35','none',ink,3),
    scissors:c=>P('M28 68Q39 49 86 11Q84 27 49 58L27 88M33 62Q40 62 95 50Q83 66 51 71L34 82',c)+C(22,75,13,W)+C(41,82,12,W)+P('M22 62A13 13 0 1 0 22 88A13 13 0 1 0 22 62M41 70A12 12 0 1 0 41 94A12 12 0 1 0 41 70'),
    eraser:c=>P('M12 65L50 25Q56 20 64 24L86 47Q91 54 85 61L52 91H39Z',c)+P('M49 25L72 47L38 82'),
    clock:c=>C(50,50,42,c)+C(50,50,32,W)+P('M50 30V51L66 63M50 20V24M80 50H76M50 80V76M20 50H24'),
    lamp:c=>P('M49 53V87M29 89H71','none',ink,7)+P('M30 16H70L82 57H18Z',c)+P('M79 58V77')+C(79,78,4,ink),
    umbrella:c=>P('M50 53V83Q50 96 62 92Q70 89 69 81','none',ink,6)+P('M6 53Q11 21 50 16Q89 21 94 53Q82 44 72 54Q62 44 50 54Q38 44 28 54Q18 44 6 53Z',c)+P('M50 9V16'),
    boot:c=>P('M29 13H62V49Q64 61 83 63Q98 68 91 86H22Q18 77 26 61Z',c)+P('M24 77H91M30 28H62'),
    hat:c=>P('M13 70Q32 62 37 37L62 37Q68 59 86 70Z',c)+E(50,73,45,10,c)+P('M12 68Q50 79 88 68M31 58Q50 67 69 58'),
    scarf:c=>P('M25 27Q25 13 45 13H64Q81 13 80 29Q77 42 62 41H48L44 86H25L31 40Q24 38 25 27Z',c)+P('M30 40H64M27 88V94M34 88V94M40 88V94M37 26H71'),
    key:c=>P('M60 43L91 63L84 75L75 70L68 80L58 73L63 65L48 55Z',c)+C(40,39,23,c)+P('M40 16A23 23 0 1 0 40 62A23 23 0 1 0 40 16Z')+C(36,37,7,W),
    flower:c=>P('M50 95V48M49 77Q31 58 22 74Q29 87 48 84M52 72Q71 53 79 66Q79 79 52 82','none',L,7)+[ [50,22],[66,32],[63,49],[43,53],[34,37] ].map(([x,y])=>C(x,y,13,c)).join('')+C(50,37,10,'#f4c750'),
    leaf:c=>P('M15 80Q11 27 83 13Q90 77 23 83Z',c)+P('M14 91Q58 58 80 19M46 61L35 38M56 52L72 53'),
    mushroom:c=>P('M42 48H59L64 84Q50 91 36 84Z',W)+P('M9 53Q16 10 50 11Q85 10 91 53Z',c)+C(32,35,6,W)+C(63,30,7,W)+C(53,44,5,W),
    tree:c=>P('M43 51H57L62 91H38Z',B)+P('M23 61Q6 50 21 35Q19 18 40 17Q50 3 61 17Q82 18 81 38Q99 60 75 64Z',c),
    butterfly:c=>P('M48 48Q10 12 7 39Q3 62 31 65Q12 87 32 90Q47 91 50 69Q55 91 71 90Q89 86 70 65Q98 61 93 38Q90 13 52 49Z',c)+P('M50 48V77M49 47L42 33M51 47L58 33','none',ink,5)+C(26,47,6,W)+C(74,47,6,W),
    snail:c=>P('M5 72H55Q65 70 67 53Q72 39 83 49Q89 56 87 66L96 76Q80 87 27 85Z',L)+C(37,52,28,c)+P('M36 24A28 28 0 1 0 37 80A28 28 0 1 0 36 24ZM52 52Q52 69 36 66Q23 64 27 50Q30 40 40 44Q46 47 43 54M77 51L75 39M86 53L91 42'),
    bird:c=>P('M24 59L7 43L39 49Q50 35 62 43Q58 26 71 22Q87 20 88 34L98 40L87 46Q83 75 54 76Q35 76 24 59Z',c)+P('M39 54Q55 64 66 51M51 75L46 87M65 75L68 87')+C(77,33,3,ink),
    fish:c=>P('M67 49L93 26V77L67 55Q54 75 31 76Q13 72 5 53Q19 30 39 29Q57 34 67 49Z',c)+P('M24 39Q35 52 23 66')+C(16,50,4,ink),
    duck:c=>P('M16 51Q39 64 58 55L56 37Q58 16 76 19Q92 21 92 36L98 41L86 49Q94 72 71 81Q38 95 16 75Q7 66 10 52Z',c)+P('M30 62Q49 76 67 63')+P('M86 39L99 36V46L86 46Z','#f29951')+C(76,32,3,ink),
    frog:c=>P('M20 45Q12 24 29 18Q43 16 46 31H55Q59 16 73 18Q90 23 81 45Q95 52 92 71Q89 84 50 84Q11 85 9 71Q6 52 20 45Z',c)+C(31,32,8,W)+C(70,32,8,W)+C(32,32,3,ink)+C(69,32,3,ink)+P('M29 61Q50 78 72 61'),
    turtle:c=>P('M34 64L28 85H42L49 66M60 65L66 85H79L72 65M21 62L7 58L19 73M72 49Q79 36 90 39Q103 45 94 57L78 63',L)+P('M16 68Q16 32 50 32Q77 32 83 68Z',c)+P('M36 35L43 68M62 35L57 68M20 54H79')+C(91,46,3,ink),
    kite:c=>P('M50 8L82 38L50 65L18 38Z',c)+P('M50 8V65M18 38H82M50 65Q65 77 43 83Q23 92 37 97')+P('M52 73L62 69V78ZM43 84L52 83L51 91Z',W),
    ball:c=>C(50,53,39,c)+P('M50 14A39 39 0 1 0 50 92A39 39 0 1 0 50 14ZM19 30Q41 46 22 78M81 30Q59 46 78 78M11 52H89M50 14V92'),
    drum:c=>P('M16 36H84V76Q50 96 16 76Z',c)+E(50,36,34,10,W)+P('M16 37Q50 55 84 37M19 46L34 82L50 49L65 82L81 47M22 13L52 31M67 10L46 30'),
    flute:c=>P('M11 64L88 27L94 39L17 76Z',c)+[ [32,61],[44,55],[56,49],[68,43],[80,38] ].map(([x,y])=>C(x,y,2,ink)).join('')+P('M11 64L17 76'),
    guitar:c=>P('M48 41L73 12L86 23L60 52Q63 63 51 73Q48 95 23 92Q3 89 5 69Q7 49 31 51Q40 39 48 41Z',c)+C(38,67,8,ink)+P('M25 76L78 18M29 79L81 20','none',W,2),
    horn:c=>P('M8 40H36Q57 40 82 20V80Q57 60 36 60H9Z',c)+E(83,50,10,30,W)+P('M20 61V76Q24 83 34 80H49Q64 77 62 64M27 37V22M40 39V20M52 35V18'),
    balloon:c=>P('M50 71Q65 80 51 90Q41 96 47 100')+P('M50 8C87 8 87 54 53 69L58 74H42L47 69C13 54 13 8 50 8Z',c)+P('M34 27Q34 18 42 17','none',W,4),
    gift:c=>P('M13 39H87V89H13Z',c)+P('M7 30H93V45H7Z',c)+P('M43 29C20 32 18 13 38 17L50 30L62 17C82 13 79 32 57 29M44 31V88M56 31V88','none',ink,5),
    candle:c=>P('M36 37H64V88H36Z',c)+P('M50 39V25M50 28Q39 25 44 15L52 4Q65 21 50 28Z','#f4c750'),
    cake:c=>P('M15 40H85V80Q50 90 15 80Z',c)+E(50,40,35,11,W)+P('M15 43Q27 58 37 45Q48 59 60 46Q73 59 85 43M12 83H88M50 36V18','none',ink,4)+P('M50 18Q40 17 50 5Q60 17 50 18Z','#f4c750'),
    basket:c=>P('M23 51V35A27 27 0 0 1 77 35V51','none',ink,7)+P('M10 46H90L80 87H20Z',c)+P('M14 56H86M17 67H83M19 78H81M31 48V86M50 48V86M69 48V86','none',ink,3),
    sock:c=>P('M52 12H84V64Q81 74 68 77L33 89Q14 93 11 80Q8 70 21 65L47 54Q52 49 52 12Z',c)+P('M53 24H84M56 35H84M15 72Q29 75 30 88'),
    broom:c=>P('M26 83L80 12','none',B,8)+P('M43 60L55 69L39 95L11 80Z',c)+P('M33 67L22 85M45 72L34 92'),
    bell:c=>P('M12 74Q28 66 28 41Q28 22 47 21Q65 20 70 41Q71 66 88 74Z',c)+P('M50 21V14M15 75H85')+C(49,79,8,ink),
    cloud:c=>P('M24 76Q5 76 5 60Q3 43 19 39Q19 21 37 20Q55 16 63 33Q79 26 87 40Q105 46 94 66Q90 76 77 76Z',c),
    moon:c=>P('M77 78Q37 102 15 61Q-2 17 45 10Q26 27 40 53Q50 74 77 78Z',c)+P('M75 19L77 27L85 29L77 31L75 39L73 31L65 29L73 27Z','#f4c750'),
    flowerpot:c=>P('M39 49Q32 33 34 23Q48 29 49 46M50 48Q56 34 70 31Q72 46 51 54M50 55V22','none',L,7)+C(49,20,10,'#f4c750')+P('M23 52H77L68 88H32Z',c)+P('M21 52H79V62H21Z',c),
    shoe:c=>P('M19 35L40 44L53 37L61 57L79 62Q96 62 94 80H11Q7 61 19 35Z',c)+P('M13 72H92M44 49L59 49M50 58L66 57'),
    backpack:c=>P('M42 29V20H58V29M29 39Q27 23 17 31V72M71 39Q73 23 83 31V72')+P('M25 44Q26 26 50 26Q74 26 75 44V88H25Z',c)+P('M34 60H66V80H34Z',W)+P('M36 66H64'),
    train:c=>P('M14 48H37V25H63V47H92V76H10Z',c)+P('M47 32H57V44H47ZM73 47V33H85V47M6 80H97',W)+[20,49,79].map(x=>C(x,79,10,ink)).join(''),
    bus:c=>P('M10 25H80Q90 25 95 40V76H8V30Z',c)+P('M20 36H75V54H20ZM79 36Q90 38 90 54H79ZM34 36V54M49 36V54M63 36V54',W)+C(24,77,9,ink)+C(79,77,9,ink),
    sailboat:c=>P('M48 13V68M48 15L12 58H48M53 30L80 58H53Z',c)+P('M7 69H92L76 86H22Z',B),
    bicycle:c=>C(20,66,17,W)+C(82,66,17,W)+P('M20 49A17 17 0 1 0 20 83A17 17 0 1 0 20 49M82 49A17 17 0 1 0 82 83A17 17 0 1 0 82 49M20 66L43 37L73 41L50 66H20L43 37M50 66L37 32M27 32H45M82 66L68 27L80 23','none',c,5)+C(50,66,5,ink),
    rocket:c=>P('M33 60L19 82L41 75M68 60L82 82L60 75',c)+P('M50 7Q74 31 65 69L60 78H40L35 69Q25 31 50 7Z',c)+C(50,43,10,W)+P('M45 81L50 97L55 81Z','#f4c750'),
    bucket:c=>P('M22 39Q16 12 50 12Q84 12 78 39','none',ink,5)+P('M18 35H82L73 86H27Z',c)+E(50,35,32,7,W)+P('M18 35Q50 49 82 35'),
    shovel:c=>P('M51 14V61M42 14H60V27H42Z','none',ink,6)+P('M34 59H68L65 79L52 93L37 80Z',c),
    comb:c=>P('M8 32H92V50H8Z',c)+Array.from({length:9},(_,i)=>P('M'+(13+i*9)+' 50V74','none',ink,5)).join(''),
    brush:c=>P('M14 25L64 58L53 75L5 41Z',c)+P('M62 56L83 58L96 79L77 89L53 76Z',W)+P('M71 62L84 82M63 67L76 87'),
    telescope:c=>P('M44 55L31 93M50 56L66 93M47 52V92','none',ink,5)+P('M17 45L72 21L82 43L26 64Z',c)+P('M68 20L80 15L91 40L79 45Z',W),
    camera:c=>P('M13 32H35L40 22H60L67 32H89V81H13Z',c)+C(52,57,18,ink)+C(52,57,13,A)+P('M21 41H30'),
    flashlight:c=>P('M13 46H58L79 32V70L58 58H13Z',c)+E(79,51,10,19,W)+P('M20 53H35M91 42L99 37M92 51H100M91 61L99 66'),
    birdhouse:c=>P('M23 39H77V84H23Z',c)+P('M10 44L50 13L90 44Z',B)+C(50,55,11,ink)+P('M43 74H57M49 84V97'),
    acorn:c=>P('M33 43H67Q78 78 50 91Q22 80 33 43Z',c)+P('M23 51Q27 27 50 27Q75 27 77 51Z',B)+P('M50 27L54 14M28 45H73M38 37H62'),
    shell:c=>P('M50 87Q35 70 11 52Q4 38 16 32Q15 18 32 19Q44 5 55 17Q69 11 77 24Q94 25 94 42Q87 61 50 87Z',c)+P('M50 81L17 39M50 81L32 25M50 81L53 19M50 81L75 29M50 81L88 41'),
    rock:c=>P('M9 79L20 46L42 24L69 27L89 52L94 80Z',c)+P('M20 46L45 56L69 27M45 56L47 79'),
    fence:c=>[8,32,56,80].map(x=>P('M'+x+' 88V30L'+(x+7)+' 18L'+(x+14)+' 30V88Z',c)).join('')+P('M4 43H96V50H4ZM4 67H96V74H4Z',c),
    bench:c=>P('M22 31H78V52H22ZM14 58H86V69H14Z',c)+P('M24 51V88M76 51V88','none',ink,5),
    house:c=>P('M23 44H77V90H23Z',c)+P('M10 47L50 13L90 47Z',B)+P('M42 60H57V90H42ZM28 54H37V65H28ZM64 54H73V65H64Z',W),
    flag:c=>P('M24 11V92','none',ink,6)+P('M25 15Q45 8 63 16T91 14V53Q75 58 63 53Q45 45 25 52Z',c),
    cap:c=>P('M19 64Q19 29 45 26Q72 22 78 57L96 61Q81 79 53 67Z',c)+P('M46 26Q54 49 53 67M21 55Q41 62 66 57'),
    cone:c=>P('M20 82L38 20Q50 11 62 20L80 82Z',c)+P('M32 43H69L74 60H27Z',W,'none')+P('M13 79H87V91H13Z',c),
    trashcan:c=>P('M21 34H79L73 86H27Z',c)+P('M15 33H85V42H15Z',c)+P('M40 32V22H60V32M42 49V77M58 49V77'),
    wateringcan:c=>P('M57 44Q94 20 95 52Q96 66 72 73',W)+P('M28 60L8 33L2 39L19 70Z',c)+P('M21 43H72V81H18Z',c)+P('M21 43Q43 33 72 43'),
    icecream:c=>P('M28 49H72L50 93Z','#d29d63')+P('M35 63L57 82M43 55L63 72M63 57L45 82','none',B,2)+P('M27 52Q18 52 22 44Q21 16 50 16Q78 16 78 42Q83 52 73 52Z',c),
    watermelon:c=>P('M8 41H92Q87 84 50 87Q13 84 8 41Z',L)+P('M15 42H85Q80 75 50 79Q21 76 15 42Z',c)+[ [28,50],[50,51],[72,50],[40,64],[61,65] ].map(([x,y])=>E(x,y,2,4,ink)).join(''),
    sandwich:c=>P('M10 71L49 36L91 72L81 85H20Z',c)+P('M12 68L25 68L31 61L39 65L53 55L64 64L76 61L87 69',L)+P('M10 62L49 27L91 62L81 69H20Z',c),
  };
  const names={wateringcan:'watering can',trashcan:'trash can',flowerpot:'flowerpot',icecream:'ice cream cone',sailboat:'sailboat',birdhouse:'birdhouse'};
  const backgrounds={
    'table':['#f9e4c6','#ddb782','#966542'],
    'desk':['#eef0f6','#c3a792','#836853'],
    'shelf':['#eff1ee','#d9ac78','#9f7147'],
    'kitchen counter':['#e8e9da','#b3ced1','#608786'],
    'grass':['#def0e3','#84ba87','#58926f'],
    'sand':['#dfeef2','#efcb8a','#b5935c'],
    'water':['#dceef9','#8ac6ea','#4f90bb'],
    'path':['#e3f0dc','#c2b49e','#939075'],
    'floor':['#f0e3e3','#cba995','#916e66'],
    'window sill':['#dceef5','#e4c5a2','#927666']
  };
  // Each row is a distinct illustrated composition with two independent English visual cues.
  // Grammar remains elementary: where the objects are, plus their color and position.
  const packs=[
    ['table',[
      'apple:red spoon:blue','pear:green plate:yellow','banana:yellow cup:purple','cookie:orange egg:white','teapot:blue bowl:yellow',
      'bottle:green bread:brown','cup:red candle:orange','watermelon:red plate:blue','cake:pink gift:purple','sandwich:brown apple:green',
      'bowl:orange pear:yellow','spoon:purple bottle:blue','plate:green cookie:brown','egg:white teapot:purple','bread:brown banana:yellow',
      'gift:red bottle:teal','candle:blue apple:red','icecream:pink bowl:teal','teapot:orange egg:white','watermelon:red bread:brown'
    ]],
    ['desk',[
      'book:blue pencil:yellow','eraser:pink ruler:green','lamp:orange clock:blue','scissors:red book:teal','pencil:green backpack:orange',
      'ruler:yellow camera:purple','eraser:blue scissors:green','clock:teal key:yellow','book:purple cup:yellow','pencil:orange flashlight:green',
      'lamp:teal bottle:red','scarf:pink book:blue','key:yellow eraser:purple','camera:orange lamp:yellow','backpack:purple ruler:blue',
      'clock:orange comb:green','scissors:purple cap:green','brush:yellow ruler:teal','candle:red pencil:blue','cup:teal camera:blue'
    ]],
    ['shelf',[
      'basket:orange book:green','teapot:red flowerpot:teal','camera:black bottle:purple','gift:yellow lamp:purple','clock:green hat:orange',
      'cup:yellow flowerpot:red','candle:purple basket:brown','brush:blue comb:pink','bell:yellow cap:teal','bottle:red candle:white',
      'book:orange clock:purple','camera:teal gift:green','hat:blue scarf:pink','basket:green bell:orange','teapot:purple lamp:blue',
      'comb:yellow bowl:green','gift:purple flowerpot:orange','scarf:orange boot:red','candle:green camera:purple','plate:pink cup:blue'
    ]],
    ['kitchen counter',[
      'sandwich:brown cup:teal','pear:green basket:brown','cake:pink teapot:teal','apple:red bowl:blue','cookie:brown plate:purple',
      'banana:yellow spoon:green','bread:brown bottle:purple','watermelon:red bowl:teal','egg:white plate:green','icecream:orange spoon:purple',
      'carrot:orange pear:green','plate:yellow teapot:blue','bowl:green egg:white','candle:purple cake:yellow','cup:pink bread:brown',
      'sandwich:brown bottle:green','bowl:purple apple:green','pear:yellow cookie:brown','teapot:green basket:orange','carrot:orange plate:teal'
    ]],
    ['grass',[
      'frog:green rock:black','tree:green bird:blue','mushroom:red snail:orange','flower:pink butterfly:purple','ball:orange kite:red',
      'basket:brown flower:yellow','leaf:green acorn:brown','turtle:green frog:teal','bench:brown umbrella:yellow','birdhouse:teal bird:orange',
      'flowerpot:orange wateringcan:green','ball:blue shoe:red','mushroom:orange basket:brown','shovel:blue bucket:purple','tree:green bench:teal',
      'bird:yellow leaf:orange','snail:purple rock:black','balloon:red flag:yellow','kite:purple butterfly:pink','tree:green house:blue'
    ]],
    ['sand',[
      'bucket:yellow shovel:blue','shell:pink rock:black','umbrella:orange basket:brown','ball:blue hat:purple','shell:purple bucket:green',
      'boot:blue shovel:red','hat:yellow bottle:blue','ball:pink towel:teal','flag:red cone:orange','bucket:red ball:green',
      'shell:white shovel:purple','rock:black flag:green','umbrella:blue shoe:red','basket:brown bottle:teal','bucket:teal rock:brown',
      'hat:purple shell:orange','shovel:orange bucket:blue','ball:yellow shell:pink','flag:blue umbrella:pink','shell:yellow hat:green'
    ]],
    ['water',[
      'duck:yellow fish:blue','sailboat:purple flag:orange','fish:orange turtle:green','duck:orange leaf:green','sailboat:red duck:yellow',
      'frog:green duck:white','turtle:green fish:purple','fish:pink leaf:green','sailboat:teal duck:orange','duck:white fish:red',
      'fish:yellow sailboat:purple','turtle:green leaf:orange','fish:orange fish:blue','duck:yellow frog:green','sailboat:yellow turtle:green',
      'fish:purple duck:orange','sailboat:pink leaf:green','duck:white duck:yellow','turtle:green fish:red','fish:blue sailboat:orange'
    ]],
    ['path',[
      'bicycle:blue cone:orange','bench:green tree:green','bus:yellow flag:red','boot:red umbrella:blue','train:blue cone:orange',
      'house:purple tree:green','trashcan:teal broom:yellow','bicycle:red bench:blue','bird:blue fence:brown','bucket:green wateringcan:yellow',
      'house:teal fence:white','shovel:purple flowerpot:orange','shoe:green cap:purple','bench:yellow birdhouse:green','bus:teal cone:orange',
      'bicycle:purple flag:teal','tree:green boot:red','umbrella:purple bench:orange','wateringcan:teal flower:yellow','bus:blue house:teal'
    ]],
    ['floor',[
      'drum:orange guitar:blue','shoe:teal sock:pink','ball:purple backpack:orange','rocket:red train:blue','broom:yellow bucket:teal',
      'guitar:purple cap:orange','gift:blue balloon:yellow','train:green bus:yellow','drum:blue horn:yellow','backpack:red shoe:green',
      'boot:yellow scarf:purple','balloon:pink gift:teal','rocket:teal ball:orange','shoe:purple sock:green','flute:teal bell:yellow',
      'train:red rocket:purple','guitar:orange drum:green','horn:orange flute:purple','backpack:teal broom:yellow','cap:green ball:red'
    ]],
    ['window sill',[
      'flowerpot:teal telescope:purple','camera:blue cup:purple','bird:orange flowerpot:green','flowerpot:orange candle:purple','telescope:black book:teal',
      'flowerpot:blue bell:yellow','lamp:orange book:green','candle:pink cup:blue','flowerpot:pink camera:black','bird:blue flowerpot:red',
      'telescope:green clock:orange','book:purple flowerpot:teal','candle:purple bottle:blue','clock:green bowl:yellow','camera:orange flowerpot:purple',
      'bell:orange flowerpot:blue','telescope:purple clock:teal','cup:green bulb:yellow','lamp:teal candle:yellow','flowerpot:green gift:red'
    ]]
  ];
  art.towel=c=>P('M9 41L80 31L92 71L20 81Z',c)+P('M18 51L83 42M21 64L88 55M27 76L91 67','none',W,4);
  art.bulb=c=>P('M40 76Q38 61 29 51Q12 16 49 13Q87 13 71 48Q61 62 59 76Z',c)+P('M40 75H60V86H40ZM45 90H55M46 68L39 41L50 49L61 41L54 68','none',ink,4);
  const article=s=>/^[aeiou]/i.test(s)?'an':'a';
  const sky=(place,bg,accent)=>{
    if(place==='grass'||place==='path'||place==='sand'||place==='water'){
      const hills=place==='grass'||place==='path';
      return C(674,72,30,'#f8cf68')+
        E(104,90,53,12,'#f7fbef')+E(138,78,25,18,'#f7fbef')+
        (hills?P('M0 240Q120 123 300 236Q460 102 760 232V300H0Z','#b4d7ae','none'):'')+
        (place==='sand'?P('M0 210Q160 218 330 195T760 205V260H0Z','#9dc7d9','none'):'');
    }
    if(place==='window sill')return R(30,24,700,224,'#abc4d4',10)+R(39,34,682,207,'#dff0f4',8)+P('M380 36V241M41 125H719','none','#b3ccd3',7);
    if(place==='kitchen counter')return P('M0 82H760M0 155H760M110 82V155M330 82V155M550 82V155M215 155V240M435 155V240M655 155V240','none','#d1d5c6',3);
    if(place==='shelf')return R(12,15,736,247,'#f7edda',12)+P('M20 21V260M740 21V260','none','#d9ba99',8);
    if(place==='desk')return R(36,32,187,73,'#eef0dd',6)+P('M62 78L105 52L124 67L147 58L193 82','none','#c6c6aa',5);
    if(place==='table')return R(568,32,132,96,'#f5d9b9',7)+P('M589 100L625 64L648 84L660 72L682 99','none','#deb284',5);
    return '';
  };
  const foot=(place,accent)=>{
    if(place==='water')return P('M0 303Q26 294 52 303T104 303T156 303M599 332Q625 323 651 332T703 332T755 332M48 389Q74 380 100 389T152 389M592 398Q618 389 644 398T696 398','none',accent,4);
    if(place==='grass')return P('M48 311l5-8M55 312l7-10M678 332l7-12M685 330l4-5M135 388l6-9M632 391l5-7','none',accent,4);
    if(place==='sand')return C(53,314,3,accent)+C(65,321,2,accent)+C(665,344,3,accent)+C(684,366,2,accent);
    if(place==='floor')return P('M150 270L60 440M350 270L316 440M550 270L590 440M0 343H760M0 392H760','none','#b89280',3);
    if(place==='path')return P('M25 351L80 349M664 365L720 367','none',accent,4);
    return R(0,383,760,57,accent);
  };
  // Normalized baselines make the items rest on the surface rather than float above it.
  const baseline={apple:92,banana:89,pear:96,carrot:88,bread:90,egg:90,cookie:91,cup:88,plate:85,spoon:97,bottle:93,bowl:84,teapot:84,bag:86,book:85,pencil:91,ruler:77,scissors:94,eraser:91,clock:92,lamp:89,umbrella:94,boot:87,hat:83,scarf:94,key:80,flower:95,leaf:91,mushroom:89,tree:91,butterfly:90,snail:85,bird:87,fish:77,duck:86,frog:85,turtle:85,kite:97,ball:92,drum:86,flute:76,guitar:92,horn:81,balloon:99,gift:89,candle:88,cake:86,basket:87,sock:91,broom:95,bell:87,cloud:76,moon:88,flowerpot:88,shoe:80,backpack:88,train:89,bus:86,sailboat:86,bicycle:83,rocket:97,bucket:86,shovel:93,comb:74,brush:89,telescope:93,camera:81,flashlight:70,birdhouse:97,acorn:91,shell:87,rock:80,fence:88,bench:88,house:90,flag:92,cap:72,cone:91,trashcan:86,wateringcan:81,icecream:93,watermelon:87,sandwich:85,towel:81,bulb:91};
  const cards=[];
  packs.forEach(([place,list],p)=>{
    const [bg,ground,accent]=backgrounds[place];
    list.forEach((row,i)=>{
      const id='reveal-'+String(cards.length+1).padStart(3,'0');
      const objects=row.split(' ').map(token=>{
        const [key,color]=token.split(':');
        if(!art[key]||!palette[color])throw Error('Unknown artwork key: '+token);
        return {key,color,word:color+' '+(names[key]||key)};
      });
      let [a,b]=objects;
      // Alternate sides and framing so position does not become predictable.
      if((p+i)%2)[a,b]=[b,a];
      const pair=[a,b], horizon=place==='water'?226:269;
      const panel=R(0,0,760,450,bg)+sky(place,bg,accent)+R(0,horizon,760,450-horizon,ground)+foot(place,accent);
      const picture=panel+pair.map((obj,j)=>{
        const x=j?445:103, ox=x+104, onWater=place==='water', size=2.08;
        const hover=['balloon','butterfly','kite'].includes(obj.key);
        const surface=(onWater?340:337)+((i+j*2)%3-1)*10;
        const bottom=surface-(hover?44:2), y=Math.round(bottom-baseline[obj.key]*size);
        return (onWater?P('M'+(ox-68)+' '+surface+'q17 -7 34 0t34 0t34 0t34 0','none',accent,3):E(ox,surface,hover?48:106,hover?7:16,accent))+
          '<g transform="translate('+x+' '+y+') scale('+size+')">'+art[obj.key](palette[obj.color])+'</g>';
      }).join('');
      const cue=article(a.word)+' '+a.word+' on the left and '+article(b.word)+' '+b.word+' on the right.';
      const on=place==='grass'?'on the grass':place==='sand'?'on the sand':place==='water'?'in the water':place==='floor'?'on the floor':'on a '+place;
      const description='There is '+cue+' Both are '+on+'.';
      const svg='<svg xmlns="http://www.w3.org/2000/svg" width="760" height="450" viewBox="0 0 760 450" id="'+id+'">'+picture+'</svg>';
      cards.push({id,image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),description,alt:description,credit:'Original illustration for Read the Picture',license:'Original artwork'});
    });
  });
  window.GUESS_CARDS=cards;
})();

