/* NEXAVANTH data pools: word lists used by the deterministic generator. */
(typeof window !== 'undefined' ? window : globalThis).NXD = (() => {
  const w = s => s.split(' ');
  const L = s => s.split(';').map(x => x.split(','));
  return {
    fem: w('Aaliyah Adela Amara Anika Astrid Beatrix Camila Carmen Chiara Daria Elena Esme Fatima Freya Greta Hana Ines Isla Jana Keiko Leila Lucia Mara Mei Nadia Nora Odette Priya Rosa Sana Talia Uma Vera Wren Yara Zoya Ingrid Odalys Saoirse'),
    masc: w('Aarav Adrian Alaric Andre Bruno Caleb Dario Elias Emil Felix Gideon Hugo Idris Ivan Jonas Kofi Lars Leandro Marek Mateo Nikolai Omar Pavel Rafael Ravi Silas Tobias Viktor Wei Xavier Yusuf Zane Anselm Dmitri Kenji Orion Tariq Lucan Mikael'),
    neu: w('Ash Avery Blair Briar Cass Dale Eden Ezra Finley Harlow Indigo Jules Kai Lior Marlow Nico Onyx Parker Quinn Reese Sage Sky Tatum Vesper Wynn Zephyr Arlo Rowan Sasha Teagan Linden Remy Sloane Tamsin Winter Yael Lake'),
    last: w('Abara Aldous Alvarez Andersson Bauer Bellini Calloway Castellan Chen Dacosta Delacroix Dubois Eriksen Falk Fontaine Garnier Grayson Haddad Halvorsen Ibarra Ishikawa Jovanovic Kapoor Kessler Kowalski Laurent Lindqvist Madrigal Mbeki Moreau Nakamura Nilsson Novak Okafor Okonkwo Ortega Pasternak Petrov Quillfeather Rahman Ravenscroft Reyes Rossi Saito Sandoval Santiago Sokolov Strand Tanaka Thorne Tremblay Ueda Valdez Varga Vasquez Voss Wallin Whitlock Xu Yamada Zeller Zhou Achterberg Blackwood Castellanos Duvall Everhart Fairchild Greaves Holloway Ironside Jarrah Kestrel Lockhart Montclair Northcott Pemberton Rourke Sterling Trevino Underhill Vance Wexford Yarrow Ziegler Abernathy Brightwater Corvin Draven Ellery Foxglove Gallagher Hartwell'),
    mid: w('A B C D E F G H J K L M N P R S T V W Z'),
    cities: L('Lisbon,Portugal;Osaka,Japan;Nairobi,Kenya;Reykjavik,Iceland;Montreal,Canada;Lima,Peru;Hanoi,Vietnam;Porto Alegre,Brazil;Tallinn,Estonia;Cape Town,South Africa;Oaxaca,Mexico;Kraków,Poland;Mumbai,India;Seoul,South Korea;Marseille,France;Dunedin,New Zealand;Istanbul,Türkiye;Tromsø,Norway;Accra,Ghana;Valparaíso,Chile;Edinburgh,Scotland;Tbilisi,Georgia;Chiang Mai,Thailand;Medellín,Colombia;Rotterdam,Netherlands;Marrakesh,Morocco;Hobart,Australia;Bergen,Norway;Austin,USA;Portland,USA;Lagos,Nigeria;Kyoto,Japan;Split,Croatia;Cusco,Peru;Gdańsk,Poland;Bogotá,Colombia;Taipei,Taiwan;Ljubljana,Slovenia;Sevilla,Spain;Dakar,Senegal;Vancouver,Canada;Wellington,New Zealand;Bologna,Italy;Pune,India;Windhoek,Namibia;Tartu,Estonia;Havana,Cuba;Ulaanbaatar,Mongolia;Zanzibar,Tanzania;Hamburg,Germany'),
    catNames: ['Arts', 'Technology', 'Science', 'Nature', 'Craft', 'Sport', 'Wellness', 'Civic'],
    jobs: {
      Arts: w('painter illustrator film-editor sound-designer ceramicist novelist choreographer photographer').map(s => s.replace('-', ' ')),
      Technology: w('software-engineer game-developer robotics-tinkerer data-analyst UX-researcher security-auditor hardware-hacker ML-engineer').map(s => s.replace('-', ' ')),
      Science: w('marine-biologist astrophysicist geologist chemist neuroscientist climatologist botanist archaeologist').map(s => s.replace('-', ' ')),
      Nature: w('park-ranger beekeeper mountain-guide farmer wildlife-photographer birdwatcher forager sailor').map(s => s.replace('-', ' ')),
      Craft: w('carpenter luthier baker chef tailor blacksmith bookbinder barista'),
      Sport: w('climbing-coach marathon-runner yoga-teacher swim-coach cyclist boxing-trainer skater football-referee').map(s => s.replace('-', ' ')),
      Wellness: w('nurse therapist herbalist sleep-researcher physio midwife meditation-guide dietitian').map(s => s.replace('-', ' ')),
      Civic: w('urban-planner architect journalist teacher librarian founder translator lawyer').map(s => s.replace('-', ' '))
    },
    ints: {
      Arts: w('watercolor zines film-noir synth-music typography street-art poetry stage-lighting').map(s => s.replace('-', ' ')),
      Technology: w('open-source retro-computing generative-art mechanical-keyboards robotics cryptography indie-games home-servers').map(s => s.replace('-', ' ')),
      Science: w('deep-sea-life black-holes mineral-collecting fermentation-chemistry brain-maps glaciers moss ancient-trade').map(s => s.replace('-', ' ')),
      Nature: w('mushrooms birdsong tide-pools night-skies beekeeping alpine-lakes foraging weather').map(s => s.replace('-', ' ')),
      Craft: w('sourdough woodworking violin-making knife-forging natural-dyes letterpress espresso leatherwork').map(s => s.replace('-', ' ')),
      Sport: w('bouldering ultra-running open-water-swimming bike-touring fencing skateboarding trail-mapping kettlebells').map(s => s.replace('-', ' ')),
      Wellness: w('sleep-science breathwork tea-rituals herbal-gardens mobility cold-mornings journaling slow-living').map(s => s.replace('-', ' ')),
      Civic: w('public-transit local-history cooperative-housing maps community-radio libraries street-food civic-design').map(s => s.replace('-', ' ')),
      General: w('vinyl-records night-trains board-games cinema-clubs coffee-roasting street-photography language-learning thrifting rain-walks podcasts').map(s => s.replace('-', ' '))
    },
    hob: w('chess pottery night-cycling vinyl-digging urban-sketching sourdough stargazing retro-gaming knitting trail-running tabletop-RPGs gardening calligraphy fermenting kite-flying origami thrift-hunting language-swaps').map(s => s.replace('-', ' ')),
    pers: [
      ['Dreamer', ['Lives slowly and notices everything.', 'Collects small wonders.'], ["Maybe that's enough for today.", "Some things don't need explaining."], 'l'],
      ['Optimist', ['Believes the next idea is the good one.', 'Turns every setback into a story.'], ['Onward!', 'Grateful for all of it.'], 'x'],
      ['Analyst', ['Measures twice, posts once.', 'Always asking what the data forgot.'], ['Worth a second look.', 'Notes saved for later.'], ''],
      ['Rebel', ['Breaks rules politely and often.', 'Distrusts anything too tidy.'], ["Don't ask permission.", 'Make it weird.'], 'l'],
      ['Storyteller', ['Every street has a plot.', 'Never met a tangent worth skipping.'], ['More on that soon.', 'And that is how it began.'], ''],
      ['Minimalist', ['Says little, means all of it.', 'Keeps one tool per job.'], ['Enough.', 'Simple wins.'], 'l'],
      ['Explorer', ['Packed before the invitation arrived.', 'Maps are suggestions.'], ['Next stop unknown.', 'Wander further.'], 'x'],
      ['Mentor', ['Shares what took years to learn.', 'Teaches by showing the mistakes too.'], ['Ask me anything.', 'Pass it on.'], '']
    ],
    pc: ['text', 'photography', 'video', 'audio', 'mixed', 'travel', 'story', 'daily', 'creative', 'discussion', 'achievement', 'memory', 'social'],
    label: { text: 'Text update', photography: 'Photography', video: 'Video', audio: 'Audio recording', mixed: 'Mixed media', travel: 'Travel', story: 'Personal story', daily: 'Daily activity', creative: 'Creative work', discussion: 'Discussion', achievement: 'Achievement', memory: 'Memory', social: 'Social' },
    media: { text: ['none'], photography: ['photo'], video: ['video'], audio: ['audio'], mixed: ['mixed'], travel: ['photo'], story: ['none'], daily: ['photo', 'none'], creative: ['photo', 'video'], discussion: ['none'], achievement: ['photo', 'none'], memory: ['photo'], social: ['none', 'photo'] },
    fr: {
      text: ['Thoughts on {i} again today.', 'Hot take: {i} is underrated.', 'Reminder to myself: {i} before everything else.', 'Three weeks into {i} and the {j} in me is hooked.'],
      photography: ['Light was perfect over {c} this evening.', 'A frame from {c}. {i} in everything.', 'Golden hour, one lens, no edits.'],
      video: ['Short clip: {i} in motion.', 'Recorded this walking through {c}.', 'Raw footage, unedited.'],
      audio: ['Field recording from {c}.', 'A voice note about {i}.', 'Late-night loop, headphones recommended.'],
      mixed: ['Photo and sound from the same moment in {c}.', 'Pairing an image with the ambience of {c}.'],
      travel: ['Landed in {c}. Already lost, happily.', 'Train windows and {i} thoughts.', 'Two days in {c}: slow mornings, long walks.'],
      story: ['When I first became a {j}, nobody warned me about {i}.', 'A stranger in {c} asked me about {i}, and the whole day changed.', 'The short version of how {i} found me.'],
      daily: ['Morning routine: coffee, {i}, repeat.', 'Ordinary Tuesday, extraordinary {i}.', 'Workday as a {j}: mostly {i} in the margins.'],
      creative: ['New piece finished, inspired by {i}.', 'Experimenting with {i} again.', 'Sketch to final: a {i} study.'],
      discussion: ['Question for you: what got you into {i}?', 'Debate: is {i} art or craft?', 'What would you teach a beginner about {i}?'],
      achievement: ['Finally finished my {i} project after months.', 'Milestone unlocked as a {j}.', 'First public showing of my {i} work.'],
      memory: ['Found an old photo from {c}. {i} memories.', 'Throwback to the first time I tried {i}.', 'A year ago in {c}, everything was different.'],
      social: ['Thanks to everyone who showed up for {i} night.', 'Collab with a friend: {i} meetup in {c}.', 'Small gathering, big conversation about {i}.']
    },
    ds: ['Posted from {c}, tagged {i}.', 'Part of an ongoing series on {i}.', 'Written between shifts as a {j}.', 'Context: this one belongs to my {i} notebook.', 'Shared from {c} with no filters.', 'Saved to the archive under {i}.'],
    at: {
      cinematic: [w('Ashen Distant Hollow Cold Slow Silent Burning Final'), w('Horizon Orbit Citadel Tide Signal Archive Ember Threshold')],
      music: [w('Neon Velvet Paper Midnight Glass Copper Violet Static'), w('Loop Sketch Arpeggio Drive Waltz Pulse Garden Mixtape')],
      nature: [w('Morning Hidden Wet Windy Mossy Distant Quiet Open'), w('Canopy Creek Meadow Shoreline Dawn Ridge Marsh Rain')],
      voice: [w('Voice Late Quick Open Handwritten Unsent Honest Small'), w('Note Memo Letter Reflection Reading Confession Update Diary')]
    },
    cm: ['Love this. {i} deserves more attention.', 'Exactly the energy I needed today.', 'Saving this for later.', 'This reminded me why I started with {i}.', 'Beautifully put.', 'Where was this taken?', 'More of this please.', 'I disagree, but respectfully. {i} is complicated.', 'Quietly one of the best things I have seen this week.'],
    vids: [
      ['https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm'],
      ['https://www.w3schools.com/html/mov_bbb.mp4', 'https://www.w3schools.com/html/mov_bbb.ogg']
    ]
  };
})();
