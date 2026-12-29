/* RoomRiot V8: original, offline, stable question library and procedural variants.
   Each quiz row is [prompt, correct, ...distractors]. */
const addRows=(target,s)=>target.push(...lines(s))
addRows(riotFacts,`
A spider has eight legs.|True
An insect has eight legs.|False
An adult butterfly has six legs.|True
A dolphin is a fish.|False
Penguins can fly through the air.|False
A crocodile is a reptile.|True
An octopus has eight arms.|True
A bat is a mammal.|True
A whale breathes through gills.|False
A tomato is botanically a fruit.|True
Bamboo is a type of grass.|True
The heart pumps blood.|True
The lungs pump blood around the body.|False
The Earth orbits the Sun.|True
The Moon produces its own visible light.|False
Mars is closer to the Sun than Earth is.|False
Venus is a planet.|True
Jupiter is larger than Earth.|True
Mercury is a moon of Jupiter.|False
Light travels faster than sound in air.|True
Sound can travel through empty space without matter.|False
A magnet attracts every metal.|False
Ice is solid water.|True
Steam condenses into liquid water when cooled sufficiently.|True
A compass needle is affected by Earth's magnetic field.|True
A thermometer measures distance.|False
The chemical symbol for oxygen is O.|True
The chemical symbol for gold is Ag.|False
Carbon dioxide contains oxygen atoms.|True
Table salt is commonly sodium chloride.|True
A kilometre is longer than a mile.|False
A metre has 100 centimetres.|True
A millimetre is longer than a centimetre.|False
A tonne is 1000 kilograms.|True
Two hours contain 120 minutes.|True
A fortnight is 14 days.|True
February always has 28 days.|False
September has 31 days.|False
One crore equals 100 lakh.|True
One lakh equals 10,000.|False
The Roman numeral X means ten.|True
The Roman numeral V means fifty.|False
A square is also a rhombus.|True
Every rectangle is a square.|False
An equilateral triangle has three equal sides.|True
The angles of a flat Euclidean triangle sum to 180 degrees.|True
An odd number plus an odd number is odd.|False
Zero is an even integer.|True
The square root of 81 is 9.|True
A cube has eight vertices.|True
A pentagon has six sides.|False
The perimeter of a square with side 5 cm is 20 cm.|True
Every prime number is odd.|False
Two negative numbers multiplied together give a positive number.|True
A standard six-sided die has seven faces.|False
A pair consists of two items.|True
A baker's dozen is thirteen.|True
A standard chess game starts with 32 pieces.|True
A bishop can move like a knight in chess.|False
A chess knight can jump over pieces.|True
A standard badminton shuttle has feathers or a synthetic skirt.|True
In tennis, love means zero points.|True
A marathon is shorter than 10 km.|False
In football, an ordinary goal is worth two goals.|False
India's national currency is the rupee.|True
Mumbai is on India's eastern coast.|False
Goa borders the Arabian Sea.|True
The Taj Mahal is in Agra.|True
Jaipur is in Gujarat.|False
The Gateway of India is in Mumbai.|True
The Himalayas are a mountain range.|True
Sri Lanka is landlocked.|False
Japan is an island country.|True
Brazil is in Europe.|False
Canada shares a border with the United States.|True
The Nile is a river.|True
The Sahara is a rainforest.|False
Australia is south of the equator.|True
Antarctica is a continent.|True
The Pacific Ocean is smaller than the Indian Ocean.|False
The equator divides Earth into northern and southern hemispheres.|True
Tokyo is the capital of Japan.|True
Rome is the capital of Spain.|False
Chess is played with a king and queen on each side.|True
The standard piano keyboard has black and white keys.|True
A violin usually has six strings.|False
A triangle instrument is generally struck rather than blown.|True
A silent film has no synchronized recorded spoken dialogue.|True
A vegetarian dish necessarily contains chicken.|False
A dosa is usually made from batter.|True
Cocoa beans are used in chocolate.|True
Rice is a cereal grain.|True
`)
addRows(riotEmoji,`
🐦🪱🌅|The early bird catches the worm|Night owl|Bird's eye view|Rise and shine
🐟🐟🐟🌊|Plenty of fish in the sea|Under the weather|Swimming upstream|Fish out of water
🐺👕🐑|Wolf in sheep's clothing|Wild goose chase|Black sheep|Animal farm
🐂👁️🎯|Bull's-eye|Seeing red|Tunnel vision|Wild card
🐔🥚❓|Which came first, the chicken or the egg?|Breakfast time|Egg on your face|Early bird
🥚🧺🚫|Don't put all your eggs in one basket|A basket case|Easy as pie|Egg hunt
🐀🏃🏁|Rat race|Wild goose chase|Mouse trap|Cat and mouse
🕯️🔥↔️|Burn the candle at both ends|Light a spark|Out of the blue|Flash in the pan
🐊😢|Crocodile tears|Cry me a river|Cold feet|Waterworks
🌈🔚💰|Pot of gold|Rain check|Cloud nine|Golden ticket
👁️➡️👁️|See eye to eye|Watch your back|Close call|Blind spot
✍️🪨|Set in stone|Stone cold|Talk of the town|Heavy heart
📦🤔↗️|Think outside the box|Open secret|Treasure chest|Break the ice
🏔️🤏|Make a mountain out of a molehill|Climb every mountain|Peak time|Down to earth
🦴🐕|Throw a dog a bone|Dog days|Barking mad|Puppy love
🪜🏢|Climb the corporate ladder|Raise the roof|Corner office|Up in the air
🪙2️⃣🪙|Two sides of the same coin|Pay the price|Change of heart|Lucky penny
👄💰|Put your money where your mouth is|Money talks|Cash cow|Golden tongue
🦅👁️|Eagle eye|Bird brain|Blind as a bat|Watch the skies
🐍🌱|Snake in the grass|Green thumb|In the weeds|Garden party
🧱🗣️|Talking to a brick wall|Hit the wall|Speak up|Wallflower
🪣💧🌊|A drop in the ocean|Water under the bridge|Storm in a teacup|Make a splash
☕🌪️|Storm in a teacup|Coffee break|Blowing hot air|Rain check
🕰️💰|Time is money|Time flies|Money tree|Clockwork
🏃💨|Run like the wind|Chase the rain|Slow burn|On the fence
🛞🔄|Reinvent the wheel|Spinning plates|Road trip|Take a turn
🐈👜➡️|Let the cat out of the bag|Curiosity killed the cat|Cat nap|Bag of tricks
👑🐝|Queen bee|Honey pot|Royal flush|King of the hill
🦶🚪|A foot in the door|Kick the bucket|Open house|Cold feet
🧗🪨⬇️|Hit rock bottom|Climb the ladder|Rock and roll|Heavy lifting
🏀🏡|The ball is in your court|Home run|Bounce back|Play ball
`)
addRows(riotQuestionBank[12],`
🧑‍⚕️😂🏥|Munna Bhai M.B.B.S.|3 Idiots|Hera Pheri|Doctor G
👨‍⚖️💼🤥|Jolly LLB|Pink|Section 375|Talvar
🏫👨‍🏫🕵️‍♂️🇮🇳|Main Hoon Na|War|Raazi|Student of the Year
💃🕺🇬🇧💍|Namastey London|Queen|Jab We Met|Piku
👰🚫✈️🇫🇷|Queen|Piku|English Vinglish|Raazi
🎸👥🎶🔁|Rock On!!|Rockstar|Gully Boy|Tamasha
🚂💑💬|Jab We Met|Chennai Express|Lagaan|Piku
💰☎️😂👬|Hera Pheri|Golmaal|Dostana|Welcome
🧑‍🎓🏫🔥🤝|Chhichhore|3 Idiots|Fukrey|Simmba
🧑‍🎤🎵🏞️💔|Rockstar|Rock On!!|Gully Boy|Baaghi
🧑‍🏭📦🏙️🥪|The Lunchbox|Chef|Piku|Queen
🏆🏑🇮🇳🥇|Gold|Lagaan|83|Dangal
👩‍⚖️🗣️💗|Pink|Raazi|Piku|Queen
🏠👨‍👩‍👧‍👧💒🤫|Badhaai Ho|Piku|Dangal|Stree
🏰👻🧑‍⚕️🕯️|Bhool Bhulaiyaa|Stree|PK|Munjya
🧑‍🚀🌌👽🏀|Koi Mil Gaya|PK|Krrish|Ra.One
`)
addRows(riotQuestionBank[14],`
Which Punjabi dish features chickpeas with deep-fried bread?|Chole bhature|Aloo paratha|Dhokla|Idli
Which Gujarati snack uses a cooked gram-flour batter rolled into thin spirals?|Khandvi|Fafda|Dabeli|Ganthiya
Which sweet is commonly paired with fafda at Gujarati festivals?|Jalebi|Rasgulla|Kheer|Peda
Which dish is commonly made with sprouted moth beans and pav?|Misal pav|Vada pav|Dabeli|Pav bhaji
Which ingredient gives traditional shrikhand its base?|Hung curd|Rice flour|Potato|Semolina
Which drink is traditionally spiced buttermilk?|Chaas|Kheer|Jaljeera|Kokum syrup
Which dessert is made from grated carrots, milk and sugar?|Gajar halwa|Rabri|Peda|Basundi
What is traditionally the main grain in bajra roti?|Pearl millet|Rice|Oats|Wheat
What is ragi also called?|Finger millet|Pearl millet|Rice|Barley
Which Indian dish typically combines rice with lentils in one pot?|Khichdi|Dosa|Kachori|Thepla
Which dish usually has paneer in a spinach gravy?|Palak paneer|Paneer tikka|Aloo gobi|Dal makhani
Which ingredient is the main component of aloo gobi besides potato?|Cauliflower|Spinach|Peas|Carrot
Which snack is typically a deep-fried ring of lentil batter?|Medu vada|Jalebi|Dhokla|Khandvi
Which spice gives many dishes a yellow colour?|Turmeric|Cumin|Clove|Cardamom
Which fragrant spice pod is often used in chai?|Cardamom|Mustard|Sesame|Fenugreek
Which fresh green herb is commonly ground into green chutney?|Coriander|Rice|Cocoa|Saffron
Which ingredient is commonly used in coconut chutney?|Coconut|Potato|Wheat|Chickpea
Which lentil is frequently used in dal makhani?|Whole black urad|Red lentil|Split yellow moong|Chana dal
Which ingredient is the base of paneer?|Milk|Rice|Coconut water|Wheat
Which fruit is dried to make traditional amchur powder?|Mango|Apple|Grapes|Banana
Which is a Kashmiri spiced tea often containing saffron and nuts?|Kahwa|Chaas|Lassi|Nimbu pani
Which sweet consists of round chhena balls cooked in sugar syrup?|Rasgulla|Thepla|Fafda|Pani puri
Which fruit is associated with the Alphonso variety?|Mango|Apple|Banana|Guava
Which flatbread is named after its layered preparation?|Lachha paratha|Idli|Kheer|Sambar
Which dish uses okra as its main vegetable?|Bhindi masala|Aloo gobi|Palak paneer|Dum aloo
Which chutney ingredient gives sourness to many chaats?|Tamarind|Sugar|Cardamom|Cashew
Which dish has small pieces of bread stir-fried with vegetables and spices?|Bread upma|Kheer|Rasam|Rabri
What typically gives masala papad its crunchy base?|Papad|Roti|Idli|Pav
Which snack contains a potato filling pressed into a bun and sweet-spicy chutneys?|Dabeli|Idli|Jalebi|Khandvi
`)
addRows(riotQuestionBank[15],`
Three flatmates receive a kidnapping ransom call meant for someone else and plot to profit from the mix-up.|Hera Pheri|Welcome|Dhamaal|Golmaal
A housewife becomes a late-night radio jockey, changing her family's routine.|Tumhari Sulu|Piku|English Vinglish|Queen
A young woman goes on a solo honeymoon after being left before her wedding.|Queen|Cocktail|Tamasha|Piku
A group of friends reunite around their passion for rock music.|Rock On!!|Fukrey|Dhamaal|Welcome
A young Delhi man discovers that his mother is pregnant.|Badhaai Ho|Piku|Stree|Bareilly Ki Barfi
A young woman searches for the author of a book that seems to describe her life.|Bareilly Ki Barfi|Queen|Piku|English Vinglish
A woman with Tourette syndrome becomes a teacher and helps a class of overlooked students.|Hichki|Black|Taare Zameen Par|Queen
A young man befriends an alien who was left behind on Earth.|Koi Mil Gaya|PK|Ra.One|Robot
A video-game villain escapes into the real world.|Ra.One|Krrish|PK|Koi Mil Gaya
An honest police officer confronts a powerful politician in Goa.|Singham|Sultan|Swades|Dangal
A child with a vision and hearing impairment learns with the help of a dedicated teacher.|Black|Hichki|English Vinglish|Piku
A group of men race to find buried treasure with chaotic results.|Dhamaal|Dangal|Gold|3 Idiots
An army officer goes undercover as a college student to protect a general's daughter.|Main Hoon Na|War|Baby|Raazi
A woman is forced to defend herself in court after an encounter with powerful men.|Pink|Raazi|Kahaani|Queen
A father and his old college friends recall their student days to inspire his son after a setback.|Chhichhore|3 Idiots|Gully Boy|Rock On!!
A young man with a talent for cricket receives guidance from a former player.|Iqbal|83|Lagaan|Dangal
A former hockey player's dream culminates in independent India's Olympic gold medal.|Gold|83|Chak De! India|Lagaan
Raj and Simran fall in love during a European trip, then he visits her family in Punjab.|Dilwale Dulhania Le Jayenge|Queen|Piku|Hichki
Three close friends reunite after their lives take different paths, including one in Australia.|Dil Chahta Hai|Dangal|Gold|PK
A woman on a highway discovers freedom after being kidnapped.|Highway|Queen|Piku|English Vinglish
In London, Gautam, Veronica and Meera become caught in a love triangle.|Cocktail|Piku|Queen|Raazi
A couple tries to deal with a mix-up involving assisted reproduction.|Good Newwz|Badhaai Ho|Piku|Queen
`)
addRows(riotQuestionBank[16],`
Which group photo pose gets picked?|Peace sign|Heart hands|Serious faces|Jumping
Pick the best midnight party activity.|Karaoke|Cards|Dance battle|Snack run
Which childhood game should return?|Hide and seek|Kho kho|Lagori|Carrom
What would everyone put in their wedding gift hamper?|Chocolate|Perfume|Tea|Candles
Best thing to do during an airport layover?|Eat|Shop|Nap|Explore
Choose a fictional group clubhouse.|Treehouse|Rooftop|Beach shack|Gaming room
Which house party job is most desirable?|DJ|Cook|Photographer|Scorekeeper
Which friend-group trip is the dream?|Snow|Beach|Desert|Theme park
Pick a mascot for Mumbai.|Pigeon|Cat|Vada pav|Auto
Which topping wins on a pizza?|Corn|Paneer|Olives|Extra cheese
Pick the ideal surprise birthday plan.|Dinner|Road trip|Movie|Game night
Best time to start a party?|6 PM|8 PM|10 PM|Midnight
Choose your group's theme.|Neon|Retro|Bollywood|Sports
Which group activity would drain the most energy?|Dancing|Shopping|Cricket|Treasure hunt
Best rainy day music vibe?|Acoustic|Retro|Pop|Dance
Which gift is hardest to choose?|Shoes|Perfume|Clothes|Book
What wins a restaurant order debate?|Price|Taste|Portions|Convenience
Which word best describes this room?|Chaotic|Strategic|Funny|Lucky
Which kitchen tool is most useful?|Knife|Mixer|Tawa|Pressure cooker
Which game would cause the most shouting?|Musical Chairs|Buzzer Battle|Rock paper scissors|Trivia
Which breakfast wins?|Poha|Idli|Paratha|Dosa
Which holiday photo location wins?|Mountains|Beach|City skyline|Lake
What would be the best team prize?|Trophy|Pizza|Gift cards|Bragging rights
Which sound gets everyone dancing?|Dhol|Bass drop|Clapping|Drumroll
Which is a better friend-group souvenir?|Fridge magnet|Photo print|Keychain|T-shirt
Which party game skill is best?|Memory|Speed|Luck|Creativity
Which would everyone prefer to win?|Free trip|Concert tickets|Movie passes|Dinner
Which pet would be the funniest group mascot?|Parrot|Cat|Dog|Goat
Which has the best party outfit potential?|Retro fashion|Sports jersey|Festive clothes|Pyjamas
How should the winning team celebrate?|Dance|Victory selfie|Snack feast|Speech
`)
addRows(riotRare,`
A colour of a suitcase|Red|Navy|Green|Grey|Purple|Orange
A thing on a school desk|Pen|Eraser|Notebook|Ruler|Pencil|Sharpener
A thing found at the beach|Shell|Towel|Sunglasses|Ball|Sandcastle|Umbrella
A festival decoration|Lights|Flowers|Lantern|Rangoli|Ribbon|Balloons
An ingredient in a sandwich|Cheese|Tomato|Cucumber|Lettuce|Chutney|Corn
A city in India|Mumbai|Kolkata|Jaipur|Delhi|Pune|Chennai
A place to hide a surprise gift|Wardrobe|Drawer|Suitcase|Car|Shelf|Cupboard
A thing in a hotel room|Pillow|Towel|Kettle|Lamp|Mirror|Curtain
A sport with a ball|Cricket|Football|Tennis|Basketball|Volleyball|Squash
An animal with four legs|Lion|Cat|Dog|Zebra|Horse|Tiger
A topping for ice cream|Sprinkles|Caramel|Chocolate|Nuts|Fruit|Waffle
A thing at a birthday party|Cake|Candles|Balloons|Gift|Music|Confetti
A thing that glows|Bulb|Firefly|Candle|Lantern|Neon sign|Screen
A month for a trip|January|March|May|July|October|December
Something in a wallet|Cash|Card|Receipt|Photo|Coupon|Coin
A shape|Circle|Square|Triangle|Star|Heart|Hexagon
A thing at a train station|Ticket|Bench|Clock|Platform|Board|Trolley
A thing in a cricket kit|Bat|Ball|Helmet|Gloves|Pads|Cap
A space in or attached to a house|Kitchen|Bedroom|Living room|Bathroom|Study|Balcony
A mode of transport|Auto|Train|Bus|Taxi|Metro|Ferry
A cafe order|Coffee|Tea|Muffin|Sandwich|Juice|Cookie
A thing that rolls|Wheel|Marble|Ball|Dice|Orange|Bottle
A word for a winning team|Champions|Legends|Rulers|Heroes|Stars|Bosses
A fruit to bring on a picnic|Apple|Banana|Grapes|Orange|Mango|Pear
A thing with buttons|Remote|Shirt|Keyboard|Calculator|Phone|Lift
A sound you hear in Mumbai|Horn|Rain|Train|Dhol|Bell|Waves
A place to take a selfie|Beach|Airport|Cafe|Stadium|Mirror|Rooftop
A game night emoji|🔥|⚡|🎲|👑|😎|🏆
A possible car colour|Black|White|Yellow|Red|Blue|Green
A vegetarian pizza topping|Olive|Corn|Paneer|Onion|Tomato|Capsicum
A word for a rainy day|Cloudy|Wet|Cozy|Stormy|Windy|Chilly
A thing you can fold|Paper|Shirt|Napkin|Map|Blanket|Umbrella
A one-word fictional cafe name|Brew|Bean|Steam|Chai|Sip|Toast
A thing on a dinner table|Plate|Spoon|Fork|Glass|Napkin|Bowl
A thing to charge|Phone|Watch|Laptop|Earbuds|Camera|Power bank
A sound a cartoon makes|Boing|Pop|Zap|Bonk|Whoosh|Ding
A colour of a gift ribbon|Gold|Silver|Blue|Red|Green|Pink
A thing with a handle|Cup|Door|Suitcase|Bag|Kettle|Umbrella
A school subject|Maths|History|Geography|Science|English|Art
`)
addRows(riotSocial,`
Pick a house party colour.|Neon green|Purple|Coral|Gold
The best chai companion?|Biscuit|Khari|Samosa|Toast
Pick one ice cream flavour.|Vanilla|Chocolate|Mango|Pistachio
Choose the best mode of transport for a fictional trip.|Train|Car|Plane|Boat
What should we name the team?|Chaos crew|Snack squad|Dream team|Lucky ducks
The best kind of holiday photo?|Group photo|Food|Landscape|Selfie
A thing everyone forgets?|Charger|Keys|Wallet|Umbrella
Choose a game-night setting.|Rooftop|Living room|Beach|Garden
Best day for a long trip?|Friday|Saturday|Sunday|Monday
Pick a costume theme.|Retro|Superheroes|Sports|Festive
Best piece of technology for travel?|Phone|Power bank|Camera|Headphones
Choose a mascot for this table.|Lion|Owl|Tiger|Elephant
Pick a board game.|Chess|Ludo|Carrom|Scrabble
Which activity should win the evening?|Dance|Sing|Quiz|Eat
A dream city break?|Jaipur|Mumbai|Kolkata|Bengaluru
Pick a breakfast dish.|Idli|Poha|Dosa|Paratha
What would make the best trophy?|Gold cup|Medal|Crown|Sash
Choose your group emoji.|🔥|🎯|⚡|😂
The best cinema snack?|Popcorn|Nachos|Chocolate|Samosa
The best vacation wake-up time?|6 AM|8 AM|10 AM|Noon
Pick a party dessert.|Brownie|Gulab jamun|Jalebi|Ice cream
What is the best time of year?|Monsoon|Winter|Summer|Spring
Pick a supervillain weakness.|Chai|Traffic|Wi-Fi|Samosa
Best rainy day activity?|Cards|Movie|Books|Cooking
Which hobby would we try together?|Cooking|Dancing|Painting|Sports
Pick a flavour for the room's soda.|Lime|Mango|Ginger|Cola
What do we need on a long flight?|Sleep|Music|Snacks|Movies
Choose a mystery prize box.|Tiny gold|Large blue|Small red|Medium green
Best special event food counter?|Chaat|Dosa|Dessert|Pasta
Which arcade skill is most important?|Speed|Accuracy|Memory|Strategy
`)
riotPunchlines.push(...`
Invent a terrible slogan for a five-star chai stall.
What does a lift announce when it gets bored?
What would a mango write in its dating profile?
What is the least useful thing a superhero could rescue?
What should a fictional taxi to Mars be called?
You accidentally win a cooking contest. What is your secret ingredient?
What is the most absurd thing to include in a packing list?
What would your sofa say after a twelve-hour movie marathon?
Write an apology from the last slice of pizza.
What does the group chat say when everyone actually arrives on time?
Invent a job title for the friend who chooses the restaurant.
What should a cricket ball say after being hit for six?
The waiter brings a menu from the future. What is today's special?
What would a wedding photographer shout to stop everyone talking?
Name a fictional perfume that smells like Mumbai rain.
What is a terrible instruction for assembling a chair?
What would a traffic signal post on its birthday?
Give a one-line review of a hotel run by penguins.
What would a rickshaw say if it got a promotion?
Invent a holiday that celebrates cancelled plans.
What is the funniest prize for winning a staring contest?
A robot orders pani puri. What does it request?
What's the worst thing to hear at a magic show?
Invent an app for people who never remember passwords.
What would a phone charger tell a phone at 1%?
What is the title of a movie about someone who always loses keys?
What should a fictional airline announce before teleporting?
What is a suspiciously unhelpful weather forecast?
Write a greeting from a very dramatic umbrella.
Imagine a menu designed by a lazy cat.
What would a pile of laundry say to its owner?
Name a new sport that involves sofas.
What would the last chair say during Musical Chairs?
Invent the worst possible ice cream flavour for a villain.
What does a tired alarm clock dream about?
Name a band made up of kitchen appliances.
Give a funny reason for a train arriving early.
Invent a trophy for the person who never replies to texts.
What is the catchphrase of a superhero who loves snacks?
What would a talking suitcase complain about?
`.trim().split('\n'))
riotDrawing.push(...`Astronaut making dosa|Panda riding a scooter|Dhol-playing octopus|Rocket-powered umbrella|Cat DJ|Peacock on a skateboard|Banana in a business suit|Robot at a wedding|Dinosaur playing badminton|Mountain with a face|Biscuit on a surfboard|A dragon cooking pizza|Train shaped like a snake|An elephant doing yoga|A kite carrying a tiny house|A grumpy cloud with boots|A giraffe wearing a scarf|A cupcake playing guitar|A sun wearing a cricket cap|An auto rickshaw with wings|A dancing cactus|A frog in a crown|A crab playing drums|A cow in a spaceship|An owl reading a newspaper|A penguin with a backpack|A mango superhero|A dog driving a race car|A sleepy tiger in a hammock|A turtle with roller skates|A teapot wearing headphones|A snail delivering mail|A zebra at a beach party|A monkey chef|A bee with a camera|A robot holding a balloon|A lion on a unicycle|A sheep playing cricket|A fish wearing a hat|A snowman making chai|A moon playing tennis|A parrot in a taxi|A car made of ice cream|A dolphin in a raincoat|A camel with sunglasses|A smiling traffic signal|An accordion-playing fox|A giant samosa on wheels|A bicycle with butterfly wings|A dancing popcorn bucket`.split('|'))
addRows(riotSpyPairs,`
Dosa|Uttapam
Idli|Dhokla
Pav bhaji|Misal pav
Lassi|Chaas
Pani puri|Sev puri
Jalebi|Rasgulla
Sunglasses|Reading glasses
Laptop|Tablet
Headphones|Earbuds
Sofa|Armchair
Curtain|Blinds
Keys|Keycard
Phone|Calculator
Wallet|Purse
Bicycle|Scooter
Bus|Taxi
Elevator|Escalator
Airport|Railway station
Hotel|Guesthouse
Park|Garden
River|Lake
Ocean|Sea
Hill|Mountain
Sunrise|Sunset
Rain|Snow
Summer|Spring
Pizza|Burger
Tea|Hot chocolate
Apple|Pear
Grapes|Cherries
Coconut|Pineapple
Fork|Spoon
Cup|Glass
Pan|Pot
Oven|Microwave
Mixer|Blender
Tennis|Squash
Basketball|Volleyball
Football|Rugby
Cricket|Hockey
Carrom|Pool
Chess|Checkers
Dice|Playing cards
Dance|Gymnastics
Singer|DJ
Violin|Cello
Flute|Clarinet
Tabla|Dholak
Camera|Binoculars
Poster|Painting
Museum|Aquarium
Book|Magazine
Pencil|Pen
Notebook|Diary
Teacher|Tutor
Dentist|Doctor
Chef|Baker
Taxi driver|Bus driver
Reception|Lobby
Passport|Visa
Suitcase|Trolley bag
Umbrella|Parasol
Raincoat|Jacket
Sandals|Slippers
Watch|Clock
Bracelet|Necklace
Candle|Lantern
Fireworks|Confetti
Birthday cake|Cupcake
Chocolate|Toffee
Gift|Souvenir
Pillow|Cushion
Carpet|Rug
Broom|Mop
Washing machine|Dryer
Fridge|Freezer
`)
const globeRows=lines(`
Which city is the capital of India?|New Delhi|Mumbai|Jaipur|Kolkata
Which Indian city is known as the Pink City?|Jaipur|Jodhpur|Pune|Surat
Which state contains Mumbai?|Maharashtra|Gujarat|Goa|Karnataka
Which state contains the city of Kochi?|Kerala|Tamil Nadu|Goa|Odisha
Which state contains the city of Ahmedabad?|Gujarat|Rajasthan|Maharashtra|Punjab
Which city is famous for the Charminar?|Hyderabad|Agra|Bengaluru|Pune
Which city is home to the Golden Temple?|Amritsar|Ludhiana|Jaipur|Delhi
Which ocean lies to the south of India?|Indian Ocean|Atlantic Ocean|Pacific Ocean|Arctic Ocean
What is the capital of Nepal?|Kathmandu|Thimphu|Colombo|Dhaka
What is the capital of Bangladesh?|Dhaka|Kathmandu|Islamabad|Colombo
What is the capital of Bhutan?|Thimphu|Dhaka|Kathmandu|Male
What is the capital of the Maldives?|Malé|Suva|Manila|Colombo
Which country contains Mount Fuji?|Japan|China|South Korea|Thailand
Which country contains the Eiffel Tower?|France|Italy|Spain|Portugal
Which country contains the Pyramids of Giza?|Egypt|Greece|Turkey|Morocco
Which country contains the Colosseum in Rome?|Italy|France|Greece|Spain
Which country contains the city of Barcelona?|Spain|France|Portugal|Italy
Which country contains the city of Zurich?|Switzerland|Austria|Germany|Belgium
Which country contains the city of Istanbul?|Turkey|Greece|Egypt|Italy
Which country contains the city of Dubai?|United Arab Emirates|Qatar|Oman|Bahrain
Which country contains the city of Doha?|Qatar|Kuwait|Oman|Bahrain
Which country contains the city of Sydney?|Australia|New Zealand|Canada|South Africa
Which country contains the city of Auckland?|New Zealand|Australia|Canada|Ireland
Which country contains the city of Toronto?|Canada|United States|Australia|Mexico
Which country contains the city of Rio de Janeiro?|Brazil|Argentina|Chile|Peru
Which country contains the city of Buenos Aires?|Argentina|Brazil|Uruguay|Spain
Which country contains the city of Lima?|Peru|Chile|Colombia|Brazil
Which country contains the city of Oslo?|Norway|Sweden|Finland|Denmark
Which country contains the city of Helsinki?|Finland|Sweden|Norway|Estonia
Which country contains the city of Stockholm?|Sweden|Norway|Finland|Denmark
Which country contains the city of Copenhagen?|Denmark|Norway|Finland|Iceland
Which is the capital of the UK?|London|Edinburgh|Dublin|Manchester
Which is the capital of Germany?|Berlin|Munich|Vienna|Zurich
Which is the capital of Italy?|Rome|Venice|Milan|Florence
Which is the capital of Greece?|Athens|Rome|Madrid|Sofia
Which is the capital of South Korea?|Seoul|Tokyo|Beijing|Taipei
Which is the capital of Thailand?|Bangkok|Hanoi|Jakarta|Manila
Which is the capital of Vietnam?|Hanoi|Ho Chi Minh City|Bangkok|Phnom Penh
Which is the capital of the Philippines?|Manila|Jakarta|Hanoi|Bangkok
Which is the capital of Kenya?|Nairobi|Accra|Cairo|Kampala
Which is the capital of Egypt?|Cairo|Alexandria|Nairobi|Rabat
Which is the capital of Australia?|Canberra|Sydney|Melbourne|Perth
Which is the capital of Canada?|Ottawa|Toronto|Vancouver|Montreal
Which is the capital of Brazil?|Brasília|Rio de Janeiro|São Paulo|Salvador
Which continent contains Kenya?|Africa|Asia|Europe|Australia
Which continent contains Peru?|South America|North America|Africa|Europe
Which continent contains Thailand?|Asia|Africa|Europe|Australia
Which ocean lies between Europe and North America?|Atlantic|Pacific|Indian|Arctic
Which is the largest ocean by area?|Pacific|Atlantic|Indian|Arctic
Which mountain range lies between France and Spain?|Pyrenees|Himalayas|Andes|Rockies
`)
const lieRows=lines(`
Pick the FALSE statement.|The Moon is a planet.|Earth orbits the Sun.|Mars is a planet.
Pick the FALSE statement.|A bat is a bird.|A dolphin is a mammal.|An eagle is a bird.
Pick the FALSE statement.|A square has five sides.|A triangle has three sides.|A hexagon has six sides.
Pick the FALSE statement.|July has 30 days.|May has 31 days.|June has 30 days.
Pick the FALSE statement.|A minute is 100 seconds.|An hour is 60 minutes.|A week is 7 days.
Pick the FALSE statement.|A metre is 10 centimetres.|A kilometre is 1000 metres.|A litre is 1000 millilitres.
Pick the FALSE statement.|Mumbai is in Gujarat.|Jaipur is in Rajasthan.|Chennai is in Tamil Nadu.
Pick the FALSE statement.|Paris is in Italy.|Rome is in Italy.|Madrid is in Spain.
Pick the FALSE statement.|A cricket over has seven legal balls.|A six is worth six runs.|A half-century means 50 runs.
Pick the FALSE statement.|A violin is a wind instrument.|A flute is a wind instrument.|A guitar is a string instrument.
Pick the FALSE statement.|Water is made of carbon and helium.|Water contains hydrogen.|Water contains oxygen.
Pick the FALSE statement.|Zero is an odd number.|Two is a prime number.|Four is a square number.
Pick the FALSE statement.|The Pacific is a desert.|The Nile is a river.|The Sahara is a desert.
Pick the FALSE statement.|Tennis love means ten.|A chessboard has eight columns.|A chess knight can jump.
Pick the FALSE statement.|A pentagon has four sides.|A cube has six faces.|A square has four sides.
Pick the FALSE statement.|One crore is one lakh.|A lakh is 100,000.|One crore is 10 million.
Pick the FALSE statement.|A butterfly has two legs.|An insect has six legs.|A spider has eight legs.
Pick the FALSE statement.|The Earth has no moon.|The Moon orbits Earth.|Earth orbits the Sun.
Pick the FALSE statement.|A triangle has four vertices.|A square has four vertices.|A cube has eight vertices.
Pick the FALSE statement.|The chemical symbol for gold is G.|The chemical symbol for oxygen is O.|The chemical symbol for hydrogen is H.
Pick the FALSE statement.|A litre has 100 millilitres.|A kilogram has 1000 grams.|A kilometre has 1000 metres.
Pick the FALSE statement.|A dozen is twelve pairs.|A pair is two items.|A dozen is twelve items.
Pick the FALSE statement.|A kangaroo is a reptile.|A crocodile is a reptile.|A whale is a mammal.
Pick the FALSE statement.|Tokyo is in Thailand.|Tokyo is in Japan.|Bangkok is in Thailand.
Pick the FALSE statement.|A chess rook moves like a knight.|A bishop moves diagonally.|A king moves one square normally.
Pick the FALSE statement.|A circle has corners.|A rectangle has right angles.|An equilateral triangle has three equal sides.
Pick the FALSE statement.|A die has a maximum face value of 12.|Two dice can total 12.|A standard die has six faces.
Pick the FALSE statement.|The Roman numeral V is 10.|The Roman numeral X is 10.|The Roman numeral I is 1.
Pick the FALSE statement.|Winter is a day of the week.|Monday is a day of the week.|Winter is a season.
Pick the FALSE statement.|Cake batter is normally made by freezing it.|Rice is a grain.|Bread can be baked.
Pick the FALSE statement.|A bicycle has four wheels by definition.|A triangle has three sides.|An octagon has eight sides.
Pick the FALSE statement.|Oxygen has the symbol Ox.|Carbon has the symbol C.|Nitrogen has the symbol N.
Pick the FALSE statement.|The Taj Mahal is in Mumbai.|The Taj Mahal is in Agra.|The Gateway of India is in Mumbai.
Pick the FALSE statement.|Brazil is in Europe.|Brazil is in South America.|Kenya is in Africa.
Pick the FALSE statement.|The heart is a bone.|The skull contains bone.|The heart pumps blood.
Pick the FALSE statement.|The Sun is a satellite of Earth.|The Sun is a star.|Earth is a planet.
Pick the FALSE statement.|A ruler measures temperature.|A thermometer measures temperature.|A stopwatch measures time.
Pick the FALSE statement.|One hour is shorter than one minute.|One minute is 60 seconds.|Two hours are 120 minutes.
Pick the FALSE statement.|A piano usually has only three keys.|A drum is a percussion instrument.|A flute can be played by blowing.
Pick the FALSE statement.|A dolphin is an insect.|An ant is an insect.|A dolphin breathes air.
`)
const oddCategories=[
['Fruit',['Mango','Apple','Pear','Guava','Banana','Grapes','Papaya','Orange','Peach']],
['Vegetables',['Potato','Carrot','Cauliflower','Spinach','Cabbage','Broccoli','Peas','Onion']],
['Sports',['Cricket','Football','Basketball','Badminton','Tennis','Volleyball','Hockey','Squash']],
['Instruments',['Piano','Guitar','Violin','Flute','Tabla','Trumpet','Harp','Cello']],
['Colours',['Purple','Red','Blue','Green','Teal','Pink','Yellow','Brown']],
['Mammals',['Tiger','Elephant','Zebra','Lion','Horse','Dog','Cat','Bear']],
['Cities',['Mumbai','Delhi','Pune','Jaipur','London','Paris','Tokyo','Rome']],
['Shapes',['Triangle','Circle','Square','Pentagon','Hexagon','Octagon','Oval','Rhombus']],
['Vehicles',['Bicycle','Bus','Car','Train','Scooter','Taxi','Tram','Truck']],
['Professions',['Chef','Teacher','Doctor','Pilot','Engineer','Dentist','Baker','Carpenter']],
['Furniture',['Sofa','Chair','Table','Desk','Cupboard','Bed','Stool','Bookshelf']],
['Clothes',['Shirt','Trousers','Jacket','Socks','Skirt','Scarf','Coat','Vest']],
['Months',['January','February','March','April','May','June','July','August','September','October','November','December']],
['Days',['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']],
['Birds',['Eagle','Sparrow','Pigeon','Owl','Parrot','Crow','Duck','Peacock']],
['Kitchenware',['Spoon','Fork','Knife','Plate','Bowl','Pan','Kettle','Colander']]
]
const scrambleWords='MANGO ORANGE BANANA GUAVA PAPAYA GRAPES COCONUT CARROT TOMATO POTATO CHILLI ONION CRICKET HOCKEY TENNIS FOOTBALL BASKETBALL BADMINTON PIGEON PARROT EAGLE TIGER ZEBRA CHEETAH PANDA ELEPHANT DOLPHIN TURTLE MONKEY GIRAFFE OCTOPUS KETTLE CUPBOARD CURTAIN PILLOW WINDOW BLANKET CANDLE LANTERN LUGGAGE SUITCASE AIRPORT STATION TICKET PLATFORM BICYCLE SCOOTER BALLOON COMEDY WEDDING PARTY CONFETTI RAINBOW MONSOON THUNDER SUNSHINE LIGHTNING MUMBAI JAIPUR LONDON TOKYO PARIS DURBAN TULIPS JASMINE LOTUS LAPTOP CAMERA TABLET PENCIL NOTEBOOK ERASER RULER KEYBOARD SPEAKER GUITAR VIOLIN TRUMPET FLUTE PIANO MUSICAL ROBOT ASTRONAUT ROCKET GALAXY PLANET SATURN JUPITER MERCURY VENUS NEPTUNE HIMALAYA MOUNTAIN VALLEY FOREST ISLAND BEACH DESERT OCEAN VOLCANO WATERFALL RIVER GARDEN LIBRARY THEATRE CINEMA MUSEUM HOSPITAL COLLEGE KITCHEN TRIANGLE SQUARE HEXAGON CIRCLE RECTANGLE PENTAGON'.split(' ')
const meterPrompts=[
'How many minutes early would you arrive for a flight?','How many slices of pizza should a hungry person eat?','How many daily phone unlocks feels normal?','How many minutes is the perfect nap?','How many photos would you take on a weekend trip?','How many people is the ideal house party?','How many songs belong on a road-trip playlist?','How many minutes is too long to wait for a friend?','How many cups of chai is the perfect amount in a day?','How many hours would you spend at a wedding reception?','How many messages should a group chat send on a busy day?','How many minutes is the ideal shower?','How many minutes is the ideal commute?','How many games should a party have?','How many cushions belong on a sofa?','How many snacks should you bring to a picnic for four?','How many pairs of shoes is enough for a holiday?','How many minutes should an evening walk last?','How many photos is too many for one group photo session?','How many restaurants would you try on a five-day trip?','How many seconds should a countdown to a game last?','How many seconds should one person get for a karaoke performance?','How many minutes should a movie interval be?','How many people belong in the perfect travel group?','How many minutes should a restaurant dinner take?','How many toppings make a pizza perfect?','How many days make an ideal holiday?','How many balloons should a birthday party have?','How many minutes is the perfect gym session?','How many songs should a wedding dance playlist include?','How many books would you bring on a beach holiday?','How many hours should a Sunday lie-in last?','How many rounds would you play before ordering food?','How many seconds should a dramatic victory dance last?','How many group selfies are enough for a trip?','How many minutes should a party guest be allowed to arrive late?','How many ice cream scoops make the perfect dessert?','How many minutes should a game-night break last?','How many pillows should be on a hotel bed?','How many guests fit the perfect dinner party?']
/* Stable procedural banks, selected independently from curated material to retain variety. */
function numQuiz(prompt,key,step=1){return [prompt,String(key),...[-1,1,2].map(x=>String(key+x*step)).filter((v,i,a)=>v!==String(key)&&a.indexOf(v)===i)]}
const generatedCricket=[]
for(let o=3;o<=20;o++)for(let ball=1;ball<=5;ball++){let used=(o-2)*6+ball,left=o*6-used;generatedCricket.push(numQuiz('In a '+o+'-over innings, '+(o-2)+'.'+ball+' overs are complete. How many legal balls remain?',left,1))}
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)generatedCricket.push(numQuiz('A batter hits '+a+' fours and '+b+' sixes. How many runs from those boundaries?',a*4+b*6,2))
for(let innings=2;innings<=8;innings++)for(let rate=5;rate<=14;rate++)generatedCricket.push(numQuiz('A team scores '+innings*rate+' in '+innings+' overs. What is the run rate per over?',rate,1))
const generatedNear=[]
for(let h=1;h<=24;h++)for(let unit of ['minutes','seconds'])generatedNear.push(['How many '+unit+' are in '+h+' hour'+(h===1?'':'s')+'?',String(h*(unit==='minutes'?60:3600))])
for(let d=2;d<=21;d++)generatedNear.push(['How many hours in '+d+' days?',String(d*24)])
for(let a=2;a<=15;a++)for(let b of [25,50,75,125,150])generatedNear.push(['If '+a+' friends pay ₹'+b+' each, what is the total in rupees?',String(a*b)])
for(let kg=2;kg<=20;kg++)generatedNear.push(['How many grams are in '+kg+' kilograms?',String(kg*1000)])
for(let n=2;n<=12;n++)generatedNear.push(['How many cards in '+n+' standard 52-card decks?',String(n*52)])
const generatedFacts=[]
for(let a=4;a<=20;a++)for(let b=3;b<=9;b++){let correct=(a+b)%2===0;generatedFacts.push([a+' × '+b+' = '+(a*b+(correct?0:2)),correct?'True':'False'])}
const generatedLogic=[]
for(let a=2;a<=14;a++)for(let d=2;d<=8;d++)generatedLogic.push(numQuiz('What comes next? '+[a,a+d,a+2*d,a+3*d].join(', ')+', …',a+4*d,d))
for(let a=2;a<=10;a++)for(let factor of [2,3,4])generatedLogic.push(numQuiz('What comes next? '+[a,a*factor,a*factor**2,a*factor**3].join(', ')+', …',a*factor**4,a*factor))
for(let a=2;a<=20;a++)generatedLogic.push(numQuiz('A square has side '+a+' cm. What is its area in square cm?',a*a,a))
for(let a=2;a<=16;a++)for(let b of [3,4,5,6])generatedLogic.push(numQuiz('There are '+a+' tables with '+b+' seats each. How many seats in total?',a*b,b))
const logicRows=lines(`
If you pass the person in second place in a race, what place are you now?|Second|First|Third|Fourth
All squares are rectangles. Which statement must be true?|Every square is a rectangle|Every rectangle is a square|No square is a rectangle|Squares have five sides
A basket has 3 apples and 2 oranges. What fraction are oranges?|2/5|3/5|2/3|1/5
You have 5 boxes, each holding 4 bags, each holding 2 marbles. How many marbles?|40|20|10|80
If today is Tuesday, what day is it in 9 days?|Thursday|Wednesday|Friday|Saturday
What is half of half of 80?|20|40|10|30
A clock reads 6:00. What is the smaller angle between the hands?|180°|90°|60°|120°
Which number is divisible by 3?|27|25|29|31
How many sides do two hexagons have altogether?|12|10|8|14
Which is the next letter? A, C, E, G, …|I|H|J|K
Which number is missing? 2, 4, __, 8, 10|6|5|7|12
Which has the same meaning as twice 15?|30|25|20|45
A dozen eggs minus three leaves how many?|9|8|10|12
A rectangle is 6 cm wide and 8 cm long. What is the total perimeter (distance around all four sides)?|28 cm|48 cm|14 cm|24 cm
A cube has how many edges?|12|6|8|10
A 50% discount on ₹600 saves how much?|₹300|₹250|₹150|₹400
Which is the largest fraction?|3/4|1/2|2/3|1/3
Three friends split 42 sweets equally. Each gets…|14|12|16|21
Which number is not even?|17|12|20|32
Which is a prime number?|19|21|25|27
A shop opens at 10 AM and closes at 7 PM. How many hours?|9|7|8|10
Two pairs of socks contain how many socks?|4|2|6|8
If one notebook costs ₹25, what do 6 notebooks cost?|₹150|₹125|₹100|₹175
You travel 60 km in 2 hours. Average speed?|30 km/h|60 km/h|120 km/h|15 km/h
A rectangle is 7 cm long and 5 cm wide. What is its area?|35 sq cm|24 sq cm|12 sq cm|70 sq cm
Which comes next? 1, 4, 9, 16, …|25|20|32|24
A bag contains only red and blue balls. If all 10 are red, how many blue?|0|10|5|1
If you can buy three tickets for ₹300, what does one cost?|₹100|₹30|₹150|₹90
Which is greater than one half?|0.75|0.25|0.4|0.1
How many minutes from 3:15 PM to 4:00 PM?|45|15|30|60
`)
const generatedCompare=[]
for(let h=1;h<=12;h++)for(let delta of [-10,10]){let m=h*60+delta;generatedCompare.push(['Which duration is longer?',...(delta>0?[m+' minutes',h+' hour'+(h===1?'':'s')]:[h+' hour'+(h===1?'':'s'),m+' minutes'])])}
for(let a=1;a<=12;a++)for(let delta of [-100,100]){let b=a*1000+delta;generatedCompare.push(['Which mass is heavier?',...(delta>0?[b+' grams',a+' kg']:[a+' kg',b+' grams'])])}
for(let a=3;a<=15;a++)for(let delta of [-2,2]){let b=a*a+delta;generatedCompare.push(['Which number is larger?',...(delta>0?[String(b),a+' × '+a]:[a+' × '+a,String(b)])])}
for(let a=2;a<=9;a++)for(let b=2;b<=7;b++)if(a!==b)generatedCompare.push(['Which fraction is larger?',...(a>b?['1/'+b,'1/'+a]:['1/'+a,'1/'+b])])
const compareRows=lines(`
Which value is greater?|75%|2/3
Which mass is heavier?|1 tonne|900 kg
Which duration is longer?|25 hours|1 day
Which number is larger?|One crore|Nine lakh
Which polygon has more sides?|Octagon|Hexagon
Which is farther?|1 mile|1 kilometre
Which liquid volume is greater?|2.5 litres|2400 millilitres
Which duration is shorter?|45 minutes|3000 seconds
Which number is smaller?|0.04|0.4
Which value is greater?|3/5|0.55
Which has more legal balls?|7 cricket overs|40 legal deliveries
Which mass is heavier?|5000 grams|4 kilograms
Which length is longer?|85 centimetres|800 millimetres
Which duration is longer?|A fortnight|10 days
Which is larger?|Three dozen|Thirty
Which number is closer to 100?|96|89
Which money total is greater?|Three ₹200 notes|One ₹500 note
Which temperature is higher?|25°C|20°C
Which length is shorter?|1 metre|120 centimetres
`)
// Avoid identical prompt fingerprints by including the actual options for these two mechanics.
const riotContentStats=()=>({facts:riotFacts.length,emoji:riotEmoji.length,filmi:riotQuestionBank[12].length,cricket:riotQuestionBank[13].length+generatedCricket.length,food:riotQuestionBank[14].length,bollywood:riotQuestionBank[15].length,votes:riotQuestionBank[16].length,rare:riotRare.length,social:riotSocial.length,punchlines:riotPunchlines.length,drawing:riotDrawing.length,spy:riotSpyPairs.length,geography:globeRows.length,lie:lieRows.length,logic:logicRows.length+generatedLogic.length,higher:compareRows.length+generatedCompare.length,near:riotNear.length+generatedNear.length,scramble:scrambleWords.length})
const generatedOrders=[]
for(let h=1;h<=18;h++)generatedOrders.push(['Arrange these 24-hour clock times from earliest to latest.',...Array.from({length:4},(_,j)=>String(h+j).padStart(2,'0')+':'+String((h*7+j*13)%60).padStart(2,'0'))])
for(let a=3;a<=24;a++)generatedOrders.push(['Arrange from smallest to largest.',...Array.from({length:4},(_,j)=>String(a+j*(a%5+1)))])
addRows(riotTimeline,`
Order the months in a year.|February|May|September|November
Order this specific rice recipe from start to finish.|Measure rice|Rinse rice|Cook rice|Serve rice
Order the numbers from smallest to largest.|-8|-3|0|12
Order from least to greatest value.|₹2|₹20|₹100|₹2000
Order the durations from shortest to longest.|10 minutes|30 minutes|2 hours|1 week
Order the lengths from shortest to longest.|5 mm|2 cm|1 m|1 km
Order these ages from youngest to oldest.|3 years|9 years|15 years|30 years
Order these measurements from lightest to heaviest.|10 grams|100 grams|2 kilograms|1 tonne
Order the phases of a trip.|Pack bags|Leave home|Reach hotel|Unpack bags
Order these letters alphabetically.|C|H|M|T
Order these numbers from largest to smallest.|81|36|19|2
Order from the start of the day.|Breakfast|Lunch|Afternoon tea|Dinner
Order a football match timeline.|Kickoff|First half ends|Second half begins|Final whistle
Order from least to most sides.|Triangle|Pentagon|Heptagon|Octagon
Order these by value, smallest first.|1/8|1/4|1/2|1
Order these by height, lowest first.|25 cm|60 cm|1 m|2 m
Order these by time, earliest first.|07:50|10:05|13:15|22:30
Order days starting with Monday.|Monday|Wednesday|Friday|Sunday
Order these percentages from low to high.|12%|30%|65%|95%
`)
const memeExtra=[
['When the waiter says the table is charging per person.','When you realise the group has booked a 6 AM flight.','When the shopping cart total appears.'],
['When the host announces a bonus round.','When the holiday group finally pays their share.','When your team takes the lead.'],
['When someone explains a joke for the third time.','When the group picks the same restaurant again.','When the DJ repeats the playlist.'],
['When two friends give you opposite directions.','When everyone picks a different date for the trip.','When you are asked which remote controls the TV.'],
['When your final guess is spot on.','When the waitlist suddenly clears.','When the delivery notification says arriving now.'],
['When the meeting starts before your coffee.','When a friend schedules a sunrise hike.','When the credits roll after a late movie.'],
['When your friend swears they can cook for twenty.','When a player says they never practise.','When someone says their shortcut is faster.'],
['When the group brings your favourite dessert.','When the parcel arrives a day early.','When you discover the last piece of chocolate.'],
['When everyone sends a different payment QR.','When your flight gate changes twice.','When party planning turns into a spreadsheet.'],
['When the family group sends an accidental voice note.','When your friend absolutely fails at charades.','When the team mascot costume falls over.'],
['When everyone else gets the simple sum wrong.','When you know exactly which button to press.','When your perfect parking spot appears.'],
['When you tap the wrong answer with confidence.','When you discover the charger is still at home.','When you realise you hit reply-all.']
]
for(let i=0;i<riotMemes.length;i++)riotMemes[i].splice(2,1,...memeExtra[i])
const roomThemes=[
['Café cart',['☕','🧁','🍵','🥐','🍪','🍓','🥛','🥪','🍎','🍊','🫖','🍫','🍩','🍋','🧃']],
['Sports locker',['⚽','🏀','🏈','🎾','🏏','🏸','🥊','🎽','🏅','🏆','🧢','👟','🧤','🎒','🛹']],
['Party table',['🎈','🎂','🎁','🪩','🎉','🎊','🎵','🎸','🕯️','🍕','🍿','🥳','🧁','🧃','🎲']],
['Travel bag',['🧳','🕶️','👟','📷','🗺️','🧴','🧢','🔑','🔌','🎧','🧥','👕','📕','🪥','🧦']],
['Market stall',['🥭','🍍','🍉','🍊','🍇','🍒','🍐','🥥','🍌','🍎','🍓','🥝','🍋','🍑','🫐']],
['Craft room',['✂️','📏','🖍️','🖌️','✏️','🎨','📒','🧵','🪡','📎','🧶','📐','📌','🔖','📚']],
['Garden shed',['🌻','🌹','🌷','🌵','🍄','🦋','🐝','🐞','🐌','🪴','🌿','🍀','🌼','🦗','🕸️']],
['Toy shelf',['🧸','🪀','🧩','🎲','🚂','🚗','🚀','🪁','🦄','🤖','🎯','🎳','🛴','🪅','🎮']]
]
function randomRoom(){
 const [name,pool]=pick(roomThemes),display=shuffle(pool).slice(0,9),positions=['top left','top centre','top right','middle left','centre','middle right','bottom left','bottom centre','bottom right']
 const questions=shuffle(positions.map((p,i)=>[p,i])).slice(0,3).map(([p,i])=>miniChoices(['What was in the '+p+' tile?',display[i],...shuffle(pool.filter(x=>x!==display[i])).slice(0,3)]))
 return {type:'scene',prompt:'Study the '+name,sceneName:name,board:display,questions,key:questions.map(x=>x.key),reveal:8000,sec:24}
}
function mixedContent(key,a,b){
 const recent=new Set(recentPrompts()),used=riotUsed.get(key)||new Set()
 let fresh=arr=>arr.filter(x=>!recent.has(promptFingerprint(key,x))&&!used.has(promptFingerprint(key,x)))
 let x=fresh(a),y=fresh(b)
 return uniquePrompt(key,x.length&&y.length?(Math.random()<.55?x:y):x.length?x:y.length?y:[...a,...b])
}
