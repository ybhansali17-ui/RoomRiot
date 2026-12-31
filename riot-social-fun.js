/* Original party-night prompts. All choices are playful, no private disclosures required. */
const funText=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean)
const FUN_PROMPTS={
 common:{
 vote:lines(`
The group finally makes a plan. What ruins it?|Nobody books anything|Someone changes the venue|Everyone says five more minutes|The group chat goes silent
What should be an Olympic sport at an Indian wedding?|Finding the photographer|Holding a plate while greeting relatives|Getting a good group selfie|Saving a chair at dinner
What is the ultimate sign that a party is over?|Someone starts washing dishes|The playlist repeats|The host puts leftovers in boxes|Everyone searches for their shoes
Which superpower would be most useful on a family holiday?|Teleport to the hotel|Find clean toilets instantly|Make queues disappear|Always find the best snack
What is the worst thing to hear just as you leave home?|Wait, take a photo|Did you switch off the lights?|We changed the plan|Come back for one small thing
What deserves a dramatic background score?|Opening the restaurant bill|Finding the last samosa|Seeing the group photo|Getting the final car seat
Which group-chat message is most suspicious?|Anyone free tomorrow?|Trust me, it's nearby|Just a small plan|I have a surprise
What is the funniest thing to discover in an old photo?|Matching haircuts|Unbelievably tiny sunglasses|A legendary pose|Everyone staring elsewhere
What should every party have a backup supply of?|Phone chargers|Extra ice|Emergency snacks|A spare playlist
Which item would mysteriously disappear first at a picnic?|The chips|The good seats|The only charger|The person holding the camera
What would be the worst job at a wedding?|Keeping kids still for photos|Finding matching footwear|Guarding the dessert counter|Explaining directions to everybody
Which unofficial title would you award your group?|Certified snack department|Ministry of delayed plans|Professional photo retakers|International gossip bureau
What is the best excuse to avoid doing dishes?|I'm supervising|I'm still digesting|I'm picking the music|I'm looking for a towel
What is the ultimate small victory?|A perfectly round roti|Getting the last piece of dessert|Finding a close parking spot|Nobody asks you to repeat the story
Which announcement makes everyone suddenly alert?|Dessert is served|The bill is here|The Wi-Fi password changed|The photographer is leaving
What should be banned from a group road trip?|Backseat DJs with no requests|Mystery bathroom stops|Opening the snack bag too early|Asking are we there yet
What is the most dangerous phrase at a buffet?|Just one more plate|Save me some|I only came for dessert|Let's try everything
What would a comedy film about this room be called?|Five Minutes Away|Mission: Last Samosa|The Great Plan That Never Happened|Everybody Wants the Window Seat
Which thing would start a silly household debate?|Fan speed|Where to order food|Who gets the remote|How to cut the cake
What makes a party photo instantly iconic?|An accidental blink|A wildly dramatic pose|Someone holding food|One person looking the wrong way
`),
 mind:lines(`
The pizza arrives. Which slice goes first?|The biggest one|The cheesiest one|The one without olives|Whatever is closest
Pick the most dramatic way to announce dinner.|Ring a bell|Play a victory song|Send a group message|Shout from the kitchen
Which snack would you take on a secret midnight mission?|Chips|Chocolate|Biscuits|Popcorn
Choose a silly group mascot.|A dancing potato|A confused penguin|A dramatic pigeon|A sleepy panda
What would you name a magical flying rickshaw?|Hover Wala|Turbo Tuk Tuk|Rickshaw Express|Auto Pilot
Pick a reward for winning game night.|A golden spoon|A crown made of paper|The last brownie|Bragging rights
You find an extra chair at a crowded party. What happens next?|Reserve it for someone|Sit immediately|Use it for bags|Offer it to the host
Pick a sound to play when someone arrives late.|Doorbell remix|Royal trumpet|Clapping|Dramatic drumroll
Which food is best to share without plates?|Popcorn|French fries|Pakoras|Mini sandwiches
Choose a group selfie pose.|Serious film poster|Invisible moustaches|Hands in the air|Superhero stance
What would you pack first for a surprise trip?|Snacks|Charger|Sunglasses|Comfy shoes
Which imaginary shop should exist?|Emergency nap cafe|Instant party planner|Unlimited chutney bar|Lost charger museum
What should the winner of a silly argument receive?|A tiny trophy|A sticker|A victory dance|One extra dessert
What's the best rainy-day plan?|Chai and pakoras|Board games|Movie marathon|Indoor picnic
Which household item deserves a fan club?|The remote|The air conditioner|The fridge|The pressure cooker
`),
 rare:lines(`
Pick an object to carry down a wedding stage like a trophy.|A tiffin|A slipper|A water bottle|An umbrella|A pillow|A ladle
Pick a ridiculous name for a group chat.|Snack Patrol|Plan Pending|Photo Committee|Sofa Squad|Chai Champions|No Context Club
Pick a snack to smuggle into a movie night.|Chakli|Makhana|Fruit|Khakhra|Cookies|Popcorn
Pick a dramatic excuse for losing a game.|Mercury was distracted|My chair was unlucky|The snack distracted me|My thumbs need training|I was saving my energy|The Wi-Fi was jealous
Pick a strange theme for a birthday party.|Pajama Olympics|Potato Parade|Reverse Day|Pillow Palace|Tiny Hats|Mismatched Socks
Pick a job for a lazy superhero.|Remote finder|Nap protector|Chutney tester|Fan adjuster|Blanket distributor|Phone charger detective
Pick a dance move that should have a silly name.|The Wobbly Dosa|The Elevator Button|The Flying Chappal|The Chai Stir|The Spinning Tiffin|The Sleepy Penguin
Pick an absurd prize for a trivia champion.|A plastic ladle|A gold paper crown|A framed receipt|A rainbow sock|A giant pencil|A cup of ice
Pick a fictional taxi service.|Auto Potter|Snack Cab|Rickshaw Rocket|Sofa Shuttle|Chai Wheels|Zoom Tiffin
Pick a thing to name your group after.|A pressure cooker|A wet umbrella|A remote control|A cheeseball|A traffic cone|A tiny spoon
You must wear one silly accessory all day. Which one?|Paper moustache|Glitter bow tie|Oversized glasses|Tiny hat|Flower garland|Neon socks
Pick something to turn into a disco ball.|Watermelon|Coconut|Helmet|Lunchbox|Potato|Teapot
Pick a funny excuse for arriving early.|I heard snacks|I forgot the time|I wanted the best seat|My auto was a rocket|I misread the invite|I wanted to test the music
Pick a mystery ingredient for an imaginary pizza.|Pani puri|Chikki|Dhokla|Papad|Jalebi|Banana
Pick an unusual sound for a doorbell.|Pressure cooker whistle|Duck quack|Bike horn|Tabla solo|Cartoon boing|Tiny trumpet
Pick a silly talent for your group mascot.|Juggling spoons|Folding napkins|Whistling backwards|Dancing in slippers|Balancing lemons|Speed-peeling stickers
Pick an item to make into a party medal.|A bottle cap|A biscuit wrapper|A fridge magnet|A paperclip|A ribbon|A cardboard coin
Pick a snack to name a spacecraft.|Rocket Samosa|Saturn Sev|Dosa Explorer|Orbit Jalebi|Galaxy Chaat|Cosmic Kachori
Pick a room to turn into a dance floor.|Kitchen|Balcony|Hallway|Parking garage|Study|Dining room
Pick the most unexpected karaoke prop.|A broom|A banana|A remote|A hairbrush|A rolling pin|A spatula
`),
 punchline:funText(`
The group chat's official motto is: ______.
I arrived five minutes late because ______.
The last samosa disappeared. My alibi is ______.
My secret talent would be useful only if ______.
An Indian wedding without photos is basically ______.
If my couch could speak, it would say ______.
A dramatic movie trailer for our road trip would begin with ______.
Introducing the world's least useful app: ______.
If the fridge charged admission, the ticket would include ______.
The unexpected item in my travel bag was ______.
My award acceptance speech for Best Snack Eater: ______.
The Wi-Fi password at our imaginary hotel is ______.
The worst name for a luxury restaurant: ______.
The wedding DJ announced one last song, then ______.
The detective solved the missing dessert case by discovering ______.
Our group should start a business selling ______.
One thing that should never be followed by trust me: ______.
The secret ingredient in my famous imaginary recipe: ______.
The group photo was delayed because ______.
My personal trainer is a potato. Its first instruction: ______.
`),
 drawing:funText(`A samosa wearing sunglasses
A rickshaw powered by balloons
A dancing pressure cooker
A penguin eating pani puri
A dramatic potato on a movie poster
A superhero looking for a charger
A cat stealing a slice of pizza
A pigeon at a wedding buffet
A tiny elephant carrying a huge umbrella
A robot dancing garba
A banana conducting an orchestra
A ghost ordering chai
A spoon winning a medal
A sloth racing a scooter
A disco ball made of laddoos
A popcorn rocket
A happy coconut on holiday
A traffic light wearing a crown`),
 meter:funText(`How many seconds before someone checks their phone during a group photo?
How many minutes does a just-five-minutes friend actually take?
How many selfies before the group agrees on one?
How many minutes would it take this group to decide where to eat?
How many seconds would a plate of jalebis survive in this room?
How many people could fit on the sofa if everyone squeezes?
How many photos would a dancing potato post on holiday?
How many minutes could this room survive without Wi-Fi?
How many snacks should be packed for a one-hour road trip?
How many seconds should a royal entrance at game night take?
How many messages before a group chat actually confirms a plan?
How many seconds would you give a penguin to learn garba?
How many pillows would a pillow fort palace need?
How many songs would it take for everyone to join the dance floor?
How many times should the host be allowed to say one last round?`),
 spy:lines(`
Samosa|Kachori
Group selfie|Passport photo
Wedding buffet|Hotel breakfast
Rickshaw|Taxi
Pillow fort|Tent
Mango lassi|Mango shake
Dhol|Tabla
Remote control|Game controller
Chakli|Sev
Party hat|Birthday crown
Chutney|Dip
Popcorn|Makhana
Tiffin|Picnic basket
Umbrella|Raincoat
Paper plane|Paper boat
`)
 },
 friends:{
 vote:lines(`
A friend says five minutes away. Where are they?|Still at home|In the lift|Looking for the keys|Actually nearby
What is our group's unofficial weekend hobby?|Making plans|Cancelling plans|Ordering food|Sending reels
What would be the worst punishment for losing a friendly bet?|Pick the next playlist|Tell a terrible joke|Do a silly victory dance for the winner|Carry everyone's snack bags
What happens when four friends split a restaurant bill?|Calculator appears|Someone opens a spreadsheet|Everyone remembers extra fries|One person says round it off
Which friend-group role is essential?|The planner|The photographer|The snack expert|The one who says yes
What is the defining feature of a great group trip?|Unplanned food stops|Chaotic playlists|Matching terrible photos|Laughing at the same joke
Which message should trigger a five-minute siren?|I'm leaving now|Let's meet early|Where are you guys?|Just checking prices
What is the best way to celebrate a friend's win?|Make a fake award speech|Start a terrible chant|Confetti from paper|Give them the best snack
`),
 mind:lines(`
Pick the best activity for friends with no plan.|Chai|Cards|Late-night drive|Movie
The playlist is awful. Choose a replacement genre.|Retro Bollywood|Disco|Party pop|Road-trip classics
Which group-trip seat gets claimed first?|Front|Window|Back middle|Anywhere near the snacks
Choose a friendship achievement trophy.|Best planner|Best storyteller|Best snack supplier|Best laugh
Which snack belongs on the table at a marathon gossip session?|Fries|Nachos|Pakoras|Cookies
Choose a ridiculous name for a friends' band.|The Late Arrivals|Chai and Chill|The Misplaced Keys|Snack Break
What would you send after the group finally confirms a plan?|Confetti emoji|Screenshot for proof|A dancing GIF|A dramatic voice note
Pick a fake souvenir from your friends' trip.|A tiny traffic cone|A hotel keychain|A fridge magnet|A framed group selfie
`),
 rare:lines(`
A friend is late. Choose a harmless welcome ceremony.|Royal wave|Slow clap|An imaginary red carpet|Drumroll|A silly salute|A fake press conference
Pick a weird group trip destination.|A giant spoon museum|A pillow factory|A miniature railway|A mango farm|A puppet theatre|A rooftop garden
Pick a friendship club uniform.|Matching hats|Neon socks|Retro sunglasses|Printed scarves|Tie-dye tees|Paper crowns
Choose an excuse for an unfinished group plan.|Calendar rebellion|Snack emergency|Autocorrect disaster|The weather had opinions|The map got shy|The planner fell asleep
Pick a strange souvenir for all friends.|A tiny whisk|A funny keychain|A cartoon bookmark|A toy auto|A paper medal|A novelty pen
Name a pretend award for your group.|Most Dramatic Entry|Top Snack Strategist|Best Fake Drumroll|Quickest Selfie|Finest Group Chant|Greatest Plan Rescue
`),
 punchline:funText(`Our group makes plans with the efficiency of ______.
Five minutes away translates to ______.
Our friendship survived ______.
A museum about this group would display ______.
The one thing that should never be in charge of our itinerary: ______.
A friend sent me 47 reels; the 48th was ______.
The unofficial soundtrack of our group trip is ______.
The group finally agreed on a restaurant, but ______.
The Wi-Fi went out during game night, so we ______.
Our fictional startup's pitch: ______.
If we had a group mascot, its embarrassing hobby would be ______.
Our group invented a new holiday called ______.`),
 drawing:funText(`A friend sprinting towards a pizza box
A group selfie with a surprise llama
A pizza slice riding a scooter
A microphone made of french fries
A road trip car full of pillows
A dancing friend in enormous sunglasses`),
 meter:funText(`How many minutes before a friend sends another reel?
How many seconds to invent a song about your friends?
How many chips would vanish during a ten-minute chat?
How many messages to organise a surprise birthday?
How many attempts before the friends' selfie is approved?
How many stops should a snack-only road trip have?`),
 spy:lines(`Road trip|Train trip
Group chat|Video call
Karaoke|Dance-off`)
 },
 family:{
 vote:lines(`
Which announcement gets a family to the living room fastest?|Cake is ready|The Wi-Fi is back|Old photos are here|Someone found the remote
What is the classic family packing strategy?|Pack everything twice|Forget the charger|Take emergency snacks|Bring a bag inside a bag
Which household object is secretly the most powerful?|The remote|The good chair|The pressure cooker|The dining table
A family gets one magical household helper. What should it do?|Fold laundry|Find lost keys|Refill snack jars|Untangle chargers
What must happen before everyone can eat at a gathering?|A photo|An extra plate|A second round of greetings|One more person arrives
Which family tradition deserves its own festival?|Sunday breakfast|Birthday cake cutting|Holiday movies|Afternoon chai
What would make a family group chat even funnier?|A weekly quiz|A photo from the archives|A silly sticker contest|A recipe mix-up
What would be the best family game-night trophy?|Golden remote|Silver tiffin|Crown of cushions|Tiny rolling pin
`),
 mind:lines(`
Pick the best part of a family get-together.|Food|Stories|Games|Photos
Which home comfort would you take to a hotel?|Favourite pillow|Chai cup|Blanket|Slippers
Pick a surprise gift for the whole family.|Board game|Huge cake|Photo album|Movie tickets
What should be the soundtrack to Sunday cleaning?|Retro hits|Garba|Drum beats|Funny radio jingles
Which dessert should be the centrepiece of a family feast?|Gulab jamun|Shrikhand|Jalebi|Ice cream
Choose a family holiday souvenir.|Fridge magnet|Group photo|Local snack|Little keychain
What gets a special place at the family table?|The pickle jar|The big serving spoon|The special chutney|The dessert bowl
Choose the family movie-night theme.|Comedy|Adventure|Mystery|Musical
`),
 rare:lines(`
Pick a silly honorary family title.|Chief Chai Officer|Minister of Memories|Cushion Captain|Snack Inspector|Remote Sheriff|Photo Director
Pick a surprise use for a giant steel plate.|Moon disguise|Disco prop|Medal|Steering wheel|Drum|Flying saucer
Choose a new imaginary family ritual.|Friday funny hats|Sunday paper crown|Monday joke circle|Wednesday chai toast|Saturday dance minute|Tuesday sock contest
Pick an object to hide a tiny surprise gift inside.|Empty tiffin|Pillow cover|Recipe book|Paper bag|Shoe box|Tea tin
Choose a cartoon appliance to host a family party.|Chatty fridge|Dancing kettle|Singing toaster|Cheerful fan|Juggling mixer|Smiling microwave
Pick a funny name for the family home theatre.|Cushion Cinema|Chai Multiplex|Remote Royale|Sofa Screen|Popcorn Palace|Homeflix
`),
 punchline:funText(`At a family lunch, just a little more means ______.
The family's most mysterious cupboard contains ______.
My imaginary household robot keeps asking ______.
The remote disappeared again because ______.
If the family WhatsApp group had a news anchor, today's headline: ______.
The family album's funniest forgotten caption: ______.
Our Sunday breakfast deserves an award for ______.
Grandma's magical recipe book has one unusual instruction: ______.
A family holiday packing list should include ______.
The household declared a national holiday when ______.
We planned a quiet movie night, but ______.
Our dining table would be a reality show called ______.`),
 drawing:funText(`A pressure cooker conducting a choir
A giant family tiffin
A grandparent riding a cartoon rocket
A sofa wearing a royal crown
A remote control on a throne
A family gathering under a giant jalebi`),
 meter:funText(`How many good-morning stickers could appear in a family chat in a week?
How many minutes to get everyone seated for a family photo?
How many spoons would a family-sized ice cream sundae need?
How many stories could fit into one tea break?
How many cushions would make the perfect family movie fort?
How many minutes before someone says have some more at dinner?`),
 spy:lines(`Dining table|Coffee table
Family album|Scrapbook
Pressure cooker|Rice cooker`)
 },
 cousins:{
 vote:lines(`
The cousins reunite after months. What's the first group activity?|Recreate an old photo|Order snacks|Play cards|Tell childhood stories
What is the biggest cousin sleepover dilemma?|Who gets the mattress|What to watch|When to order food|Who turns off the light
What deserves a cousins-only trophy?|Best inside joke|Best childhood memory|Best silly dance|Best snack discovery
What happens when cousins are asked to take one group picture?|Twenty pictures happen|Everyone swaps positions|A dramatic pose appears|Someone laughs too soon
Where does a spontaneous cousin competition usually happen?|At the dining table|In the car|On the sofa|On the dance floor
Which cousin mission would make the best tiny heist movie?|Find the last dessert|Reserve a good seat|Sneak in a midnight snack|Locate the lost charger
What is the essential ingredient for a cousins' game night?|Snacks|Music|Friendly arguments|Silly nicknames
Which childhood game should come back for a family gathering?|Hide and seek|Antakshari|Drawing contest|Musical chairs
`),
 mind:lines(`
Pick the best cousins-only outing.|Street food|Bowling|Arcade|Movie
You find old cousin photos. What should you do?|Recreate the poses|Make an album|Frame the funniest|Create a slideshow
Pick a midnight snack for a cousin sleepover.|Maggi|Popcorn|Ice cream|Toast
Choose a cousin squad colour.|Neon green|Electric purple|Sunshine yellow|Bright blue
Which silly challenge should happen at the next reunion?|Dance freeze|Paper-plane race|Tongue twister|Drawing with closed eyes
Pick a name for the cousins' imaginary café.|Reunion Cafe|Midnight Maggi|Cousin Corner|Chai Circle
Which board-game victory deserves a dance?|A lucky dice roll|A perfect guess|A last-second comeback|A clean sweep
Choose the soundtrack for an old-photo slideshow.|Tiny trumpet|Disco song|Funny drums|Movie trailer music
`),
 rare:lines(`
Pick a cousin reunion theme.|Retro photos|Neon night|Pajama party|Mini Olympics|Silly hats|Snack fest
Choose a silly cousin tournament event.|Tissue toss|Spoon balancing|Sock matching|Paper-plane flight|Balloon volleyball|Pillow stack
Pick a funny cousin team mascot.|Disco duck|Sleepy leopard|Flying squirrel|Proud potato|Chai cat|Party parrot
Pick a bizarre prize for the cousins' winner.|Golden noodle|Cardboard throne|Glitter spoon|Tiny whistle|Fake crown|Giant sticker
Choose a made-up cousins' secret handshake ending.|Finger drumroll|Mini wave|Jazz hands|Thumb salute|Invisible high five|Air trumpet
Pick a cousin club password.|Midnight Maggi|Operation Papad|Cushion Kingdom|Mission Chutney|Pillow Patrol|Snack Express
`),
 punchline:funText(`The cousins' group chat should be classified as ______.
Our childhood photos prove that ______.
The secret cousin treaty says ______.
At our reunion, the most competitive event will be ______.
The midnight snack expedition failed because ______.
If cousins had a national anthem, the chorus would be about ______.
We were told to sit nicely for the picture, so we ______.
The cousins-only award for lifetime achievement is ______.
A cousin sleepover requires one vital survival item: ______.
The group invented an entirely new dance called ______.
Family gatherings have a secret bonus level called ______.
Our cousin team mascot was fired for ______.`),
 drawing:funText(`Cousins holding a giant snack trophy
A midnight Maggi mission
A balloon volleyball champion
A paper plane with tiny sunglasses
A pillow fort with a royal flag
A cousin squad as dancing robots`),
 meter:funText(`How many seconds until cousins laugh during a serious photo?
How many minutes to build the ultimate sleepover pillow fort?
How many packets of noodles would a midnight cousin café stock?
How many games before a cousin demands a rematch?
How many old photos are needed for a reunion slideshow?
How many seconds to invent a cousin squad handshake?`),
 spy:lines(`Sleepover|Campout
Antakshari|Karaoke
Maggi|Pasta`)
 }
}
const FUN_VIBES=['mixed','friends','family','cousins']
function selectedFunVibe(){return typeof riotSettings!=='undefined'&&FUN_VIBES.includes(riotSettings.vibe)?riotSettings.vibe:'mixed'}
function themedFunRows(kind,vibe=selectedFunVibe()){return (vibe==='mixed'?['common','friends','family','cousins']:['common',vibe]).flatMap(k=>FUN_PROMPTS[k]?.[kind]||[])}
function funPool(kind,classic=[],vibe=selectedFunVibe()){return [...themedFunRows(kind,vibe),...classic]}
function funPrompt(key,kind,classic=[]){
 const pool=themedFunRows(kind),recent=new Set(recentPrompts()),used=riotUsed.get(key)||new Set()
 const featured=addaSocial[kind]?.filter(row=>{const id=promptFingerprint(key,row);return !recent.has(id)&&!used.has(id)})
 if(featured?.length&&used.size%2===0)return remixSocial(uniquePrompt(key,featured))
 if(pool.some(row=>{const id=promptFingerprint(key,row);return !recent.has(id)&&!used.has(id)}))return remixSocial(uniquePrompt(key,pool))
 return remixSocial(uniquePrompt(key,funPool(kind,classic)))
}
function funRareLineup(count,classic){
 const themed=themedFunRows('rare'),seen=new Set(recentPrompts()),known=new Set(themed.map(x=>promptFingerprint('rare',x))),allClassic=classic.filter(x=>!known.has(promptFingerprint('rare',x))),fresh=x=>!seen.has(promptFingerprint('rare',x))
 return [themed.filter(fresh),allClassic.filter(fresh),themed.filter(x=>!fresh(x)),allClassic.filter(x=>!fresh(x))].flatMap(shuffle).slice(0,count)
}
const funMemeCaptions=[
 ['Your jaw drops when the bill includes six extra desserts.','You gasp as your childhood photo appears on the big screen.','You stare wide-eyed as the last samosa vanishes.'],
 ['Victory cheer: everyone finally confirms the road-trip dates.','Arms raised in triumph as your cousin wins the dance-off.','You do a victory dance as the buffet opens.'],
 ['The group suggests the same restaurant for the tenth time.','Your friend plays a song you hear every day.','Someone says the selfie needs to be retaken again.'],
 ['The family gives you three different directions to the same shop.','The group chat has 80 messages but no actual plan.','Someone gives you a snack recipe with no measurements.'],
 ['Bouncing with excitement when the birthday cake arrives.','You can hardly contain your excitement for the dance challenge.','You jump up excitedly when the snack delivery arrives.'],
 ['The cousins insist on another movie after midnight.','The family road trip starts before sunrise.','Someone gives a twenty-minute speech before dinner.'],
 ['A friend says the restaurant will definitely have no queue.','Someone claims the missing chips ate themselves.','The group insists this will be the last selfie.'],
 ['You beam as the waiter brings complimentary dessert.','A delighted smile: your seat has the only working charger.','You smile warmly as the family finds a long-lost group photo.'],
 ['You are elected to choose food for fifteen people.','The photographer asks everyone to stand perfectly still.','All the cousins ask for a different song at once.'],
 ['The serious group photo turns into a ridiculous pose.','Someone invents a dance named after a vegetable.','A friend tells a joke that makes the whole table giggle.'],
 ['You guessed the room vote without even thinking.','You found the ideal parking spot on the first try.','You remembered the lyrics when everyone else forgot.'],
 ['Someone takes a blurry photo after ten minutes of posing.','Your friend packed everything except their shoes.','The group plans a picnic and forgets the picnic basket.']
]
riotMemes.forEach((row,i)=>row.push(...funMemeCaptions[i]))
function partyFunStats(){return Object.fromEntries(Object.keys(FUN_PROMPTS.common).map(k=>[k,themedFunRows(k,'mixed').length]).concat([['meme',funMemeCaptions.flat().length]]))}

/* V17 party-tested style: grounded in recognisable situations, balanced choices,
   no personal attacks, awkward disclosures or random nonsense distractors. */
const RIOT_FRESH_FUN={
 common:{
 vote:lines(`
Your group is booking a holiday. Which message ends the entire discussion?|Let's check everyone's leave|We should compare all hotels|Can we go a week earlier?|My parents might have plans
You open the fridge for a midnight snack. What is the biggest betrayal?|Empty ice-cream tub|Water in a juice bottle|Leftover vegetables in a dessert box|Someone ate the last chocolate
Which deserves its own award at game night?|Best accidental wrong answer|Most dramatic countdown|Fastest snack break|Most confident last-place finish
The restaurant says your table will be ready in five minutes. What do you do?|Wait patiently|Check the menu now|Start searching another place|Order something at the counter
Which group-photo disaster is hardest to fix?|Someone blinked|A stranger walked through|Nobody looked at the same camera|Half the group was cropped
A friend says they have a secret recipe. What is most likely the secret?|Extra cheese|A ready-made packet|A generous amount of butter|They never measure anything
What would be the toughest level in a game about everyday life?|Finding a matching sock|Leaving the house on time|Fitting leftovers in the fridge|Choosing a movie with everyone
Which object should receive an employee-of-the-month award?|Phone charger|Water bottle|TV remote|Pressure cooker
Which sentence means the plan is about to change?|Everyone is coming, right?|I've got a better idea|We can adjust a little|Let's just see
What would be the funniest prize for a party champion?|A ceremonial rolling pin|A tiny plastic crown|The last gulab jamun|Control of the playlist
What would a group chat's annual report celebrate?|Most ignored message|Longest voice note|Most cancelled plan|Most forwarded meme
Which would be the worst thing to bring to a potluck?|A spoon but no meal|An enormous packet of plain ice|A dish that needs an oven|A cake with no knife
`),
 mind:lines(`
A restaurant offers one free upgrade. Which do you choose?|Unlimited starters|Bigger dessert|Window table|Free drinks
Choose the group's official victory pose.|Arms crossed|Both hands up|Air guitar|Finger heart
Pick a midnight movie-night snack.|Maggi|Popcorn|Pizza|Ice cream
Choose the most comfortable spot at a house party.|Corner sofa|Balcony chair|Dining table|Floor cushion
Which souvenir would you actually keep from a silly trip?|A funny magnet|A silly photo|A snack wrapper with a story|A handwritten note
Pick one thing to add to a magical hotel room.|Snack drawer|Perfect shower|Automatic curtain|Unlimited pillows
You have ten minutes before everyone arrives. What matters most?|Clean living room|Ready snacks|Music playing|Charged phones
Choose a name for a team that keeps finishing second.|Silver Squad|Almost Legends|The Comeback Club|Second Helpings
A party playlist needs a surprise category. Which one?|Retro Bollywood|Wedding dance songs|Nostalgic TV themes|Road-trip classics
Choose an imaginary family mascot.|A bossy parrot|A cheerful elephant|A sleepy cat|An enthusiastic puppy
What would you save first from a buffet running out?|Gulab jamun|Pani puri|Pav bhaji|Paneer tikka
Pick a mode for the next game.|Full strategy|Pure luck|Fast fingers|Funny answers
`),
 rare:lines(`
Pick a nickname for the person controlling the party playlist.|DJ Dhokla|Chief Bass Officer|Volume Minister|Captain Chai|Disco Didi|Beat Babu
Choose one silly excuse for finishing last.|My thumbs were buffering|I was studying the competition|My snack needed attention|I was saving energy|My lucky seat moved|The countdown surprised me
Pick a dramatic title for a movie about a family buffet.|The Great Plate Escape|Mission: Extra Chutney|The Last Jalebi|Return of the Hungry Cousins|Feast and Furious|Operation Second Serving
Choose an absurd thing to appoint as the referee.|A teddy bear|A pressure cooker|A houseplant|A rubber duck|A clock|A cushion
Pick a ridiculous talent for a talent show.|Perfect chai whistle|Speed sock matching|Silent crunching|One-handed snack opening|Memorising restaurant menus|Identifying footsteps
Choose a name for the party's imaginary trophy.|Golden Samosa|Supreme Spoon|Grand Mango|Royal Remote|Platinum Pillow|Diamond Dhokla
Pick a thing to attach a tiny 'reserved' sign to.|A samosa|A TV remote|A sofa cushion|A phone charger|A slice of cake|A balcony chair
Choose a silly feature for a future smartphone.|Emergency snack finder|Automatic group photo fixer|Voice note summariser|Lost sock radar|Instant chai detector|Wedding dance coach
`),
 punchline:funText(`
Write the notification your stomach would send at 11:47 pm.
What would the group chat say if it could resign?
Give your phone battery a dramatic Bollywood dialogue.
Invent a warning label for a family WhatsApp group.
Write a one-line complaint from the last samosa on the plate.
Your sofa is interviewed on television. What does it complain about?
Invent an acceptance speech for winning a competition you did not enter.
What would a restaurant menu say about the person who reads it for twenty minutes?
You are the new CEO of weekends. Announce your first silly policy.
Give an absurd explanation for why a group photo takes twelve attempts.
Write an advertisement for the world's least useful superpower.
What is the title of the movie about today's group chat?
`),
 drawing:funText(`A samosa on a throne
A chai cup doing yoga
A phone chasing its charger
A cat as a wedding DJ
A sofa wearing sunglasses
A mango holding a trophy
A pressure cooker in a dance competition
A pizza slice on holiday`),
 spy:lines(`Water bottle|Thermos
Wedding invitation|Birthday invitation
Kulfi|Ice cream
School bus|City bus
Suitcase|Backpack
Chai stall|Coffee shop
Picnic basket|Lunch box
Taxi|Auto rickshaw`)
 },
 friends:{
 vote:lines(`The group reaches Goa. What's the first argument?|Where to eat|Who gets which bed|Who controls the speaker|When to take photos
Your friend says 'I'm on my way'. Where are they probably?|Looking for keys|Still getting dressed|Waiting for a cab|Actually nearby
What is the strongest sign that a friend knows you well?|Orders your usual snack|Knows your embarrassing story|Sends the exact right meme|Saves you a seat
Which should be a mandatory group trip rule?|One person handles bookings|Nobody changes the playlist mid-song|Everyone pays the same day|No one says five more minutes`),
 mind:lines(`Pick a reward for the friend who finally organised the trip.|Free dessert|The best bed|Control of music|A dramatic thank-you speech
Pick the best way to rescue a cancelled plan.|Order food at home|Movie marathon|Spontaneous drive|Game night
Choose what to bring to a friend's house unannounced.|Snacks|Board game|Cold coffee|Extra charger
Choose the group's official meeting point.|Café|Someone's living room|Mall food court|The car park`),
 punchline:funText(`Compose the most dramatic message to announce that you're actually leaving home.
Write a restaurant review for the imaginary café where your friend takes twenty minutes to order.
What should a certificate for surviving a group trip say?
Invent a harmless group-chat status after everyone cancels the plan.`)
 },
 family:{
 vote:lines(`What causes the biggest debate before a family movie?|Genre|Language|Who has the remote|Whether to watch anything
What makes a family lunch last an extra hour?|Second helpings|Old stories|Dessert debate|One more family photo
Which household item has the most mysterious hiding place?|TV remote|Scissors|Spare keys|Phone charger
What is the official sign that a family trip has begun?|Everyone buckles up|Someone starts snacks|The first wrong turn|Someone asks where the tickets are`),
 mind:lines(`Choose the best family evening activity.|Antakshari|Cards|Movie|Cooking together
Pick something to pack extra for a picnic.|Water|Snacks|Napkins|Phone charger
Choose one thing a family reunion needs.|Good food|Music|Old photos|A game tournament
Pick a way to announce dessert.|Ring a bell|Shout from the kitchen|Group message|Serve everyone a surprise`),
 punchline:funText(`What would the family fridge write in its annual report?
Write a funny speech for the world's most enthusiastic family photographer.
Invent a harmless title for someone who always offers another helping.
Write the announcement for the last family member to find their shoes.`)
 },
 cousins:{
 vote:lines(`The wedding dance starts in ten minutes. What is most likely happening?|One cousin forgot the steps|Everyone is taking photos|A costume emergency|Someone is at the buffet
What would cousins vote to add to a family wedding?|Midnight Maggi counter|Cousin-only dance floor|Unlimited group photos|A snack trolley
Which cousin group-chat message gets the fastest replies?|Food is here|Who's still awake?|Send the photos|I've got a story
Everyone wants the window seat on a family trip. What decides it?|Rock paper scissors|First person there|Longest negotiation|The most dramatic plea`),
 mind:lines(`Choose the cousin reunion's official dessert.|Jalebi|Gulab jamun|Ice cream|Brownie
Choose a secret cousin headquarters.|Balcony|Terrace|Guest room|Snack counter
Pick the final song category at a wedding after-party.|Classic Bollywood|Dance number|Retro hits|Everyone's favourite
Pick the best activity after a huge wedding lunch.|Nap|Photo session|Game night|A walk`),
 punchline:funText(`Invent the title of a documentary about cousins getting ready for a wedding.
Write the emergency announcement for a missing wedding-dance shoe.
What would a group photo's caption say if it could talk?
Compose a formal complaint from the last gulab jamun to the cousins.`)
 }
};
for(const [vibe,sets] of Object.entries(RIOT_FRESH_FUN))for(const [kind,rows] of Object.entries(sets)){FUN_PROMPTS[vibe][kind]??=[];FUN_PROMPTS[vibe][kind].push(...rows)}

// Lead with a new situation, then alternate with the selected audience's bank.
const addaSocial={
 vote:lines(`
The cab is downstairs. Which reply means you should cancel it?|Putting on shoes|Bas two minutes|Send the location again|Is everyone wearing jeans?
You paid for the whole table. Which UPI note hurts the most?|Full and final|Balance next time|Thanks sponsor|Trial payment ₹1
The DJ stops mid-sangeet. Who saves the night?|Dhol uncle|The cousin with a speaker|The bride on the mic|The clapping aunties
Which society WhatsApp message gets 83 replies before breakfast?|Whose car is this?|Leopard spotted nearby|Lift working now|Please stop replying OK
The wedding buffet closes in 90 seconds. What is your move?|Make a chaat run|Stack two plates|Send a cousin for dessert|Find the live counter
What counts as a bigger betrayal on a train trip?|Taking the window seat|Opening chips while I sleep|Trading our seats away|Forgetting the achar
Which line makes a Goa plan officially dead?|Let's make a poll|Check after appraisal|My cousin has a villa|What about Lonavala?
Which family fridge discovery hurts most?|Dhaniya in an ice cream tub|Water in a Sprite bottle|Sewing kit in a sweet box|Empty dabba with a lid`),
 mind:lines(`
Complete the sentence. “Beta, just show them one…”|Dance step|Report card|Holiday photo|Magic trick
Mum calls twice while you are out. Guess the third message.|Pick up|Bring dahi|Where are you?|Call Papa
A cousin walks into the shaadi with an empty backpack. What goes in first?|Bride's slippers|Return gifts|Emergency snacks|Phone chargers
The auto driver says “meter se”. What do you check first?|The meter|The route|Your luck|If he meant you
Someone says “light dinner” at 10 pm. What arrives?|Khichdi|Pav bhaji|Three starters|Maggi
There is one steel dabba in the hotel room. What's inside?|Thepla|Dry fruits|Mathri|Yesterday's parathas
The cricket ball lands on a balcony. Who goes to ask for it?|The youngest|The batter|The polite one|The building resident
Dad says “take one nice picture of me”. Where will it end up?|WhatsApp DP|Office profile|Family group|Framed at home`),
 rare:lines(`
Hide the last kaju katli where nobody will look.|Oats tin|Fridge door|Roti box|Puja shelf|Laptop bag|Freezer
You have to save a dull train journey with one item.|Uno deck|Bluetooth speaker|Achar|Power bank|Crossword|Chai flask
Choose a cover story for leaving garba after one song.|Broken sandal|Early flight|Missing cousin|Heavy outfit|Lost earring|Parking drama
Pick your position in the family wedding photo.|Edge|Behind the groom|Front row|Near the kids|On the stairs|Behind a pillar
The family trip has one spare seat. What travels on it?|Snack bag|Neck pillow|Big handbag|Water cooler|Extra blanket|Bluetooth speaker
Choose a job to avoid dancing at the sangeet.|Hold phones|Manage the DJ|Watch the gifts|Film reels|Find relatives|Guard the shoes`),
 punchline:funText(`
Your auto driver accepts the first fare you offer. What does the narrator say?
The lift opens and the entire baraat is inside. What does the security guard say?
Your cousin accidentally sends the Goa budget to the family group. Write Dad's reply.
Write the last line of a breakup letter to a dabba that never came back.
Aunty has seen your marks, salary and wedding outfit. What does she ask next?
Name the award for the person who sent ₹1 to test UPI and forgot the other ₹799.
Your society bans “Good morning” forwards. Write the first protest slogan.
A detective finds dhaniya in every ice cream tub. Give the film a title.
The DJ plays your song just as you get your dosa. Write your inner monologue.
The family group admin resigns. What is their one-line farewell message?`),
 drawing:funText(`
A pani puri bursting before it reaches your mouth
A groom on a scooter stuck behind his own baraat
An auto carrying a sofa
A pressure cooker whistling during a video call
A pigeon stealing a vada pav
A cricketer fishing a ball out of a water tank
A monkey taking a selfie at a hill station
A dandiya dancer tangled in fairy lights`),
 spy:lines(`
Mehendi|Haldi
Pani puri|Sev puri
Dandiya|Garba
Sleeper coach|AC coach
Jalebi|Imarti
Idli|Dhokla
Local train|Metro train
Dabba|Lunch tray`)
}
for(const [kind,rows] of Object.entries(addaSocial))FUN_PROMPTS.common[kind].push(...rows)

const sketchScenes=funText(`
A cow waiting at a red light on a scooter
A pressure cooker launching into space
A baraat stuck at a toll booth
A dosa rolled up like a yoga mat
An auto driver using a coconut as a helmet
A pigeon stealing the bride’s sunglasses
A chai cup taking a dip in a biscuit
A cricket umpire holding two umbrellas
A schoolbag bigger than the school bus
A peacock taking a passport photo
A traffic cop doing garba
A monkey ringing the society doorbell
A coconut playing tabla
An elephant trying to hide behind a palm tree
A round roti being measured with a compass
A wedding photographer falling into the pool
A family of four under one tiny umbrella
A jalebi winning a gold medal
A moustache floating in a cup of chai
A slipper flying towards a cockroach
A mango wearing a sherwani
An auto racing a bullet train
A samosa cooling off under a fan
A dabbawala balancing lunch boxes on a unicycle
`)
addaSocial.drawing.push(...sketchScenes)
FUN_PROMPTS.common.drawing.push(...sketchScenes)

// Each situation owns its alternatives. Draw a subset so the same question
// can play differently next time without unrelated or duplicate options.
const socialMenus=lines(`
vote|You’re stuck at a shaadi with 2% battery. What deserves the last photo?|The bride’s entry|Papa on the dance floor|The dessert spread|The cousins finally together|The missing shoes|Nani taking a selfie|The horse in sunglasses|The groom crying
vote|Your family is on a sleeper train. What turns it into a full picnic?|A stack of theplas|Six steel dabbas|A thermos of chai|A bag of oranges|Homemade achar|A bedsheet on the berth|A round of antakshari|A never-ending Uno game
vote|The society lifts are down. Which delivery makes you climb 12 floors?|A hot pizza|A phone upgrade|The wedding outfit|Melting kulfi|A forgotten house key|An exam hall ticket|A box of mangoes|Your new shoes
vote|Your cousin gets the remote for five minutes. What ruins the evening?|A karaoke video|A six-hour wedding film|A cricket replay|Holiday photos|A horror trailer|An old school dance|A fitness challenge|A stand-up clip nobody gets
vote|A wedding invitation says “intimate gathering”. What gives the game away?|Three valet desks|A drone squad|Two dance floors|A buffet map|A shuttle bus|A backstage pass|Eight live counters|A sponsor wall
vote|Which road-trip responsibility comes with the most power?|Holding the aux cable|Approving toilet stops|Choosing the dhaba|Controlling the AC|Guarding the snacks|Reading the map|Holding the toll money|Choosing the departure time
vote|What gets the loudest cheer at a building cricket match?|A six into a balcony|A diving catch|The secretary getting out|A disputed no-ball|Free nimbu pani|The last-ball win|A parent joining the team|Finding the lost ball
vote|The entire house is ready to leave. What causes a 20-minute delay?|A gas check|One more group photo|The wrong sandals|A parcel arriving|A neighbour in the lift|The missing car key|A last-minute outfit change|Someone making chai
vote|What would you happily queue for again at a wedding buffet?|Live jalebi|Mini dosas|Pani puri|Kulfi falooda|Hot gulab jamun|Cheese pav bhaji|Chocolate fountain|Fresh roomali roti
vote|The group chat has one new admin. What should be banned first?|Good morning GIFs|Unlabelled voice notes|Polls with 20 options|Spoilers|Forwarded offers|One-word replies|Screenshots of this chat|Calls at midnight
vote|Which small victory deserves a national holiday?|All friends paid their share|Found parking outside|Auto agreed on first try|Got a lower berth|Lift opened immediately|No queue at security|Perfectly round roti|The trip actually happened
vote|Which item would cause the most chaos if it disappeared during Diwali cleaning?|The box of extra wires|Old report cards|A favourite kurta|The remote|Grandma’s recipe book|Gift envelopes|The spare keys|A childhood photo album
mind|Your table is ordering just one starter. What lands first?|Paneer tikka|Crispy corn|Masala papad|Veg Manchurian|Hara bhara kebab|French fries|Cheese balls|Spring rolls
mind|The driver says “put on something everyone knows”. Which playlist?|Old Bollywood|Garba hits|Punjabi dance|Arijit favourites|90s remixes|Wedding songs|Indie pop|Retro disco
mind|The hotel breakfast closes in two minutes. What do you grab?|Aloo paratha|Toast|Dosa|Poha|Coffee|Fruit|Idli|Croissant
mind|One cousin says “meet at the usual spot”. Where do you go?|Terrace|Chai stall|Building gate|Parking lot|Playground|Sofa|Lobby|Corner shop
mind|The restaurant says “medium spicy”. What do you order as backup?|Chaas|Curd rice|Sweet lassi|Extra bread|Ice cream|Plain rice|Lime soda|Cold coffee
mind|Someone says “school picnic”. What do you immediately picture?|Bus singing|Matching caps|Chips packets|Window-seat fights|The headcount|A water park|A class photo|A lost lunch box
mind|Aunties are passing around an old photo. What gets discussed first?|Haircut|Height|Outfit|Family resemblance|Missing teeth|Glasses|Shoes|Pose
mind|The monsoon starts mid-match. What happens next?|Play on|Run for chai|Hide in the lift|Film a reel|Fight over the score|Switch to carrom|Slide in puddles|Order bhajiyas
rare|Pick a wedding counter where you won’t bump into anyone else.|Paan|Pasta|Kulfis|Chaat|Mocktails|Salad|Dosa|Momos|Soup|Jalebi
rare|Claim a place to hide from the cousins’ dance rehearsal.|Terrace|Gift table|Parking lot|Makeup room|DJ booth|Kitchen|Lift lobby|Photo booth|Green room|Valet desk
rare|Choose a snack for a road trip. Avoid bringing the same thing as anyone else.|Khakhra|Banana chips|Chikki|Thepla|Chakli|Makhana|Peanuts|Sev|Biscuits|Dhokla
rare|Everyone has to bring one thing to a colony picnic. Choose something unique.|Mat|Speaker|Badminton set|Ice box|Cards|Tissues|Paper cups|Ball|Umbrella|Kite
rare|Choose a school sports-day event nobody else will enter.|Lemon race|Sack race|Relay|Tug of war|Long jump|Frog race|Skipping|Discus|March past|High jump
rare|Book a seat at the family dinner. Avoid sitting in someone else’s spot.|Under the fan|Near the door|At the head|By the window|Near dessert|Next to Nani|On the sofa|Near the TV|At the kids’ table|Near the kitchen
rare|Everyone’s bringing a different mithai to Diwali. Pick yours.|Peda|Kaju katli|Rasgulla|Mysore pak|Jalebi|Soan papdi|Milk cake|Ladoo|Kalakand|Ghevar
rare|You can take one souvenir from the wedding. Avoid matching another player.|Menu card|Flower garland|Photo strip|Name tag|Fancy napkin|Return gift|Table number|Room key sleeve|Scented candle|Dance prop
`)
const socialAlternatives=new Map()
for(const [kind,prompt,...choices] of socialMenus){
 const row=[prompt,...choices.slice(0,kind==='rare'?6:4)]
 socialAlternatives.set(prompt,choices)
 FUN_PROMPTS.common[kind].push(row)
 addaSocial[kind].push(row)
}
function remixSocial(row){
 const options=socialAlternatives.get(row?.[0])
 return options?[row[0],...shuffle(options).slice(0,row.length-1)]:row
}
const spyPairs32=lines(`
Garba night|Sangeet night
Platform ticket|Movie ticket
Chai tapri|Juice stall
Vada pav|Dabeli
Wedding buffet|Hotel breakfast
School picnic|Office outing
Local train|School bus
Dhaba|Canteen
Dhokla|Khandvi
Carrom|Pool
Tiffin box|Mithai box
Water park|Amusement park
Baraat|Ganpati procession
Mehendi artist|Tattoo artist
Society meeting|Parent-teacher meeting
Tuition class|Dance class
Pav bhaji|Misal pav
Jalebi|Gulab jamun
Rangoli|Mandala
Hill station|Beach resort
`)
for(const pair of spyPairs32)if(!themedFunRows('spy','mixed').some(x=>x[0]===pair[0])){
 FUN_PROMPTS.common.spy.push(pair);addaSocial.spy.push(pair)
}
