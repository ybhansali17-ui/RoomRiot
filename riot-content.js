/* Original RoomRiot content and content selection, shared by all clients. */
function lines(s){return s.trim().split('\n').filter(Boolean).map(x=>x.split('|'))}
const riotQuestionBank={
  12:lines(`
👨‍🚀🇮🇳🔴🛰️|Mission Mangal|Swades|Rocketry|Krrish
👩‍🎓📚👩‍🏫🗣️|Hichki|Queen|Fashion|Piku
👩‍🎓🎤🏆|Student of the Year|Dangal|Black|Queen
👨‍🍳🍝🧳🇮🇳|Chef|Lunchbox|Piku|Badhaai Ho
📦🍱💌🚆|The Lunchbox|Piku|Lunchbreak|Barfi!
🚗👴👩🛣️|Piku|Highway|Queen|Tamasha
🏒👩‍🏫🇮🇳|Chak De! India|Dangal|Gold|83
🥊👧🏆|Mary Kom|Sultan|Dangal|Chak De! India
🎸🎤❤️💔|Rockstar|Gully Boy|Fashion|Dil Chahta Hai
👨‍🦯🎹🔍|Andhadhun|Kahaani|Drishyam|Talvar
🇮🇳🕵️‍♀️💍|Raazi|Ek Tha Tiger|War|Naam Shabana
👨‍👩‍👧📅🔍|Drishyam|Talaash|Dangal|Special 26
🦸‍♂️🦹‍♂️🇮🇳|Krrish|PK|Barfi!|Ra.One
🐅🕵️‍♂️💥|Ek Tha Tiger|War|Tiger Shroff|Baby
🏃‍♂️🏅🇮🇳|Bhaag Milkha Bhaag|83|Gold|Dangal
🎬👻💃🏘️|Stree|Bhediya|Roohi|Bhool Bhulaiyaa
👦📚🧑‍🏫🎨|Taare Zameen Par|3 Idiots|Hichki|English Vinglish
🧕🤝🇮🇳🚌|Bajrangi Bhaijaan|My Name Is Khan|Veer-Zaara|Swades
👩‍👧🇺🇸🗣️|English Vinglish|Queen|Dear Zindagi|Piku
👨‍🚀💧🏘️|Swades|Mission Mangal|Interstellar|Rocketry
🍿🤴💍👻|Om Shanti Om|Main Hoon Na|Happy New Year|Dostana
🎭💔🌍|Tamasha|Cocktail|Barfi!|Rockstar
👮‍♂️🐯🚨|Singham|Dabangg|Simmba|Sooryavanshi
👭🛣️🌊🎉|Veere Di Wedding|Queen|Piku|Dil Dhadakne Do
🏏👨‍🦳🏆1️⃣9️⃣8️⃣3️⃣|83|Lagaan|Iqbal|Jersey
`),
  13:lines(`
A five-over innings has how many legal balls?|30|25|36|32
You need 18 from 6 balls. What is the required run rate?|18|12|9|6
A batter scores 36 off 18 balls. What is the strike rate?|200|150|180|120
A bowler gives 21 in 3 overs. Economy?|7|6|8|9
A team hits four sixes in a row. Runs from them alone?|24|20|16|28
What is a score of zero by a dismissed batter called?|Duck|Maiden|Bye|Yorker
A bowler concedes no runs in an over. What is it?|Maiden|Hat trick|Century|Powerplay
Three wickets on three consecutive legal balls is a…|Hat trick|Maiden|Triple century|Follow-on
Three fours and two sixes total how many runs?|24|20|18|28
A batter has 47. How many more runs for fifty?|3|4|5|2
6.2 overs means how many legal balls?|38|36|42|40
In a 10-over innings, 7.3 overs have been bowled. Balls left?|15|17|18|13
Team A 64. Team B 61 with 1 ball. Runs needed to win?|4|3|5|2
A bowler gives 32 in four overs. Economy?|8|6|7|9
A batter scores 25 off 20. Strike rate?|125|120|150|100
How many runs is a boundary that bounces before the rope?|4|6|2|3
What is the maximum usual number of fielding players on a standard team?|11|10|12|9
If a batter scores 100, it is called a…|Century|Half-century|Maiden|Duck
A match is tied when both teams have the same…|Total runs|Number of wickets always|Run rate always|Number of fours
How many sets of stumps form the two wickets on a pitch?|2|3|4|1
A set of cricket stumps contains how many stumps?|3|2|4|5
Two 6s, a 4 and a single make…|17|15|19|16
A chase needs 9 from 3 legal deliveries. Two fours follow. Runs still needed?|1|2|3|0
What is a yorker aimed near?|A batter's feet|The boundary|The clouds|The wicketkeeper's shoulder
Five legal dot balls and a six in an over give how many runs?|6|5|11|10
`),
  14:lines(`
Which snack is made with puffed rice, chutneys and sev?|Bhel puri|Idli|Dabeli|Jalebi
Which dish combines a spicy mashed vegetable curry with buttery buns?|Pav bhaji|Dal baati|Khandvi|Dosa
Which is a thin fermented rice-and-lentil crepe?|Dosa|Thepla|Bhakri|Idli
Which steamed Gujarati snack can be made by fermenting rice-and-lentil batter?|Dhokla|Khandvi|Samosa|Jalebi
What is rolled into thin yellow strips with mustard seeds?|Khandvi|Kachori|Pakora|Modak
Which dessert is associated with sweetened reduced milk and rice?|Kheer|Sev puri|Misal|Thepla
Which snack is a triangular pastry with a savory filling?|Samosa|Jalebi|Idli|Rasgulla
What is a round, hollow crisp filled with spicy water?|Pani puri|Dosa|Vada pav|Dabeli
Which sweet is a steamed dumpling often filled with jaggery and coconut?|Modak|Gulab jamun|Barfi|Jalebi
Which flatbread is associated with fenugreek leaves?|Methi thepla|Naan|Idli|Puran poli
Which Maharashtrian dish is made from flattened rice?|Poha|Upma|Pav bhaji|Dhokla
Which dish is made with semolina and often vegetables?|Upma|Kheer|Dabeli|Jalebi
Which dish combines small lentil fritters with yogurt?|Dahi vada|Dal baati|Pav bhaji|Samosa
Which sweet consists of milk dumplings soaked in syrup?|Gulab jamun|Thepla|Khandvi|Bhakri
Which drink is made by blending yogurt with water?|Lassi|Kokum soda|Coffee|Lemon soda
What is a soft white rice-and-lentil steamed cake?|Idli|Dosa|Puri|Paratha
Which is a stuffed flatbread commonly served with curd?|Paratha|Jalebi|Rasgulla|Khandvi
Which snack uses thin crisp wafers topped with potato, chutney and sev?|Sev puri|Rasgulla|Idli|Puran poli
Which is a round crisp deep-fried snack with filling?|Kachori|Dosa|Lassi|Kheer
Which sweet flatbread often has a lentil-and-jaggery filling?|Puran poli|Roti|Thepla|Bhakri
Which ingredient gives a mango lassi its fruit flavor?|Mango|Papaya|Orange|Banana
Which South Indian accompaniment is a lentil and vegetable stew?|Sambar|Kadhi|Kokum|Chaas
Which Indian street snack contains a patty called a vada?|Vada pav|Dabeli|Pani puri|Bhel
Which item is traditionally eaten with chole?|Bhatura|Idli|Jalebi|Dhokla
Which is a thin crispy wafer made from lentil flour?|Papad|Modak|Gulab jamun|Rasgulla
`),
  15:lines(`
Three engineering students challenge their college's obsession with grades.|3 Idiots|Chhichhore|Student of the Year|Fukrey
A teacher helps a child who struggles to read and write.|Taare Zameen Par|Hichki|Black|Stanley Ka Dabba
A scientist returns from the US and reconnects with an Indian village.|Swades|Mission Mangal|Chak De! India|Rocketry
An aspiring musician in Mumbai discovers rap battles.|Gully Boy|Rock On!!|Rockstar|Dil Chahta Hai
A family drama unfolds on a luxury cruise.|Dil Dhadakne Do|Zindagi Na Milegi Dobara|Piku|Dil Chahta Hai
An alien searches for a lost device and questions religious customs.|PK|Koi Mil Gaya|Krrish|Ra.One
An athlete's life story follows a runner nicknamed the Flying Sikh.|Bhaag Milkha Bhaag|83|Gold|Dangal
A coach trains India's women's hockey team.|Chak De! India|Mary Kom|Sultan|Dangal
A kind man helps a lost young girl return to Pakistan.|Bajrangi Bhaijaan|Veer-Zaara|Raazi|Swades
A lunchbox meant for a husband is mistakenly delivered to an unrelated office worker.|The Lunchbox|Piku|Chef|Dear Zindagi
A pianist gets caught up in a mystery involving a murder.|Andhadhun|Talaash|Kahaani|Drishyam
A woman joins an English-speaking class in New York.|English Vinglish|Queen|Jab We Met|Piku
An eccentric father travels with his daughter from Delhi to Kolkata.|Piku|Tamasha|Highway|Queen
A small town is haunted by a female spirit and men fear disappearing.|Stree|Roohi|Bhediya|Kahaani
Friends search for their missing college buddy years after graduation.|3 Idiots|Chhichhore|Dil Chahta Hai|Fukrey
A father protects his family after a crime, using clever planning.|Drishyam|Special 26|Kahaani|Andhadhun
A young Indian woman marries into Pakistan to become an intelligence agent.|Raazi|War|Naam Shabana|Ek Tha Tiger
A deaf and mute man forms a bond with a young autistic woman.|Barfi!|Black|Piku|Tamasha
A pregnant woman comes to Kolkata searching for her missing husband.|Kahaani|Queen|Raazi|Andhadhun
A man becomes a wrestler to win back respect and love.|Sultan|Dangal|Mary Kom|Gold
A film about India's 1983 cricket World Cup-winning team.|83|Lagaan|Iqbal|Jersey
Villagers challenge British officers to a cricket match over taxes.|Lagaan|83|Gully Boy|Swades
A man and woman meet on a train and embark on a journey together.|Jab We Met|Queen|Piku|Cocktail
Former members of a rock band reunite after years apart.|Rock On!!|Rockstar|Gully Boy|Tamasha
Two people meet in Corsica and hide their real identities.|Tamasha|Cocktail|Queen|Piku
`),
  16:lines(`
What would we choose for a picnic?|Sandwiches|Pav bhaji|Pizza|Biryani
Which wedding event has the best music?|Sangeet|Mehendi|Reception|Baraat
Which weekend plan would the group pick?|Movie night|Cricket|Cafe hopping|Road trip
Best way to cool down in Mumbai summer?|Ice cream|Cold coffee|Lassi|Nimbu pani
Most likely group chat topic?|Food|Travel|Memes|Gossip
Which would be hardest for the group to give up?|Phone|Chai|Music|Dessert
Favorite late night snack?|Maggi|Popcorn|French fries|Dosa
What would we do with a free Sunday?|Sleep|Play sports|Meet friends|Binge watch
Which destination for a quick getaway?|Lonavala|Alibaug|Goa|Pune
Which is the group's favorite kind of party?|House party|Game night|Wedding dance floor|Karaoke
Which fruit would everyone choose?|Mango|Watermelon|Grapes|Strawberry
Which accessory tends to be forgotten?|Charger|Umbrella|Wallet|Keys
What should the host order first?|Snacks|Dessert|Drinks|Main course
Who does everyone become at a party?|DJ|Photographer|Food critic|Comedian
Which superpower would everyone pick?|Teleportation|Time travel|Mind reading|Invisibility
Most annoying thing at a movie cinema?|Talking|Phone glow|Late arrivals|Snacks noise
Best monsoon snack?|Pakora|Vada pav|Bhutta|Samosa
Best school lunch break treat?|Sandwich|Chips|Chocolate|Samosa
What would the group play on a long train journey?|Cards|Antakshari|Guessing games|Sleep
What would make this party better?|Music|More snacks|More games|More friends
Which dessert wins?|Ice cream|Gulab jamun|Brownie|Jalebi
Most likely group order from a café?|Cold coffee|Chai|Hot chocolate|Lemonade
If the group got a surprise free day?|Shopping|Beach|Stay home|Adventure park
Which team name would you pick?|Chaos Crew|Snack Squad|The Goats|Plot Twist
`)
}
const riotFacts=lines(`
A triangle has three sides.|True
A standard deck of cards has 52 cards without jokers.|True
A square has five corners.|False
A hexagon has six sides.|True
A full turn is 360 degrees.|True
A dozen means 10.|False
A leap year has 366 days.|True
A kilometre has 100 metres.|False
A week has seven days.|True
A litre contains 1000 millilitres.|True
The number 2 is prime.|True
The number 21 is prime.|False
One hour has 60 minutes.|True
Three hours have 180 minutes.|True
A chessboard has 64 squares of unit size.|True
A circle has four corners.|False
An octagon has eight sides.|True
Half of one hundred is fifty.|True
A standard cricket over has eight legal balls.|False
A batter reaches a half-century at 50 runs.|True
The sun is a planet.|False
A rainbow is commonly described with seven colours.|True
The Earth has two natural moons.|False
Water freezes at 0°C at standard atmospheric pressure.|True
A kilogram equals a thousand grams.|True
The opposite of North is West.|False
A rectangle always has four right angles.|True
A cube has six faces.|True
A minute contains a hundred seconds.|False
If you roll two standard dice, the highest total is 12.|True
A square is a rectangle.|True
`)
const riotEmoji=lines(`
🌧️🐱🐶|Raining cats and dogs|Animal shelter|Dog days|Storm chasers
🧊🪓|Break the ice|Cold shoulder|Ice cream|Frozen lake
⏰🪰|Time flies|Alarm clock|Bed bugs|Fly away
🍰👌|Piece of cake|Bake off|Sweet tooth|Birthday party
🐝➡️🔙|Be right back|Honey bee|Back seat|Fly away
🐘🏠|Elephant in the room|Jungle house|Animal kingdom|Big house
💡🧠|Bright idea|Light switch|Brain freeze|Mind the gap
🚀🌕|Shoot for the moon|Space station|Starfish|Moonwalk
🦋🫃|Butterflies in your stomach|Hungry insect|Flying lunch|Full house
🤫🤐|Zip your lips|Open book|Loud mouth|Silent disco
🐱👅|Cat got your tongue|Hungry cat|Pet food|Cat walk
🍎👁️|Apple of my eye|Fruit salad|An apple a day|Eye contact
👀🏆|Eyes on the prize|Lucky draw|Winner takes all|Golden eyes
🛋️🥔|Couch potato|Potato chips|Living room|Lazy Sunday
📖🪱|Bookworm|Open book|Page turner|Reading glasses
💔|Broken heart|Heart of gold|Cold heart|Love letter
🧠❄️|Brain freeze|Cold weather|Ice breaker|Snow day
🐎🔒|Hold your horses|Stable door|Horse race|Ride home
🎵🎧|Music to my ears|Sound check|Sing along|Dance floor
🌅⏰🐦|Early bird|Sunset|Morning coffee|Night owl
🌙🦉|Night owl|Moonwalk|Early bird|Bedtime story
🙏🤞|Fingers crossed|High five|Hand shake|Goodbye
🦶🥶|Cold feet|Toothache|Ice cream|Chilly night
🧂🤏|Take it with a grain of salt|Sweet tooth|Spice rack|Salt shaker
🔥💺|Hot seat|Warm blanket|Fire drill|Red chair
🐟🏜️|Fish out of water|Deep sea|Swimming pool|Fishing rod
🪙🗣️|Money talks|Quiet as a mouse|Golden ticket|Silver lining
⛅9️⃣|On cloud nine|Rainy day|High five|Ninth floor
🐢🏁|Slow and steady|Turtle shell|Fast track|Finish line
💰🌳|Money doesn't grow on trees|Tree house|Cash cow|Green leaves
`)
const riotNear=lines(`
How many minutes are in a day?|1440
How many seconds are in 15 minutes?|900
How many days are in a non-leap year?|365
How many dots in total are on two standard dice?|42
How many legal balls in 20 cricket overs?|120
How many minutes in two weeks?|20160
How many squares of unit size on a chessboard?|64
How many grams in 2.5 kilograms?|2500
How many millilitres in 3 litres?|3000
How many letters in the English alphabet?|26
How many centimetres in 3 metres?|300
How many seconds in 2 hours?|7200
How many minutes in 3 days?|4320
How many cards in four standard decks without jokers?|208
How many legal deliveries have been bowled after 7 overs and 4 balls?|46
A 200-seat hall is 65% full. How many people?|130
How many days in April, June and July combined?|91
How many minutes in 4.5 hours?|270
How many rupees are five ₹200 notes plus three ₹50 notes?|1150
How many seconds in 2.5 minutes?|150
`)
const riotRare=lines(`
A fruit in a juice|Mango|Orange|Apple|Watermelon|Guava|Pineapple
A sound at a wedding|Dhol|Claps|Music|Laughter|Cheers|Bells
A thing you forget to pack|Toothbrush|Charger|Socks|Umbrella|Wallet|Bottle
A perfect Sunday|Sleeping|Cafe|Cricket|Movie|Road trip|Shopping
A place in Mumbai|Marine Drive|Bandra|Juhu|Dadar|Colaba|Goregaon
A snack on a train|Samosa|Vada pav|Chips|Sandwich|Biscuit|Tea
A colour for a sports jersey|Red|Blue|Green|Yellow|Pink|Black
A pet name|Mochi|Coco|Bruno|Milo|Oreo|Kiwi
A photo pose|Peace sign|Thumbs up|Pout|Smile|Heart hands|Arms folded
A hobby|Drawing|Gaming|Travel|Reading|Cooking|Music
A fictional superpower|Flight|Teleportation|Time travel|Invisibility|Speed|Mind reading
A sweet treat|Brownie|Ice cream|Cake|Jalebi|Ladoo|Chocolate
A board game night item|Dice|Timer|Cards|Chips|Pen|Paper
A sound effect|Pop|Ding|Zap|Whoosh|Boom|Click
A season|Summer|Monsoon|Winter|Spring|Autumn|Festive season
A shade|Teal|Coral|Lavender|Lime|Maroon|Ivory
A thing at an airport|Suitcase|Passport|Ticket|Trolley|Coffee|Gate
A phone app category|Music|Games|Maps|Camera|Messages|Calendar
A dessert topping|Nuts|Chocolate|Fruit|Sprinkles|Caramel|Cream
A birthday gift|Book|Perfume|Shoes|Watch|Flowers|Headphones
`)
const riotSocial=lines(`
Pick one snack for the whole room.|Pizza|Vada pav|Dosa|Maggi
The perfect room soundtrack?|Disco|Hindi pop|EDM|Retro
Your ideal weekend?|Beach|Mountains|Home|City
A superpower for one day?|Teleport|Flight|Time travel|Invisibility
The best movie night genre?|Comedy|Thriller|Romance|Action
What would we order at a wedding?|Chaat|Pasta|Dessert|Dosa
Pick a colour for the team jersey.|Purple|Red|Blue|Green
The best game night snack?|Popcorn|Chips|Samosa|Nachos
Where should the group travel?|Goa|Jaipur|Manali|Udaipur
Best way to spend a rainy evening?|Chai|Movie|Cards|Sleep
What would everyone bring on a road trip?|Music|Snacks|Pillow|Camera
If you could only keep one app?|Music|Maps|Camera|Messages
What matters most in a group trip?|Food|Friends|Sleep|Photos
What's the best kind of dessert?|Ice cream|Cake|Jalebi|Brownie
Pick the best team mascot.|Tiger|Penguin|Panda|Fox
Choose a mysterious door.|Red|Blue|Green|Yellow
`)
const riotPunchlines=[
'Your friend says they are five minutes away. What happens next?',
'Invent a completely unnecessary luxury upgrade for a phone.',
'What would a ticket collector announce in a train full of comedians?',
'What is the worst thing to say just before a group photo?',
'What would your wallet text you after a shopping trip?',
'Give a bad slogan for a gym that sells samosas.',
'What is your secret talent that nobody asked for?',
'The DJ plays only one sound. What should it be?',
'What should a fictional Mumbai weather app say during a downpour?',
'What would a forgotten umbrella post on social media?',
'Name a restaurant where the food always arrives late.',
'What is the least useful thing to put on a wedding invitation?',
'What would your alarm clock say when you hit snooze ten times?',
'Write a review of your friend’s terrible parking skills.',
'Invent an excuse for losing a board game.',
'Name the superhero who can always find parking.',
'What is the most suspicious message from a food delivery app?',
'What would your fridge say at 2 AM?',
'What is a funny name for a group that never confirms plans?',
'Imagine a robot trying to bargain at a street market. What does it say?'
]
const riotDrawing=['DJ octopus','Dinosaur in a taxi','Dancing teapot','Superhero samosa','Penguin on vacation','A cat in a cricket helmet','A robot eating noodles','Sunflower wearing headphones','Train on the moon','Pizza with sunglasses','Airplane made of fruit','A grumpy mango','A tiny dragon in a cafe','A chicken in a tuxedo','A roller-skating elephant','A potato astronaut','A masked watermelon','A confused camel','A dog with a selfie stick','A magician making chai']
/* The images below were created for RoomRiot. Questions use visually verified details. */
const riotScenes=[
{name:'The Mumbai café',questions:lines(`
What colour was the bicycle outside?|Red|Blue|Green|Black
What colour was the backpack by the table?|Blue|Yellow|Purple|Red
What was on the woman's head?|Sunglasses|Hat|Headphones|Scarf
What was the wall colour?|Teal|Pink|Orange|White
What was on the table besides the cup and flowers?|Phone|Laptop|Newspaper|Umbrella
What colour were the pendant lamps?|Yellow|Blue|Red|Green
Which landmark was visible through the window?|Gateway of India|Taj Mahal|India Gate|Qutub Minar
`)},
{name:'Cricket stadium',questions:lines(`
What score was shown on the scoreboard?|245/6|154/4|200/5|264/3
What number was printed on a blue jersey?|18|7|10|45
What colour was the front spectator's cap?|Red|Green|Black|Yellow
What colour was the ticket kiosk?|Blue|Red|Green|White
Which flag was flying?|India|Japan|Brazil|France
What item was leaning beside the kiosk?|Cricket bat|Tennis racket|Umbrella|Hockey stick
What time was on the digital clock?|16:37|12:15|18:45|15:30
`)},
{name:'Hospital reception',questions:lines(`
What colour was the visitor's umbrella?|Red|Blue|Yellow|Green
What colour were the waiting chairs?|Orange|Purple|White|Black
What colour was the nurse's uniform?|Blue|Pink|Green|White
What was behind the reception desk?|Pink flowers|A television|A bicycle|A bookshelf
What was near the elevator?|Water cooler|Coffee machine|A vending cart|Hospital bed
What was the seated woman doing?|Reading a book|Using a laptop|Eating|Sleeping
Which symbol was on the wall behind the desk?|Green cross|Red heart|Blue star|Yellow circle
`)},
{name:'Supermarket',questions:lines(`
What colour was the shopping trolley?|Green|Red|Blue|Orange
Which yellow fruit was displayed in bunches at the lower left?|Bananas|Kiwi|Strawberries|Grapes
What picture was on the sign above the produce section?|Apple|Pineapple|Watermelon|Mango
What was on the sign above the right shelves?|Cheese|Milk jug|Bread|Fish
What item was being bought at the counter?|Eggs|Pizza|Potatoes|Bananas
What colour was the cashier's apron?|Green|Red|Purple|Blue
What image was on the middle hanging sign?|Carrot|Banana|Lemon|Chilli
`)}
]
const riotMemes=[
['When the group bill finally arrives…','When you hear the plan costs twice as much…','Shocked'],
['The wedding DJ plays your favourite track.','When everyone finally agrees to Goa.','Celebrating'],
['Your friend tells the same old joke again.','When the plan is postponed for the fifth time.','Unimpressed'],
['Someone asks you to explain the rules you never read.','When the directions contradict each other.','Confused'],
['Your team wins on the last ball.','You get the final chair in Musical Chairs.','Excited'],
['An early morning train after a late night party.','The host says just one more round at 2 AM.','Sleepy'],
['Your friend says they are definitely on the way.','Someone claims they never touched the snacks.','Skeptical'],
['Tickets finally confirmed after a long wait.','When you receive great news on your phone.','Delighted'],
['The café receipt has a surprise extra zero.','When the budget spreadsheet gets scary.','Stressed'],
['Your friend makes absolutely no sense and you cannot stop laughing.','The funniest punchline wins the room.','Laughing'],
['You ace the game without practicing.','The team captain knows the answer.','Smug'],
['Your teammate taps before the music stops.','When you remember you forgot the keys.','Facepalm']
]
const riotSpyPairs=lines(`
Chai|Coffee
Train|Metro
Beach|Swimming pool
Cricket|Baseball
Pizza|Sandwich
Piano|Guitar
Mango|Peach
Cinema|Theatre
Hospital|Clinic
Museum|Gallery
Hotel|Resort
Dhol|Drum
Restaurant|Cafe
Suitcase|Backpack
Raincoat|Umbrella
Library|Bookstore
Samosa|Kachori
Badminton|Tennis
Birthday|Anniversary
Airplane|Helicopter
`)
const riotTimeline=lines(`
Arrange the numbers from smallest to largest.|7|24|53|91
Arrange these steps from the recipe: boil water, add tea and milk, then serve.|Boil water|Add tea leaves|Add milk|Strain and serve
Arrange a cricket innings by over number.|1st over|5th over|10th over|20th over
Arrange a train journey.|Book ticket|Reach station|Board train|Arrive at destination
Arrange the seasons in the usual order starting with spring.|Spring|Summer|Autumn|Winter
Arrange these durations from shortest to longest.|1 second|1 minute|1 hour|1 day
Arrange by mass from smallest to largest.|1 gram|10 grams|1 kilogram|1 tonne
Arrange the Indian currency values from smallest to largest.|₹10|₹50|₹200|₹500
Arrange the steps of baking a cake.|Mix batter|Pour in tin|Bake|Cool and serve
Arrange these times from earliest to latest.|06:30|09:45|14:15|21:10
Arrange the units from shortest to longest.|Millimetre|Centimetre|Metre|Kilometre
Arrange these stages of a party.|Send invitations|Prepare snacks|Welcome guests|Say goodbye
Arrange alphabetically.|Badminton|Cricket|Football|Tennis
Arrange by number of sides.|Triangle|Square|Pentagon|Hexagon
Arrange the months in calendar order.|January|April|August|December
Arrange the numbers from largest to smallest.|900|250|42|3
Arrange these steps in order.|Choose a book|Open the book|Read the chapters|Finish the book
Arrange these stages of a race.|Warm up|Starting line|Run|Cross finish
`)
let riotUsed=new Map(),riotRecent=null
const RIOT_RECENT_KEY='roomriot-content-history-v2',RIOT_RECENT_MAX=1800
function promptFingerprint(key,row){
 // Generic instructions such as "Pick the false statement" must include the actual cards.
 if(Array.isArray(row)){
  if(key==='memes'||key==='portraitClues')return key+'|'+row.join('|')
  let first=String(row[0]).trim().toLowerCase()
  if(['lie','compare','timeline','category'].includes(key)||/^(pick the false statement|which (duration|mass|number|fraction|value|length|temperature|money total|liquid volume)|arrange |order )/.test(first))return first+'|'+row.slice(1).map(x=>String(x).toLowerCase()).sort().join('|')
  return first
 }
 return key+'|'+String(row).trim().toLowerCase()
}
function recentPrompts(){
 if(riotRecent)return riotRecent
 try{riotRecent=JSON.parse(localStorage.getItem(RIOT_RECENT_KEY)||'[]');if(!Array.isArray(riotRecent))riotRecent=[]}catch{riotRecent=[]}
 return riotRecent
}
function rememberPrompt(key,row){
 const id=promptFingerprint(key,row),recent=recentPrompts()
 const pos=recent.indexOf(id);if(pos>=0)recent.splice(pos,1);recent.push(id)
 if(recent.length>RIOT_RECENT_MAX)recent.splice(0,recent.length-RIOT_RECENT_MAX)
 try{localStorage.setItem(RIOT_RECENT_KEY,JSON.stringify(recent))}catch{}
 return row
}
function uniquePrompt(key,entries){
 if(!entries.length)return null
 const recent=recentPrompts(),seen=new Set(recent),used=riotUsed.get(key)||new Set(),map=new Map()
 for(let row of entries){let id=promptFingerprint(key,row);if(!map.has(id))map.set(id,row)}
 let ids=[...map.keys()],available=ids.filter(id=>!used.has(id)&&!seen.has(id))
 if(!available.length)available=ids.filter(id=>!used.has(id))
 if(!available.length){used.clear();available=ids}
 // When a bank is exhausted, cycle through least-recently seen content first.
 let unseen=available.filter(id=>!seen.has(id)),pool=unseen.length?unseen:available.sort((a,b)=>recent.indexOf(a)-recent.indexOf(b)).slice(0,Math.max(1,Math.ceil(available.length/5)))
 let id=pick(pool),row=map.get(id);used.add(id);riotUsed.set(key,used);return rememberPrompt(key,row)
}
function resetRiotPrompts(){riotUsed.clear()}
function riotBank(i){
 return i===7?riotFacts:i===8?riotEmoji:i===6?riotNear:i===10?[...rare,...riotRare]:i===16?[...bank[16],...riotQuestionBank[16]]:riotQuestionBank[i]?[...bank[i],...riotQuestionBank[i]]:[]
}
