// Stable append-only IDs. Each line is a family of answers, each column a RoomRiot tier.
// Spellings after a slash resolve to the same answer and share the same uniqueness bonus.
const rdPartyKinds=[]
const partyExtras={
 soundcheck:'Keyboard,Harmonium;Synthesizer,Accordion;Organ,Electric piano;Concertina,Keytar;Theremin,Kalimba;Shruti box,Sampler',
 kitbag:'Net,Goalpost/goal post;Wicket,Stumps,Shoes;Basketball hoop/hoop,Skateboard,Bicycle/bike,Skipping rope/jump rope;Bails,Tennis net,Badminton net,Skates,Barbell,Dumbbell;Balance beam,Starting block,Stopwatch,Hurdle;Baseball rubbing mud,Climbing harness,Curling broom',
 sabzi:'Sapota/chikoo/chiku,Dates/date;Blueberry/blueberries,Apricot;Tamarind/imli;Persimmon,Salak,Longan;Wood apple;Tadgola/ice apple,Loquat',
 masala:'Garam masala,Chaat masala;Curry powder,Pav bhaji masala;Kitchen king masala,Chai masala;Za’atar,Italian seasoning;Five spice,Herbes de Provence;Ras el hanout,Berbere'
}
function partyBank(kind,title,question,groups){
 rdPartyKinds.push(kind)
 rdThemes[kind]=title
 rdRoot[kind]=rdPrompts.length
 const entries=[],variants=new Map(),subsets=[]
 for(const [prompt,line] of (partyExtras[kind]?[...groups,[null,partyExtras[kind]]]:groups)){
  const start=entries.length
  line.split(';').forEach((tier,t)=>tier.split(',').forEach(raw=>{
   const [name,...alt]=raw.trim().split('/')
   if(!name)return
   const labels=variants.get(name)||new Set()
   alt.forEach(v=>labels.add(v))
   variants.set(name,labels)
   entries.push({name,t})
  }))
  if(prompt)subsets.push([prompt,entries.slice(start)])
 }
 function add(text,list){
  const labels=new Map(),aliases={}
  list=list.filter(x=>{
   const keys=[x.name,...variants.get(x.name)].map(rdKey)
   const earlier=keys.map(k=>labels.get(k)).find(Boolean)
   const name=earlier||x.name
   for(const k of keys)labels.set(k,name)
   aliases[name]=[aliases[name],earlier&&x.name,...variants.get(x.name)].filter(Boolean).join('|')
   return !earlier
  })
  for(const name of Object.keys(aliases))if(!aliases[name])delete aliases[name]
  const rows=rdPoints.map((_,t)=>list.filter(x=>x.t===t).map(x=>x.name).join('|'))
  rdAdd(kind,text,null,rows,aliases,'Find a rare pick in our '+list.length+'-answer list. Aliases count.',title)
 }
 add(question,entries)
 for(const [prompt,list] of subsets)add(prompt,list)
}
partyBank('soundcheck','Sound check','A wedding band gets one more instrument. What do you bring?',[
 ['The mic is dead. Name a drum or percussion instrument.',
 'Drum/drums/drum kit/drum set,Tabla,Dhol;Dholak,Tambourine,Xylophone,Cymbals/cymbal,Bongo/bongos;Cajon/cajón,Conga/congas,Triangle,Maracas/maraca,Gong,Mridangam/mridangam drum;Djembe,Madal,Snare drum,Bass drum,Manjira/manjeera,Ghatam,Castanets;Pakhawaj/pakhavaj,Chenda,Timpani,Khanjira/kanjira,Marimba,Claves;Jal tarang/jaltarang,Thavil/tavil,Damru/damaru,Dhimay,Agogo,Handpan,Steelpan,Bells/bell'],
 ['Snap! Your instrument just broke a string. What were you playing?',
 'Guitar,Violin,Sitar;Ukulele/ukelele,Harp,Cello,Piano,Electric guitar;Bass guitar/bass/electric bass guitar,Acoustic guitar,Banjo,Veena/vina,Viola,Mandolin;Sarod,Santoor/santur,Sarangi,Double bass/upright bass;Ektara,Esraj,Oud,Lute,Harpsichord,Erhu;Rabab/rubab,Dilruba,Shamisen,Koto,Balalaika,Sur Bahar/surbahar,Zither,Dulcimer,Autoharp,Dotara'],
 ['One big breath. Which instrument do you play by blowing into it?',
 'Flute,Trumpet,Saxophone/sax;Harmonica/mouth organ,Clarinet,Shehnai/shenai,Trombone;Tuba,Bansuri,Recorder,Piccolo,Bagpipes/bagpipe;Oboe,French horn,Bassoon,Pan flute/panpipes,Kazoo;Didgeridoo/didjeridu,Bugle,Cornet,Melodica,Ocarina,Alto saxophone;Nadaswaram/nagaswaram/nadasvaram,Pungi/been,Shakuhachi,Euphonium,Conch/shankh,Bass clarinet,Whistle,Shofar,Bazooka']
])
partyBank('kitbag','Kit bag','The ball went over the wall. Name another piece of sports gear.',[
 ['Your coach says “safety first”. Name protective sports gear.',
 'Helmet,Gloves/glove,Pads;Knee pads/knee pad,Shin guards/shin pads/shin guard,Elbow pads/elbow pad,Mouthguard/gum shield;Swimming goggles/goggles,Boxing gloves,Cricket pads/batting pads,Chest guard/chest protector,Goalkeeper gloves;Abdominal guard/box/cup,Thigh pad/thigh guard,Arm guard,Wrist guards/wrist guard,Neck guard;Wicketkeeping gloves/wicket keeper gloves/wicket keeping gloves,Shoulder pads,Fencing mask,Rib guard;Scrum cap,HANS device,Thumb guard,Face cage,Neck brace,Back protector,Ankle guard'],
 ['Pick a piece of sports gear you swing, throw or shoot. No balls.',
 'Bat,Cricket bat,Racket/racquet;Tennis racket/tennis racquet,Badminton racket/badminton racquet,Hockey stick,Baseball bat,Golf club;Arrow,Javelin,Discus,Frisbee/flying disc,Shuttlecock/shuttle,Table tennis bat/ping pong paddle;Squash racket/squash racquet,Pickleball paddle,Hammer,Ice hockey stick,Dart/darts,Boomerang;Gilli,Polo mallet,Lacrosse stick,Driver,Putter,Softball bat;Cesta,Hurling stick/hurley,Padel racket/padel racquet,Shot put/shot'],
 ['Name gear for a pool, beach or water sport.',
 'Swimsuit/swimming costume,Swimming goggles/goggles;Surfboard,Swimming cap/swim cap,Life jacket/life vest,Snorkel;Fins/flippers,Kayak,Canoe,Wetsuit,Kickboard;Paddleboard/SUP,Bodyboard,Oar,Paddle,Water skis,Swim ring;Pull buoy,Wakeboard,Diving mask,Swim paddles,Pool noodle;Monofin,Nose clip,Spray skirt,Skimboard,Handplane,Surf ski,Rowboat,Swimming trunks/swim trunks,Swimming float,Surfboard leash']
])
partyBank('sabzi','Sabzi market','Fruit chaat for the whole family! Pick one fruit.',[
 ['The fruit seller points to a citrus fruit. Which one?',
 'Orange,Lemon,Lime;Sweet lime/mosambi/mausambi/mousambi,Kinnow/kinno,Grapefruit;Mandarin/mandarin orange,Tangerine,Pomelo/pummelo,Clementine;Blood orange,Kumquat,Yuzu,Key lime;Bergamot/bergamot orange,Citron,Calamansi,Seville orange;Sudachi,Kabosu,Buddha’s hand/buddhas hand,Ugli fruit/ugly fruit,Finger lime,Tangelo,Persian lime,Meyer lemon'],
 ['The outside can be red or purple. Name a non-citrus fruit.',
 'Apple,Grape/grapes,Strawberry/strawberries;Pomegranate/anar,Cherry/cherries,Plum,Dragon fruit/pitaya;Jamun/java plum/black plum,Lychee/litchi,Fig/anjeer,Passion fruit,Mango;Red banana,Rambutan,Mangosteen,Raspberry,Blackberry,Peach;Cranberry,Mulberry/shahtoot,Indian jujube/ber,Water apple,Nectarine;Kokum,Karonda,Blackcurrant,Acai berry/acai,Prickly pear'],
 ['Pick a fruit that can have green or yellow skin.',
 'Watermelon,Apple,Mango,Grape/grapes,Banana;Pineapple,Guava/amrud,Pear,Papaya,Lemon,Lime;Kiwi/kiwifruit,Jackfruit,Muskmelon/cantaloupe/kharbuja,Coconut,Avocado,Orange;Custard apple/sitaphal/sugar apple,Star fruit/carambola,Amla/Indian gooseberry,Sweet lime/mosambi/mausambi;Honeydew/honeydew melon,Durian,Passion fruit,Yellow plum,Yellow dragon fruit;Breadfruit,Bael,Quince,Greengage,Yuzu']
])
partyBank('masala','Masala dabba','Name a herb, spice or spice blend for the kitchen shelf.',[
 ['The tadka is sizzling. Name a spice used whole or ground in Indian cooking.',
 'Turmeric/haldi,Cumin/jeera,Chilli/chili/mirchi/lal mirch/red chilli/chilli powder,Black pepper/pepper/kali mirch;Mustard seeds/mustard/rai/sarson,Clove/cloves/laung,Cinnamon/dalchini,Cardamom/elaichi/green cardamom,Coriander seeds/dhania/coriander;Asafoetida/hing/heeng,Fennel/saunf,Carom seeds/ajwain,Star anise,Bay leaf/tej patta,Ginger/adrak;Fenugreek seeds/methi/methi dana,Nutmeg/jaiphal,Saffron/kesar,Black cardamom/badi elaichi,Nigella seeds/kalonji;Mace/javitri,Poppy seeds/khus khus,Amchur/amchoor/dry mango powder,Anardana,Black cumin/shahi jeera;Stone flower/dagad phool/kalpasi,Long pepper/pippali,Kabab chini/cubeb,Radhuni,Marathi moggu,Garlic/lahsun,Paprika,White pepper,Mustard powder'],
 ['Your kitchen garden needs a herb grown for its leaves. Which one?',
 'Mint/pudina/mint leaves/pudina leaves,Coriander/dhania/cilantro,Basil;Curry leaves/curry leaf/kadi patta/kadhi patta,Holy basil/tulsi,Parsley,Oregano;Thyme,Rosemary,Fenugreek/methi/kasuri methi,Dill/suva,Chives;Sage,Lemongrass,Bay leaf/tej patta,Thai basil,Tarragon;Marjoram,Spearmint,Peppermint,Lemon balm,Chervil;Shiso,Savory,Lovage,Culantro,Indian borage/ajwain leaves']
])
partyBank('rollcall','Roll call','No plates left! Name a food usually served rolled up.',[
 ['A roll in one hand, chutney in the other. Name a savoury rolled dish.',
 'Roll,Wrap,Spring roll/spring rolls,Dosa;Kathi roll/kati roll/kathi rolls/kati rolls,Frankie/franky,Burrito,Shawarma,Sushi/sushi roll,Masala dosa;Egg roll,Paneer roll,Chicken roll,Veg roll/vegetable roll,Falafel wrap,Chicken wrap;Khandvi,Patra/alu vadi,Roomali roti roll/rumali roti roll,Enchilada,Taquito,Kebab roll;Kimbap/gimbap,Maki/maki roll,Summer roll/rice paper roll,California roll,Cabbage roll,Paneer frankie;Lumpia,Sarma,Involtini,Cheung fun,Chimichanga,Flauta,Veg frankie,Chicken frankie,Paneer wrap,Hummus wrap,Paneer kathi roll,Chicken kathi roll'],
 ['The dessert counter has a spiral or rolled treat. Name one.',
 'Cinnamon roll/cinnamon bun,Swiss roll;Jalebi,Chocolate roll,Ice cream roll/rolled ice cream,Crepe/crêpe;Wafer roll,Jam roll,Jelly roll,Chocolate Swiss roll,Cake roll;Kaju roll,Kaju pista roll,Pista roll,Pinwheel cookie,Yule log/buche de noel;Cannoli/cannolo,Strudel/apple strudel,Roulade,Rugelach,Patishapta;Nieuwjaarsrolletje,Ensaimada,Palmiers/palmier,Poppy seed roll']
])
partyBank('wrist','Hands up','Your hands or wrists are in the photo. What might you be wearing on them?',[
 ['No sleeves in sight. Name jewellery or an accessory worn on the wrist.',
 'Watch/wristwatch,Bracelet,Bangle/bangles;Smartwatch,Friendship band,Wristband,Kada/kara;Fitness tracker/fitness band,Charm bracelet,Rakhi,Sweatband,Hair tie;Scrunchie,Cuff bracelet,Beaded bracelet,Chain bracelet,Kalava/mauli;Tennis bracelet,Chooda/chuda,Braided bracelet,Leather bracelet;Haath phool/hathphool,Link bracelet,Paracord bracelet,Slap bracelet'],
 ['Name something worn on a hand or finger. Skip wristwear.',
 'Ring,Gloves/glove;Wedding ring/wedding band,Engagement ring,Mittens/mitten,Nail polish;Boxing gloves,Rubber gloves,Diamond ring,Henna/mehndi/mehendi,Fake nails/false nails;Thimble,Thumb ring,Oven mitt,Signet ring,Goalkeeper gloves,Winter gloves;Fingerless gloves,Golf glove,Batting gloves,Class ring,Claddagh ring;Papal ring,Finger cot,Archery tab/finger tab,Pinky ring,Knuckle ring,Promise ring,Wedding gloves,Cricket gloves,Disposable gloves']
])
// Unlike the single-use tiles, these prompts allow letters to be reused.
for(const phrase of ['HAPPY NEW YEAR','TRAIN LATE','SANGEET NIGHT','MUMBAI RAINS','PANI PURI','DIWALI PARTY','MASALA CHAI','MOVIE NIGHT','FAMILY DINNER','CHAAT COUNTER','BIRTHDAY CAKE','WEDDING SEASON']){
 const letters=new Set(rdKey(phrase))
 for(const n of [4,5])rdPrompts.push({kind:'word',topic:'Encore',prompt:'Use '+phrase+' to make a '+n+'-letter English word. Repeats allowed!',hint:'Reuse any letter as often as you like. No proper names.',accept:w=>w.length===n&&[...w].every(l=>letters.has(l))})
}
