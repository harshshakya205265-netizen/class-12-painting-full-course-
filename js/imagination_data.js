// 3D IMAGINATION NOTES — Learn Once, Remember Forever (CBSE Class 12 Painting 049)
const IMAGINATION_WORLDS = [
  {
    "id": "rajasthani",
    "chapterNum": 1,
    "title": "Rajasthani School",
    "worldName": "Royal Palace of Five Rooms",
    "subtitle": "5 Miniature Rooms • Mewar, Jodhpur, Bikaner, Kishangarh & Jaipur",
    "themeColor": "#ff8a5b",
    "accentGlow": "rgba(255, 138, 91, 0.35)",
    "environmentType": "palace",
    "whatIsIt": "Vibrant 16th–19th century Rajput court miniature paintings rooted in Bhakti poetry, Ragamala music, and royal folklore.",
    "imagineIt": "Walk into a glowing sandstone Royal Palace with 5 themed rooms—each room's walls match its school's signature colour (Mewar's desert yellow, Jodhpur's polo green, Bikaner's twin-story garden, Kishangarh's indigo Bani-Thani portrait, and Jaipur's 49-figure Ramayana courtyard).",
    "rememberThese": [
      "Bold primary colours (yellow, red, blue, green) with symbolic emotion.",
      "Profile faces (ek-chashm) with large fish/lotus-shaped eyes.",
      "Medium: Water colour on paper in Tempera technique.",
      "5 Prescribed Works: Maru-Ragini, Chaugan Players, Krishna on Swing, Radha (Bani-Thani), Bharat Meets Rama."
    ],
    "examAnswer": "The Rajasthani School (16th–19th century CE) flourished in Rajput courts like Mewar, Jodhpur, Bikaner, Kishangarh, and Jaipur. Inspired by the Bhakti movement, Ragamala, and epics, it uses bold primary colours, profile faces with lotus eyes, stylized nature, and water colour tempera on paper.",
    "memoryTrick": "M-J-B-K-J = 'My Jaipur Bikaner King's Jewel' → Mewar (Sahibdin), Jodhpur (Dana), Bikaner (Nuruddin), Kishangarh (Nihal Chand), Jaipur (Guman).",
    "summary30s": "5 Rajput courts, Tempera on paper, bold primaries, profile faces. Mewar=Sahibdin (Maru-Ragini), Jodhpur=Dana (Chaugan, 6 players), Bikaner=Nuruddin (Krishna on Swing, 2 panels), Kishangarh=Nihal Chand (Bani-Thani, Indian Mona Lisa), Jaipur=Guman (Bharat Meets Rama, 49 figures).",
    "quickRecall": [
      {
        "q": "Which Rajasthani painting is called the 'Indian Mona Lisa', and who painted it?",
        "a": "Radha (Bani-Thani) by Nihal Chand (Kishangarh sub-school)."
      },
      {
        "q": "How many figures are painted in Guman's 'Bharat Meets Rama at Chitrakuta'?",
        "a": "49 figures in continuous narration (Jaipur sub-school)."
      }
    ],
    "rooms": [
      {
        "id": "raj-1",
        "label": "Room 1: Mewar",
        "artworkId": 1,
        "title": "Maru-Ragini",
        "artist": "Sahibdin",
        "image": "assets/images/01_maru_ragini.png",
        "whatIsIt": "A Mewar Ragamala miniature showing Prince Dhola and Princess Maru eloping on a camel across the yellow Thar desert.",
        "imagineIt": "Step into a blazing yellow desert room with a dark-blue night ceiling—a decorated camel strides diagonally across the sand with 3 escorts and a running white dog.",
        "rememberThese": [
          "Artist: Sahibdin | Sub-school: Mewar | Collection: National Museum, New Delhi.",
          "Flat bright yellow desert background + dark blue curved sky strip.",
          "Devanagari inscription on a yellow band at the top."
        ],
        "examAnswer": "Painted by Sahibdin in the Mewar sub-school (Tempera on paper), 'Maru-Ragini' depicts Dhola and Maru riding a decorated camel across a flat yellow desert, accompanied by three escorts and a white hunting dog under a dark-blue sky band.",
        "memoryTrick": "Sahibdin = 'Sand + Dog + Devanagari' (Yellow desert, white dog, top script)."
      },
      {
        "id": "raj-2",
        "label": "Room 2: Jodhpur",
        "artworkId": 2,
        "title": "Chaugan Players",
        "artist": "Dana",
        "image": "assets/images/02_chaugan_players.png",
        "whatIsIt": "A dynamic Jodhpur miniature showing six royal Rajput ladies playing polo on galloping horses.",
        "imagineIt": "Enter a pistachio-green royal polo arena—6 princesses on galloping horses criss-cross their long wooden sticks toward one tiny white ball dead-center.",
        "rememberThese": [
          "Artist: Dana | Sub-school: Jodhpur (Marwar) | Medium: Tempera on paper.",
          "Exactly 6 female riders (2 princesses above, 4 companions below).",
          "Flat green background—NO referee and NO lotus pond (unlike Golconda)."
        ],
        "examAnswer": "Dana's 'Chaugan Players' (Jodhpur sub-school, Tempera) depicts six royal Rajput women on galloping horses converging on a central white polo ball against a flat green ground, creating rhythmic energy through intersecting polo sticks.",
        "memoryTrick": "Dana = 'Do (2) Princesses + 4 Maids = 6 Polo Players on flat green'."
      },
      {
        "id": "raj-3",
        "label": "Room 3: Bikaner",
        "artworkId": 3,
        "title": "Krishna on Swing",
        "artist": "Nuruddin",
        "image": "assets/images/03_krishna_on_swing.png",
        "whatIsIt": "A two-panel Bikaner miniature from Rasikapriya showing Krishna on a swing above and reconciling with Radha in a garden below.",
        "imagineIt": "Look at a double-decker palace room: upstairs Krishna swings looking at Radha on a balcony; downstairs a Sakhi stands between them amidst mound-like green trees to end their quarrel.",
        "rememberThese": [
          "Artist: Nuruddin (1683 CE) | Sub-school: Bikaner | Source: Keshavadasa's Rasikapriya.",
          "Two horizontal panels = continuous narration in one frame.",
          "Refined Mughal-influenced Bikaner brushwork and pillars."
        ],
        "examAnswer": "Painted by Nuruddin (1683 CE, Bikaner), 'Krishna on Swing' divides the composition into two panels: the upper shows Krishna on a hexagonal swing gazing at Radha, while the lower shows a Sakhi mediating between them in a garden.",
        "memoryTrick": "Nuruddin = '2-Floor Story' (Upstairs Swing, Downstairs Sakhi)."
      },
      {
        "id": "raj-4",
        "label": "Room 4: Kishangarh",
        "artworkId": 4,
        "title": "Radha (Bani-Thani)",
        "artist": "Nihal Chand",
        "image": "assets/images/04_radha_bani_thani.jpg",
        "whatIsIt": "The iconic Kishangarh profile portrait of Radha modelled on poetess Bani-Thani, celebrated as the 'Indian Mona Lisa'.",
        "imagineIt": "Inside an indigo-blue jewel vault glows a single radiant profile—elongated lotus eyes, a sharp pointed nose, a curling lock of hair, a sheer gold veil, and two pink lotus buds.",
        "rememberThese": [
          "Artist: Nihal Chand | Patron: Raja Sawant Singh (Nagaridas) | Sub-school: Kishangarh.",
          "Elongated face, arched eyebrows, lotus-petal eyes, faint enigmatic smile.",
          "Holds two pink lotus buds in right hand and transparent odhani in left."
        ],
        "examAnswer": "Nihal Chand's 'Radha (Bani-Thani)' (c. 1760 CE, Kishangarh) is an idealized profile portrait featuring an elongated face, pointed nose, arched eyebrows, lotus-petal eyes, a sheer gold-bordered odhani, and two pink lotus buds against a dark blue backdrop.",
        "memoryTrick": "Nihal Chand = 'Nazar (Lotus Eyes) + Nose (Sharp) + 2 Lotus Buds'."
      },
      {
        "id": "raj-5",
        "label": "Room 5: Jaipur",
        "artworkId": 5,
        "title": "Bharat Meets Rama at Chitrakuta",
        "artist": "Guman",
        "image": "assets/images/05_bharat_meets_rama.jpeg",
        "whatIsIt": "A Jaipur Ramayana continuous narrative showing Bharat's emotional reunion with Rama at Chitrakuta using 49 figures.",
        "imagineIt": "Step onto an ochre forest clearing beside a dark thatched hut—49 tiny figures replay the whole reunion at once: white-clad widowed queens embracing Rama, Bharat prostrating, and sages counselling.",
        "rememberThese": [
          "Artist: Guman | Sub-school: Jaipur | Source: Ramayana (Ayodhya Kanda).",
          "49 small figures in continuous narration with tiny Devanagari labels.",
          "White-clad widowed queens + dark hut + lotus stream along the bottom."
        ],
        "examAnswer": "Guman's 'Bharat Meets Rama at Chitrakuta' (Jaipur, Tempera) uses continuous narration with 49 figures across an ochre clearing outside Rama's thatched hut, showing Bharat prostrating, widowed queens in white, sages, and a lotus stream below.",
        "memoryTrick": "Guman = '49 Figures + White Queens + Dark Hut' at Chitrakuta."
      }
    ],
    "quiz": [
      {
        "q": "Which artist painted 'Maru-Ragini' in the Mewar sub-school?",
        "options": [
          "Dana",
          "Sahibdin",
          "Guman",
          "Nihal Chand"
        ],
        "answer": 1,
        "exp": "Sahibdin painted 'Maru-Ragini' in Mewar."
      },
      {
        "q": "Which Rajasthani painting uses a two-panel composition from 'Rasikapriya'?",
        "options": [
          "Krishna on Swing",
          "Chaugan Players",
          "Radha (Bani-Thani)",
          "Maru-Ragini"
        ],
        "answer": 0,
        "exp": "Nuruddin's 'Krishna on Swing' (Bikaner, 1683) has upper and lower panels."
      },
      {
        "q": "Under whose patronage was 'Radha (Bani-Thani)' painted?",
        "options": [
          "Emperor Akbar",
          "Raja Sawant Singh",
          "Emperor Jahangir",
          "Raja Sansar Chand"
        ],
        "answer": 1,
        "exp": "Raja Sawant Singh (poet Nagaridas) of Kishangarh patronized Nihal Chand."
      }
    ]
  },
  {
    "id": "pahari",
    "chapterNum": 2,
    "title": "Pahari School",
    "worldName": "Himalayan Miniature-Art World",
    "subtitle": "2 Hill Worlds • Fiery Basohli Ridge & Misty Kangra Valley",
    "themeColor": "#63e6be",
    "accentGlow": "rgba(99, 230, 190, 0.32)",
    "environmentType": "himalaya",
    "whatIsIt": "Lyrical 17th–19th century miniature paintings from the Himalayan foothills celebrating Krishna-bhakti and poetic nature.",
    "imagineIt": "Float above two Himalayan peaks: on the left is the fiery burnt-orange Basohli ridge (bold, intense eyes, thick red border); on the right is the soft, misty Kangra valley (gentle lines, bullock carts moving to Vrindavana).",
    "rememberThese": [
      "Two prescribed sub-schools: Basohli (bold/fiery) and Kangra (soft/naturalistic).",
      "Deeply inspired by Gita Govinda and Bhagavata Purana.",
      "Medium: Water colour on paper (Tempera technique).",
      "2 Prescribed Works: Krishna with Gopis (Manku) & Going to Vrindavana (Nainsukh)."
    ],
    "examAnswer": "The Pahari School (17th–19th century CE) developed in Himalayan hill states like Basohli and Kangra. Blending Mughal delicacy with Vaishnava devotion, Basohli is bold and fiery while Kangra is soft, lyrical, and naturalistic.",
    "memoryTrick": "B-M-G vs K-N-B = 'Basohli-Manku-Gita Govinda' (Fiery Orange) vs 'Kangra-Nainsukh-Bhagavata Purana' (Soft Valley).",
    "summary30s": "Pahari = Himalayan hills, 2 works. Basohli (Manku, 1730): Krishna with Gopis, Gita Govinda, fiery orange ground, red border. Kangra (Nainsukh, c. 1785): Going to Vrindavana, Bhagavata Purana, bullock carts, soft naturalistic colours.",
    "quickRecall": [
      {
        "q": "What is the biggest visual difference between Basohli and Kangra styles?",
        "a": "Basohli uses bold flat burnt-orange backgrounds and intense stylized eyes; Kangra uses soft pastel/earthy colours and naturalistic landscapes."
      },
      {
        "q": "Which literary texts inspired the two prescribed Pahari paintings?",
        "a": "Gita Govinda (Krishna with Gopis) and Bhagavata Purana (Going to Vrindavana)."
      }
    ],
    "rooms": [
      {
        "id": "pah-1",
        "label": "Peak 1: Basohli",
        "artworkId": 6,
        "title": "Krishna with Gopis",
        "artist": "Manku (Manaku)",
        "image": "assets/images/06_krishna_with_gopis.jpeg",
        "whatIsIt": "A 1730 CE Basohli Gita Govinda miniature showing blue Krishna surrounded by five adoring Gopis.",
        "imagineIt": "Stand on a glowing burnt-orange mountain terrace framed by a thick red border—blue Krishna in yellow pitambara stands between stylized geometric trees above the dark wavy Yamuna.",
        "rememberThese": [
          "Artist: Manku (1730 CE) | Sub-school: Basohli | Source: Gita Govinda.",
          "Fiery flat burnt-orange background + wide red border.",
          "Large passionate eyes + stylized trees + dark Yamuna river with white ripples."
        ],
        "examAnswer": "Painted by Manku in 1730 CE (Basohli, Tempera), 'Krishna with Gopis' illustrates Jayadeva's Gita Govinda with blue-skinned Krishna in a yellow pitambara amidst five Gopis against a fiery orange backdrop, thick red border, and stylized trees.",
        "memoryTrick": "Manku Basohli = 'B-O-R' (Bold eyes, Orange sky, Red border)."
      },
      {
        "id": "pah-2",
        "label": "Peak 2: Kangra",
        "artworkId": 7,
        "title": "Nand, Yashoda & Krishna Going to Vrindavana",
        "artist": "Nainsukh",
        "image": "assets/images/07_nand_yashoda_vrindavana.jpg",
        "whatIsIt": "A naturalistic Kangra painting from the Bhagavata Purana showing the cowherd community migrating from Gokul to Vrindavana.",
        "imagineIt": "Watch a peaceful village procession roll through soft misty hills—wooden bullock carts carry Nanda, Yashoda, and young Krishna while villagers herd cattle and carry bundles.",
        "rememberThese": [
          "Artist: Nainsukh (CBSE syllabus) | Sub-school: Kangra | Source: Bhagavata Purana.",
          "Soft earthy/pastel palette with delicate rhythmic Kangra lines.",
          "Shows unity, rural simplicity, bullock carts, and cattle."
        ],
        "examAnswer": "Attributed to Nainsukh (Kangra, Tempera), this Bhagavata Purana painting depicts Nanda, Yashoda, Krishna, Balarama, and cowherds migrating from Gokul to Vrindavana in bullock carts amidst soft, naturalistic hills and trees.",
        "memoryTrick": "Nainsukh Kangra = 'Naram (Soft) Lines + Bullock Carts to Vrindavana'."
      }
    ],
    "quiz": [
      {
        "q": "Which Pahari painting has a fiery burnt-orange background and wide red border?",
        "options": [
          "Going to Vrindavana",
          "Krishna with Gopis",
          "Maru-Ragini",
          "Radhika"
        ],
        "answer": 1,
        "exp": "Manku's Basohli masterpiece 'Krishna with Gopis' (1730) has the iconic orange ground and red border."
      },
      {
        "q": "Which text is the source for 'Nand, Yashoda and Krishna with Kinsmen Going to Vrindavana'?",
        "options": [
          "Ramayana",
          "Bhagavata Purana",
          "Meghaduta",
          "Gita Govinda"
        ],
        "answer": 1,
        "exp": "It illustrates the migration episode from the Bhagavata Purana."
      }
    ]
  },
  {
    "id": "mughal",
    "chapterNum": 3,
    "title": "Mughal School",
    "worldName": "Imperial Mughal Art Museum",
    "subtitle": "4 Chronological Royal Halls • Akbar, Jahangir, Shah Jahan & Awadh",
    "themeColor": "#f7c873",
    "accentGlow": "rgba(247, 200, 115, 0.34)",
    "environmentType": "museum",
    "whatIsIt": "Refined 16th–18th century imperial court miniatures fusing Persian precision with Indian naturalism.",
    "imagineIt": "Walk down a gilded Mughal timeline corridor with 4 royal halls: Akbar's mountain-lifting epic hall, Jahangir's wildlife falcon dome, Shah Jahan's quiet brown saint alcove, and Awadh's firework-lit night wedding hall.",
    "rememberThese": [
      "Born from Persian Safavid masters (Humayun) + Indian naturalism.",
      "Akbar = manuscripts; Jahangir = Golden Age (birds/nature); Shah Jahan = grandeur & saints; Provincial = Awadh.",
      "Ornate golden floral borders (hashiya) and realistic portraiture.",
      "4 Prescribed Works: Miskin, Ustad Mansoor, Ustad Faquirullah Khan, Haji Madni."
    ],
    "examAnswer": "The Mughal School (16th–18th century CE) blended Persian miniature precision with Indian naturalism. It evolved from Akbar's illustrated epics to Jahangir's scientific wildlife art, Shah Jahan's refined portraits, and Provincial Awadh splendour.",
    "memoryTrick": "A-J-S-P = 'Akbar's Mountain, Jahangir's Bird, Shah Jahan's Saints, Provincial Fireworks' → Miskin, Mansoor, Faquirullah, Madni.",
    "summary30s": "4 Mughal eras: Akbar=Miskin (Govardhan, Harivamsha), Jahangir=Ustad Mansoor 'Nadir-ul-Asr' (Falcon on Bird-Rest), Shah Jahan=Ustad Faquirullah Khan (Kabir & Raidas, muted browns), Provincial Awadh=Haji Madni (Dara Shukoh's Marriage, night fireworks).",
    "quickRecall": [
      {
        "q": "Which title did Emperor Jahangir give to Ustad Mansoor?",
        "a": "'Nadir-ul-Asr' (Wonder of the Age) for his lifelike wildlife paintings like 'Falcon on a Bird-Rest'."
      },
      {
        "q": "How is Emperor Shah Jahan identified in 'Marriage Procession of Dara Shukoh'?",
        "a": "He rides directly behind Dara Shukoh with a glowing green-and-gold halo behind his head."
      }
    ],
    "rooms": [
      {
        "id": "mug-1",
        "label": "Hall 1: Akbar",
        "artworkId": 8,
        "title": "Krishna Lifting Mount Govardhan",
        "artist": "Miskin",
        "image": "assets/images/08_krishna_lifting_mount_govardhan.jpeg",
        "whatIsIt": "An Akbar-era Harivamsha miniature showing blue Krishna effortlessly balancing colourful Mount Govardhan on one finger.",
        "imagineIt": "Look up at a towering swirl of pastel-pink and blue Persian rocks packed with deer and monkeys, balanced on Krishna's little finger above sheltering Braj villagers.",
        "rememberThese": [
          "Artist: Miskin | Period: Akbar (c. 1585–1590 CE) | Manuscript: Harivamsha.",
          "Reflects Akbar's secular harmony (Sulh-i-Kul).",
          "Swirling Persian rocks + Indian devotional crowd & cattle."
        ],
        "examAnswer": "Painted by Miskin under Akbar (c. 1585–90 CE) for the Persian Harivamsha, it shows central blue Krishna in a yellow pitambara lifting Persian-styled swirling rocks of Mount Govardhan to shelter Braj villagers from Indra's storm.",
        "memoryTrick": "Miskin = 'Mountain on Mini-finger' (Akbar's Harivamsha)."
      },
      {
        "id": "mug-2",
        "label": "Hall 2: Jahangir",
        "artworkId": 9,
        "title": "Falcon on a Bird-Rest",
        "artist": "Ustad Mansoor",
        "image": "assets/images/09_falcon_on_a_bird_rest.jpeg",
        "whatIsIt": "A scientific wildlife portrait of Emperor Jahangir's prized pet falcon perched on a crimson cushioned stand.",
        "imagineIt": "Zoom into a quiet museum glass case—every tiny brown-and-white feather, sharp dark eye, and golden tassel string on the red perch is painted with camera-like precision.",
        "rememberThese": [
          "Artist: Ustad Mansoor (Title: 'Nadir-ul-Asr') | Period: Jahangir (c. 1618–20 CE).",
          "Pinnacle of Mughal natural history painting.",
          "Red cushioned bird-rest + golden cord + ornate gold-flecked border."
        ],
        "examAnswer": "Ustad Mansoor ('Nadir-ul-Asr') painted 'Falcon on a Bird-Rest' under Jahangir (c. 1618–20 CE). It displays microscopic feather detailing, alert eyes, and a padded crimson perch with a golden leash inside a gilded border.",
        "memoryTrick": "Mansoor = 'Microscopic Feathers + Nadir-ul-Asr' (Jahangir)."
      },
      {
        "id": "mug-3",
        "label": "Hall 3: Shah Jahan",
        "artworkId": 10,
        "title": "Kabir and Raidas",
        "artist": "Ustad Faquirullah Khan",
        "image": "assets/images/10_kabir_and_raidas.jpeg",
        "whatIsIt": "A serene, earthy Shah Jahan-era miniature showing Saint Kabir weaving on a loom beside Saint Raidas.",
        "imagineIt": "Step into a quiet sepia-brown courtyard outside a mud hut—no gold crowns or luxury, just Kabir weaving cloth on a floor loom and Raidas holding a rosary in peaceful brotherhood.",
        "rememberThese": [
          "Artist: Ustad Faquirullah Khan | Period: Shah Jahan (c. 1640 CE).",
          "Associated with Prince Dara Shukoh's respect for Bhakti & Sufi saints.",
          "Muted monochromatic browns & ochres symbolize humility."
        ],
        "examAnswer": "Painted by Ustad Faquirullah Khan (c. 1640 CE, Shah Jahan period), 'Kabir and Raidas' uses a restrained brown-ochre palette to depict Kabir weaving outside his hut and Raidas with a rosary, celebrating spiritual humility.",
        "memoryTrick": "Faquirullah = 'Faqir (Simple Saints) in Brown-Ochre' (Kabir Loom + Raidas Mala)."
      },
      {
        "id": "mug-4",
        "label": "Hall 4: Awadh",
        "artworkId": 11,
        "title": "Marriage Procession of Dara Shukoh",
        "artist": "Haji Madni",
        "image": "assets/images/11_marriage_procession_of_dara_shukoh.jpeg",
        "whatIsIt": "A dazzling nocturnal Provincial Mughal miniature capturing Prince Dara Shukoh's royal wedding baraat.",
        "imagineIt": "Stand under a black night sky exploding with golden fireworks—groom Dara Shukoh wears a pearl sehra on horseback, haloed Shah Jahan rides behind him, and elephants beat royal drums.",
        "rememberThese": [
          "Artist: Haji Madni | School: Provincial Mughal (Awadh/Oudh, c. 1740–50 CE).",
          "Night fireworks, candle-lanterns, elephants with kettledrums (naqqara).",
          "Shah Jahan has a green-gold halo; Dara Shukoh wears a pearl sehra."
        ],
        "examAnswer": "Haji Madni's 'Marriage Procession of Dara Shukoh' (c. 1740–50 CE, Provincial Mughal/Awadh) depicts a grand night baraat lit by golden fireworks and lanterns, featuring groom Dara Shukoh, haloed Shah Jahan, nobles, and drummers on elephants.",
        "memoryTrick": "Haji Madni = 'Midnight Fireworks + Haloed Shah Jahan' (Awadh)."
      }
    ],
    "quiz": [
      {
        "q": "Who painted 'Kabir and Raidas' in muted earthy brown tones?",
        "options": [
          "Miskin",
          "Ustad Mansoor",
          "Ustad Faquirullah Khan",
          "Haji Madni"
        ],
        "answer": 2,
        "exp": "Ustad Faquirullah Khan painted 'Kabir and Raidas' around 1640 CE."
      },
      {
        "q": "Which Mughal painting belongs to the Provincial Mughal (Awadh) style?",
        "options": [
          "Falcon on a Bird-Rest",
          "Marriage Procession of Dara Shukoh",
          "Krishna Lifting Mount Govardhan",
          "Kabir and Raidas"
        ],
        "answer": 1,
        "exp": "Haji Madni painted 'Marriage Procession of Dara Shukoh' in Awadh (c. 1740–50 CE)."
      }
    ]
  },
  {
    "id": "deccan",
    "chapterNum": 4,
    "title": "Deccan School",
    "worldName": "Colourful Deccan Kingdom",
    "subtitle": "2 Royal Courts • Hyderabad Sufi Terrace & Golconda Polo Field",
    "themeColor": "#a78bfa",
    "accentGlow": "rgba(167, 139, 250, 0.35)",
    "environmentType": "deccan",
    "whatIsIt": "Jewel-like 16th–19th century southern sultanate miniatures (Hyderabad, Golconda, Bijapur, Ahmednagar) blending Persian, Turkish, and South Indian aesthetics.",
    "imagineIt": "Enter a luminous Deccan kingdom split into two courts: a calm pastel-blue Sufi garden in Hyderabad with blooming red flowers, and a rolling emerald Golconda polo hillside above a silvery lotus pond.",
    "rememberThese": [
      "Both prescribed Deccan paintings have Artist: Unknown.",
      "Rich floral textiles, jewel-like greens/blues, and high rocky fort horizons.",
      "Medium: Water colour on paper (Tempera) | Collection: National Museum, New Delhi.",
      "2 Prescribed Works: Nizamuddin Auliya & Amir Khusro (Hyderabad) & Chand Bibi Playing Polo (Golconda)."
    ],
    "examAnswer": "The Deccan School (16th–19th century CE) flourished in Bijapur, Ahmednagar, Golconda, and Hyderabad. Blending Persian, Turkish, and South Indian styles, it is famed for jewel-like colours, floral textiles, Sufi serenity, and poetic rocky landscapes.",
    "memoryTrick": "H-S vs G-P = 'Hyderabad = Sufi Music' & 'Golconda = Ground of Polo + Pond + Referee' (Both Artists Unknown!).",
    "summary30s": "Deccan = Both artists Unknown, Tempera, National Museum. Hyderabad: Hazrat Nizamuddin Auliya (green robe, golden sun halo) & Amir Khusro (yellow floral robe, playing lute). Golconda: Chand Bibi Playing Polo (4 riders, purple referee, lotus pond, fort hills).",
    "quickRecall": [
      {
        "q": "Who are the artists of the two prescribed Deccan paintings?",
        "a": "Both are 'Unknown' (one from Hyderabad, one from Golconda)."
      },
      {
        "q": "Name 3 clues that separate Golconda's 'Chand Bibi Playing Polo' from Jodhpur's 'Chaugan Players'.",
        "a": "4 riders (not 6), a standing purple-clad referee, a lotus pond with herons at bottom, and a rocky fort horizon."
      }
    ],
    "rooms": [
      {
        "id": "dec-1",
        "label": "Court 1: Hyderabad",
        "artworkId": 12,
        "title": "Hazrat Nizamuddin Auliya & Amir Khusro",
        "artist": "Unknown",
        "image": "assets/images/12_hazrat_nizamuddin_auliya_and_amir_khusro.jpeg",
        "whatIsIt": "A peaceful Hyderabad Sufi miniature depicting saint Nizamuddin Auliya listening to his disciple Amir Khusro play music.",
        "imagineIt": "Sit on a yellow woven terrace mat lined with red flowers—on the right glows the green-robed saint with a golden sun-halo; on the left kneels Amir Khusro in floral yellow playing his lute.",
        "rememberThese": [
          "Artist: Unknown | Sub-school: Hyderabad (c. 1750–70 CE).",
          "Golden rayed sun-halo behind Nizamuddin Auliya's head.",
          "Red book, brass lamp/incense stand, and offering tray between them."
        ],
        "examAnswer": "This Hyderabad Deccan miniature (Unknown, c. 1750–70 CE) depicts Sufi saint Hazrat Nizamuddin Auliya in green with a radiant golden halo listening serenely as disciple Amir Khusro plays a stringed instrument on a flower-lined terrace.",
        "memoryTrick": "Hyderabad = 'Halo + Green Robe + Khusro's Lute + Red Flowers'."
      },
      {
        "id": "dec-2",
        "label": "Court 2: Golconda",
        "artworkId": 13,
        "title": "Chand Bibi Playing Polo (Chaugan)",
        "artist": "Unknown",
        "image": "assets/images/13_chand_bibi_playing_polo.jpeg",
        "whatIsIt": "A vibrant Golconda miniature showing warrior-queen Chand Bibi and three companions playing polo on an emerald hillside.",
        "imagineIt": "Watch 4 royal women on white, yellow, black, and brown horses chase a polo ball over a green hill while a purple-clad referee waves below, framed by a lotus pond and rocky forts.",
        "rememberThese": [
          "Artist: Unknown | Sub-school: Golconda (c. 1750 CE).",
          "4 riders on 4 different horse colours + 1 standing referee in purple.",
          "Silvery lotus pond with white cranes at bottom + fort horizon at top."
        ],
        "examAnswer": "This Golconda Deccan miniature (Unknown, c. 1750 CE) portrays Queen Chand Bibi and three companions playing polo on white, yellow, black, and brown horses, with a referee below, a lotus-and-heron pond in front, and rocky forts on the horizon.",
        "memoryTrick": "Golconda = '4 Horses + 1 Referee + Lotus Pond + Fort Hills'."
      }
    ],
    "quiz": [
      {
        "q": "Which Deccan sub-school produced 'Hazrat Nizamuddin Auliya and Amir Khusro'?",
        "options": [
          "Golconda",
          "Bijapur",
          "Hyderabad",
          "Ahmednagar"
        ],
        "answer": 2,
        "exp": "It belongs to the Hyderabad sub-school of Deccan painting."
      },
      {
        "q": "How many female polo riders appear in Golconda's 'Chand Bibi Playing Polo'?",
        "options": [
          "Four",
          "Six",
          "Two",
          "Eight"
        ],
        "answer": 0,
        "exp": "Four riders on white, yellow, black, and brown horses plus one standing referee."
      }
    ]
  },
  {
    "id": "bengal",
    "chapterNum": 5,
    "title": "Bengal School",
    "worldName": "Indian Art Revival Journey",
    "subtitle": "4 Misty Wash-Technique Galleries • Nationalist Cultural Awakening",
    "themeColor": "#fb923c",
    "accentGlow": "rgba(251, 146, 60, 0.34)",
    "environmentType": "bengal",
    "whatIsIt": "Early 20th-century Swadeshi art revival led by Abanindranath Tagore using misty Japanese-inspired water colour wash and Indian themes.",
    "imagineIt": "Walk through a soft, dreamlike gallery filled with glowing golden mist—rejecting harsh colonial oil realism, each wall shimmers with delicate water colour washes: a dying sunset camel, grieving sepia Shiva, lamp-lit Radhika, and cloud-sending Yaksha.",
    "rememberThese": [
      "Led by Abanindranath Tagore & E.B. Havell during the Swadeshi movement.",
      "Signature Medium: Water colour on paper in Wash and Tempera technique.",
      "Inspired by Ajanta murals, Rajput/Mughal miniatures, and Japanese wash.",
      "4 Prescribed Works: Journey's End, Shiv and Sati, Radhika, Meghdoot."
    ],
    "examAnswer": "The Bengal School (early 20th century) was a nationalist art revival led by Abanindranath Tagore. Rejecting British academic realism, it combined Ajanta linear grace with the misty water colour wash technique to portray Indian epics, poetry, and emotion.",
    "memoryTrick": "J-S-R-M = 'Journey of Shiva, Radhika & Meghdoot' → Abanindranath, Nandalal, Chughtai, Vijaivargiya.",
    "summary30s": "Bengal School = Water colour Wash & Tempera, Swadeshi revival. Journey's End (Abanindranath, 1913, collapsing camel), Shiv & Sati (Nandalal Bose, 1908, monochrome sepia), Radhika (M.A.R. Chughtai, glowing lamp & lotuses), Meghdoot (Ram Gopal Vijaivargiya, Kalidasa's Yaksha & clouds).",
    "quickRecall": [
      {
        "q": "Which painting technique is the hallmark of the Bengal School?",
        "a": "Water colour Wash and Tempera technique on paper."
      },
      {
        "q": "Which Sanskrit poem inspired Ram Gopal Vijaivargiya's 'Meghdoot'?",
        "a": "Kalidasa's 'Meghaduta' (The Cloud Messenger)."
      }
    ],
    "rooms": [
      {
        "id": "ben-1",
        "label": "Gallery 1: Tagore",
        "artworkId": 14,
        "title": "Journey's End",
        "artist": "Abanindranath Tagore",
        "image": "assets/images/14_journeys_end.jpeg",
        "whatIsIt": "A 1913 wash painting of an overburdened camel collapsing at sunset, symbolizing lifelong toil and mortality.",
        "imagineIt": "Stand before a smouldering crimson-red twilight desert—a heavily loaded camel folds its front legs in silent agony, merging into dark shadows as its journey ends.",
        "rememberThese": [
          "Artist: Abanindranath Tagore (1913 CE) | Collection: NGMA, New Delhi.",
          "Allegory of human exhaustion, exploitation, and life's final rest.",
          "Glowing crimson-orange wash sky fading into dark sepia earth."
        ],
        "examAnswer": "Abanindranath Tagore's 'Journey's End' (1913, Wash & Tempera, NGMA) depicts an overburdened camel collapsing against a crimson twilight sky, serving as a poignant allegory of relentless human toil and the end of life's journey.",
        "memoryTrick": "Tagore 1913 = 'Crimson Sunset + Collapsing Camel'."
      },
      {
        "id": "ben-2",
        "label": "Gallery 2: Bose",
        "artworkId": 15,
        "title": "Shiv and Sati",
        "artist": "Nandalal Bose",
        "image": "assets/images/15_shiv_and_sati.jpg",
        "whatIsIt": "A solemn 1908 monochromatic sepia wash painting of a grieving Lord Shiva cradling lifeless Sati.",
        "imagineIt": "Enter a hushed brown-and-ochre mist—Lord Shiva bows his haloed head in silent, restrained grief while cradling the limp form of Sati.",
        "rememberThese": [
          "Artist: Nandalal Bose (1908 CE) | Collection: NGMA, New Delhi.",
          "Monochromatic sepia, burnt umber, and ochre tones evoke tragedy.",
          "Graceful Ajanta-inspired linear curves and soft halo."
        ],
        "examAnswer": "Nandalal Bose's 'Shiv and Sati' (1908, Wash & Tempera, NGMA) uses a monochromatic sepia-brown palette and Ajanta-inspired rhythmic lines to portray Lord Shiva's quiet, profound grief over Sati.",
        "memoryTrick": "Nandalal 1908 = 'Sepia Sorrow + Ajanta Lines'."
      },
      {
        "id": "ben-3",
        "label": "Gallery 3: Chughtai",
        "artworkId": 16,
        "title": "Radhika",
        "artist": "M.A.R. Chughtai",
        "image": "assets/images/16_radhika.jpeg",
        "whatIsIt": "A poetic Indo-Persian wash painting of shy Radhika holding pink lotuses beside a glowing standing oil lamp.",
        "imagineIt": "Step into warm amber candlelight—Radhika bows shyly in a red blouse, yellow sari, and blue lehenga with lotuses in both hands as delicate smoke curls up from a tall brass diya.",
        "rememberThese": [
          "Artist: M.A.R. Chughtai | Collection: NGMA, New Delhi.",
          "Blends Bengal wash with calligraphic Indo-Persian miniature grace.",
          "Ornate brass oil lamp with curling smoke + pink lotuses + tiny bee."
        ],
        "examAnswer": "M.A.R. Chughtai's 'Radhika' (Wash & Tempera, NGMA) blends Bengal wash with Persian elegance, showing a shy Radhika in red, yellow, and blue holding pink lotuses beside an ornate oil lamp emitting warm golden light and curling smoke.",
        "memoryTrick": "Chughtai = 'Candlelight Lamp + Curling Smoke + 2 Pink Lotuses'."
      },
      {
        "id": "ben-4",
        "label": "Gallery 4: Vijaivargiya",
        "artworkId": 17,
        "title": "Meghdoot",
        "artist": "Ram Gopal Vijaivargiya",
        "image": "assets/images/17_meghdoot.jpeg",
        "whatIsIt": "A romantic wash painting inspired by Kalidasa's 'Meghaduta', showing the exiled Yaksha sending love via a monsoon cloud.",
        "imagineIt": "Climb craggy ochre mountain rocks under a deep cobalt sky—the graceful Yaksha's saffron scarf billows in the monsoon wind as he gestures tenderly to rising white clouds.",
        "rememberThese": [
          "Artist: Ram Gopal Vijaivargiya | Source: Kalidasa's 'Meghaduta'.",
          "Graceful Ajanta-like anatomy and expressive hand mudras.",
          "Deep cobalt blue sky + billowing white clouds + flowing orange scarf."
        ],
        "examAnswer": "Ram Gopal Vijaivargiya's 'Meghdoot' (Wash & Tempera) illustrates Kalidasa's Sanskrit classic, showing the graceful exiled Yaksha on rocky peaks with a billowing orange scarf addressing monsoon clouds against a deep blue sky.",
        "memoryTrick": "Vijaivargiya = 'Kalidasa's Cloud Messenger in Cobalt Blue'."
      }
    ],
    "quiz": [
      {
        "q": "Which Bengal School artist painted 'Radhika' beside a glowing standing oil lamp?",
        "options": [
          "Nandalal Bose",
          "M.A.R. Chughtai",
          "Abanindranath Tagore",
          "Ram Gopal Vijaivargiya"
        ],
        "answer": 1,
        "exp": "M.A.R. Chughtai painted 'Radhika'."
      },
      {
        "q": "In which year did Abanindranath Tagore paint 'Journey's End'?",
        "options": [
          "1908",
          "1913",
          "1940",
          "1958"
        ],
        "answer": 1,
        "exp": "'Journey's End' was painted in 1913 CE."
      }
    ]
  },
  {
    "id": "modern",
    "chapterNum": 6,
    "title": "Modern Indian Paintings",
    "worldName": "Interactive Modern Art Gallery",
    "subtitle": "4 Pioneering Modernist Zones • Academic Oil, Folk Revival, Rural & Cubist",
    "themeColor": "#f472b6",
    "accentGlow": "rgba(244, 114, 182, 0.34)",
    "environmentType": "modern",
    "whatIsIt": "Late 19th–20th century Indian paintings where pioneers forged modern Indian identity through oil realism, folk revival, and expressionism.",
    "imagineIt": "Walk through a sleek 4-zone modern gallery: Zone 1 crashes with realistic oil ocean waves (Ravi Varma), Zone 2 glows with bold Kalighat folk lines (Jamini Roy), Zone 3 frames veiled village women between green trees (Sher-Gil), and Zone 4 honours faceless universal motherhood (Husain).",
    "rememberThese": [
      "4 totally distinct styles: Academic Oil, Folk Tempera, Post-Impressionist Oil, Cubist/Expressionist Oil & Acrylic.",
      "Raja Ravi Varma popularized European oil painting for Indian epics.",
      "Jamini Roy revived Bengal's Kalighat Patua folk art.",
      "Amrita Sher-Gil (1940) & M.F. Husain (1979–80) elevated human dignity and compassion."
    ],
    "examAnswer": "Modern Indian painting evolved through four landmark voices: Raja Ravi Varma's European academic oil realism, Jamini Roy's indigenous Kalighat folk revival, Amrita Sher-Gil's dignified rural Post-Impressionism, and M.F. Husain's bold humanist modernism.",
    "memoryTrick": "R-J-A-M = 'Rama's Ocean, Jamini's Folk, Amrita's Haldi, M.F.'s Mother Teresa'.",
    "summary30s": "4 Modern Masters: Raja Ravi Varma (Rama Vanquishing Ocean, Oil, Sri Chitra Gallery), Jamini Roy (Mother & Child, Tempera, Kalighat folk), Amrita Sher-Gil (Haldi Grinders, 1940 Oil, veiled rural women), M.F. Husain (Mother Teresa, Oil & Acrylic, faceless white-blue sari).",
    "quickRecall": [
      {
        "q": "Which folk art style inspired Jamini Roy's 'Mother and Child'?",
        "a": "Bengal's Kalighat Patua (Patachitra) folk art."
      },
      {
        "q": "Why is Mother Teresa's face left blank/dark in M.F. Husain's painting?",
        "a": "To represent universal motherhood and selfless compassion beyond a single portrait."
      }
    ],
    "rooms": [
      {
        "id": "mod-1",
        "label": "Zone 1: Ravi Varma",
        "artworkId": 18,
        "title": "Rama Vanquishing the Pride of the Ocean",
        "artist": "Raja Ravi Varma",
        "image": "assets/images/18_rama_vanquishing_pride_of_ocean.jpeg",
        "whatIsIt": "A dramatic European-style oil painting of angry Lord Rama drawing his bow as Ocean God Varuna pleads for mercy.",
        "imagineIt": "Hear realistic oil-painted waves crash against dark rocks—muscular Rama stands firm on the left with bow drawn while crowned Varuna and his consorts rise pleadingly from the turquoise foam.",
        "rememberThese": [
          "Artist: Raja Ravi Varma | Medium: Oil on canvas.",
          "Collection: Sri Chitra Art Gallery, Thiruvananthapuram, Kerala.",
          "Fuses European academic anatomy/chiaroscuro with Valmiki's Ramayana."
        ],
        "examAnswer": "Raja Ravi Varma's 'Rama Vanquishing the Pride of the Ocean' (Oil on canvas, Sri Chitra Art Gallery) uses European academic realism, dramatic lighting, and foaming waves to depict Rama compelling Ocean God Varuna to grant passage to Lanka.",
        "memoryTrick": "Ravi Varma = 'Realistic Oil Waves + Sri Chitra Gallery'."
      },
      {
        "id": "mod-2",
        "label": "Zone 2: Jamini Roy",
        "artworkId": 19,
        "title": "Mother and Child",
        "artist": "Jamini Roy",
        "image": "assets/images/19_mother_and_child.jpeg",
        "whatIsIt": "A soulful folk-inspired tempera painting celebrating maternal love in Bengal's Kalighat Patua style.",
        "imagineIt": "See bold sweeping black outlines and flat indigo-blue dotted borders wrap like a protective cocoon around a serene mother and her rattle-holding child with huge almond eyes.",
        "rememberThese": [
          "Artist: Jamini Roy | Medium: Tempera / Water colour | Collection: NGMA, New Delhi.",
          "Inspired by rural Bengal's Kalighat Patua folk scrolls.",
          "Bold black outlines, flat earthy pigments, large stylized almond eyes."
        ],
        "examAnswer": "Jamini Roy's 'Mother and Child' (Tempera, NGMA) rejects Western illusionism in favour of Kalighat Patua folk art—using sweeping black outlines, flat indigo-and-ochre tones, dotted sari borders, and large almond eyes to convey maternal warmth.",
        "memoryTrick": "Jamini Roy = 'Kalighat Bold Outlines + Almond Eyes + Flat Colours'."
      },
      {
        "id": "mod-3",
        "label": "Zone 3: Sher-Gil",
        "artworkId": 20,
        "title": "Haldi Grinders",
        "artist": "Amrita Sher-Gil",
        "image": "assets/images/20_haldi_grinders.jpeg",
        "whatIsIt": "A 1940 oil painting honouring rural Indian women grinding turmeric on a stone mill between two green tree trunks.",
        "imagineIt": "Peek between two dark-green tree trunks framing a terracotta courtyard—two veiled village women in lime-green, red, and ivory-white turn a stone chakki together in quiet dignity.",
        "rememberThese": [
          "Artist: Amrita Sher-Gil (1940 CE) | Medium: Oil on canvas | Collection: NGMA.",
          "Two dark-green tree trunks act as a natural foreground frame.",
          "Flat Post-Impressionist colour planes + veiled faces = universal rural womanhood."
        ],
        "examAnswer": "Amrita Sher-Gil's 'Haldi Grinders' (1940, Oil on canvas, NGMA) frames two veiled rural women grinding turmeric on a stone chakki between two dark-green tree trunks, blending Post-Impressionist flat colour planes with deep empathy for village life.",
        "memoryTrick": "Sher-Gil 1940 = '2 Green Trees + Stone Chakki + Veiled Rural Women'."
      },
      {
        "id": "mod-4",
        "label": "Zone 4: Husain",
        "artworkId": 21,
        "title": "Mother Teresa",
        "artist": "M.F. Husain",
        "image": "assets/images/21_mother_teresa.jpeg",
        "whatIsIt": "An expressive modern painting honouring Saint Mother Teresa as a faceless universal symbol of compassion.",
        "imagineIt": "See bold cubist-expressionist strokes form an iconic white sari edged with blue stripes—her face is a dark void so every viewer sees universal motherhood sheltering helpless children.",
        "rememberThese": [
          "Artist: M.F. Husain (Progressive Artists' Group) | Medium: Oil & Acrylic on canvas.",
          "Faceless dark void = universal motherhood beyond an individual portrait.",
          "Instantly recognized by her white sari with blue border."
        ],
        "examAnswer": "M.F. Husain's 'Mother Teresa' (Oil & Acrylic on canvas, NGMA) uses bold modernist planes and her iconic white sari with blue stripes while leaving her face blank, transforming her into a universal symbol of maternal care and compassion.",
        "memoryTrick": "Husain = 'Faceless Void + White-Blue Sari = Universal Mother'."
      }
    ],
    "quiz": [
      {
        "q": "Which modern Indian painting is housed at Sri Chitra Art Gallery, Thiruvananthapuram?",
        "options": [
          "Haldi Grinders",
          "Mother and Child",
          "Rama Vanquishing the Pride of the Ocean",
          "Mother Teresa"
        ],
        "answer": 2,
        "exp": "Raja Ravi Varma's 'Rama Vanquishing the Pride of the Ocean' is at Sri Chitra Art Gallery."
      },
      {
        "q": "In which year did Amrita Sher-Gil paint 'Haldi Grinders'?",
        "options": [
          "1913",
          "1940",
          "1958",
          "1979"
        ],
        "answer": 1,
        "exp": "Amrita Sher-Gil painted 'Haldi Grinders' in 1940 CE."
      }
    ]
  },
  {
    "id": "prints",
    "chapterNum": 7,
    "title": "Graphic Prints",
    "worldName": "Virtual Printmaking Studio",
    "subtitle": "4 Ink-and-Plate Presses • Etching, Aquatint & Lithography",
    "themeColor": "#38bdf8",
    "accentGlow": "rgba(56, 189, 248, 0.34)",
    "environmentType": "studio",
    "whatIsIt": "Mid-to-late 20th century Indian intaglio (etching/aquatint) and lithograph prints tackling famine, Tantric folk energy, female isolation, and rural intimacy.",
    "imagineIt": "Enter a dimly lit printmaking studio with 4 inked metal & stone presses—every print is monochrome black-and-white (except Devi's single glowing red bindi!) and all 4 live at NGMA, New Delhi.",
    "rememberThese": [
      "All 4 prescribed Graphic Prints are housed at NGMA, New Delhi.",
      "3 are Etching / Etching with Aquatint (Children, Devi, Man Woman & Tree); 1 is Lithograph (Of Walls).",
      "Themes: 1943 Bengal Famine, Kundalini Shakti, Widowhood/Loneliness, Rural Harmony.",
      "4 Artists: Somnath Hore, Jyoti Bhatt, Anupam Sud, K. Laxma Goud."
    ],
    "examAnswer": "Contemporary Indian graphic printmaking (1950s–1980s) used etching, aquatint, and lithography for sharp social critique and folk symbolism, exemplified by Somnath Hore's 'Children', Jyoti Bhatt's 'Devi', Anupam Sud's 'Of Walls', and K. Laxma Goud's 'Man, Woman and Tree'.",
    "memoryTrick": "C-D-O-M = 'Children of Devi On Walls with Man-Woman-Tree' → Hore, Bhatt, Sud, Goud (Only 'Of Walls' is Lithograph!).",
    "summary30s": "All 4 at NGMA! Children (Somnath Hore, 1958, Etching+Aquatint, Bengal Famine), Devi (Jyoti Bhatt, 1970, Etching, Kundalini + red bindi), Of Walls (Anupam Sud, 1982, Lithograph, faceless widow + brick wall), Man Woman & Tree (K. Laxma Goud, Etching+Aquatint, rural couple in trees).",
    "quickRecall": [
      {
        "q": "Which single prescribed Graphic Print is a Lithograph (not Etching)?",
        "a": "'Of Walls' (1982) by Anupam Sud."
      },
      {
        "q": "What single bright colour accent appears in Jyoti Bhatt's 'Devi'?",
        "a": "A vivid crimson-red bindi on the Goddess's forehead."
      }
    ],
    "rooms": [
      {
        "id": "prt-1",
        "label": "Press 1: Hore",
        "artworkId": 22,
        "title": "Children",
        "artist": "Somnath Hore",
        "image": "assets/images/22_children.jpg",
        "whatIsIt": "A harrowing 1958 etching-with-aquatint protesting hunger and the 1943 Bengal Famine.",
        "imagineIt": "Pull a stark black-and-white sheet off the acid-bitten plate—five skeletal figures huddle together with protruding ribs, bloated bellies, and hollow staring eyes.",
        "rememberThese": [
          "Artist: Somnath Hore (1958 CE) | Medium: Etching with Aquatint.",
          "Triggered by the devastating 1943 Bengal Famine.",
          "Raw, jagged lines and acid textures symbolize real 'wounds' of hunger."
        ],
        "examAnswer": "Somnath Hore's 'Children' (1958, Etching with Aquatint, NGMA) protests the 1943 Bengal Famine through five skeletal, malnourished figures with protruding ribs and hollow eyes rendered in stark monochrome textures.",
        "memoryTrick": "Somnath Hore 1958 = 'Hunger + Skeletal Ribs + 1943 Bengal Famine'."
      },
      {
        "id": "prt-2",
        "label": "Press 2: Bhatt",
        "artworkId": 23,
        "title": "Devi",
        "artist": "Jyoti Bhatt",
        "image": "assets/images/23_devi.jpeg",
        "whatIsIt": "A 1970 Baroda etching fusing Devi's frontal folk face, a glowing red bindi, and a coiled Kundalini serpent.",
        "imagineIt": "Lift a crisp white sheet—Devi's hypnotic wide eyes and single red bindi crown a deeply textured brown serpent coiling around two black folk medallions.",
        "rememberThese": [
          "Artist: Jyoti Bhatt (1970 CE, Baroda) | Medium: Etching (Intaglio).",
          "Combines Tantric Kundalini serpent + Gujarat folk floral motifs + inscriptions.",
          "Single vibrant red bindi anchors the monochrome/brown print."
        ],
        "examAnswer": "Jyoti Bhatt's 'Devi' (1970, Etching, NGMA) fuses Tantric Kundalini symbolism and folk art—pairing a frontal Devi face with a vivid red bindi above a textured brown coiled serpent enclosing folk medallions.",
        "memoryTrick": "Jyoti Bhatt 1970 = 'Red Bindi + Coiled Kundalini Serpent'."
      },
      {
        "id": "prt-3",
        "label": "Press 3: Sud",
        "artworkId": 24,
        "title": "Of Walls",
        "artist": "Anupam Sud",
        "image": "assets/images/24_of_walls.jpeg",
        "whatIsIt": "A 1982 monochrome lithograph critiquing widowhood, female loneliness, and invisible social walls.",
        "imagineIt": "See a hooded white-clad woman with a pitch-black faceless void sitting against a folk-drawn brick wall, while cropped bare male legs lie detached in the lower-right corner.",
        "rememberThese": [
          "Artist: Anupam Sud (1982 CE, Group 8) | Medium: Lithograph on paper.",
          "Pitch-black faceless void = erased female identity and silent grief.",
          "Brick wall folk drawings contrast past joy with present isolation."
        ],
        "examAnswer": "Anupam Sud's 'Of Walls' (1982, Lithograph, NGMA) portrays a white-draped woman with a pitch-black faceless void seated before a folk-drawn brick wall and cropped male legs, symbolizing widowhood, loneliness, and social barriers.",
        "memoryTrick": "Anupam Sud 1982 = 'Lithograph + Black-Face Widow + Brick Wall'."
      },
      {
        "id": "prt-4",
        "label": "Press 4: Goud",
        "artworkId": 25,
        "title": "Man, Woman and Tree",
        "artist": "K. Laxma Goud",
        "image": "assets/images/25_man_woman_and_tree.jpeg",
        "whatIsIt": "An intricately hatched etching-and-aquatint celebrating rural Telangana intimacy and harmony with nature.",
        "imagineIt": "Peer into finely etched forest bushes—a village woman in a dotted sari and a mustachioed man gaze quietly at each other as four tall lacy trees rise behind them.",
        "rememberThese": [
          "Artist: K. Laxma Goud (1980–90) | Medium: Etching and Aquatint.",
          "Rooted in rural Telangana/Andhra village life.",
          "Human figures merge organically into finely hatched foliage and tall trees."
        ],
        "examAnswer": "K. Laxma Goud's 'Man, Woman and Tree' (Etching & Aquatint, NGMA) depicts a rural woman in a dotted sari and a mustachioed man gazing quietly amidst finely etched bushes and four tall trees, symbolizing harmony between humans and nature.",
        "memoryTrick": "Laxma Goud = 'Lush Fine Trees + Rural Couple Eye-Contact'."
      }
    ],
    "quiz": [
      {
        "q": "Which graphic print is prescribed as a Lithograph in the NCERT textbook?",
        "options": [
          "Children",
          "Devi",
          "Of Walls",
          "Man, Woman and Tree"
        ],
        "answer": 2,
        "exp": "Anupam Sud's 'Of Walls' (1982) is a Lithograph."
      },
      {
        "q": "Who created 'Man, Woman and Tree' using etching and aquatint?",
        "options": [
          "Somnath Hore",
          "Jyoti Bhatt",
          "K. Laxma Goud",
          "Anupam Sud"
        ],
        "answer": 2,
        "exp": "K. Laxma Goud created 'Man, Woman and Tree'."
      }
    ]
  },
  {
    "id": "sculptures",
    "chapterNum": 8,
    "title": "Modern Sculptures",
    "worldName": "3D Open-Air Sculpture Park",
    "subtitle": "4 Rotating Pedestals • Bronze, Cement-Concrete & Oxidised Copper",
    "themeColor": "#fbbf24",
    "accentGlow": "rgba(251, 191, 36, 0.34)",
    "environmentType": "park",
    "whatIsIt": "Monumental and expressive 20th-century Indian sculptures celebrating workers, tribal resilience, humanist protest, and temple metal craft.",
    "imagineIt": "Stroll through a sunlit 3D sculpture park with 4 rotating pedestals: 4 bronze labourers heaving a boulder, a rugged concrete Santhal family with their dog, 3 gaunt bronze figures screaming skyward, and a hammered copper-wire Ganesha.",
    "rememberThese": [
      "4 distinct materials: Bronze & Cement (Triumph), Cement & Concrete (Santhal), Bronze (Cries Unheard), Oxidised Copper & Wires (Ganesha).",
      "Only 'Santhal Family' is at Kala Bhavana, Santiniketan; the other 3 are at NGMA, New Delhi.",
      "Ramkinkar Baij is regarded as the Father of Modern Indian Sculpture.",
      "4 Sculptors: D.P. Roy Chowdhury, Ramkinkar Baij, Amarnath Sehgal, P.V. Janakiram."
    ],
    "examAnswer": "Modern Indian sculpture broke from colonial busts to celebrate dignity of labour (D.P. Roy Chowdhury's 'Triumph of Labour'), tribal vitality (Ramkinkar Baij's 'Santhal Family'), humanist protest (Amarnath Sehgal's 'Cries Unheard'), and indigenous metal repoussé (P.V. Janakiram's 'Ganesha').",
    "memoryTrick": "T-S-C-G = 'Triumph of Santhal Cries for Ganesha' → Bronze, Concrete, Bronze, Copper Wires.",
    "summary30s": "4 Sculptures: Triumph of Labour (D.P. Roy Chowdhury, 1954 Bronze, 4 labourers), Santhal Family (Ramkinkar Baij, 1938 Cement-Concrete, Santiniketan), Cries Unheard (Amarnath Sehgal, 1958 Bronze, 3 screaming figures), Ganesha (P.V. Janakiram, 1970 Oxidised Copper repoussé).",
    "quickRecall": [
      {
        "q": "Which prescribed sculpture stands outdoors at Kala Bhavana, Santiniketan?",
        "a": "'Santhal Family' (1938) by Ramkinkar Baij (Cement & Concrete)."
      },
      {
        "q": "Which sculpture uses beaten oxidised copper sheets and welded wires?",
        "a": "'Ganesha' (1970) by P.V. Janakiram (Madras Art Movement)."
      }
    ],
    "rooms": [
      {
        "id": "scu-1",
        "label": "Pedestal 1: Labour",
        "artworkId": 26,
        "title": "Triumph of Labour",
        "artist": "Debi Prasad Roy Chowdhury",
        "image": "assets/images/26_triumph_of_labour.jpeg",
        "whatIsIt": "A 1954 monumental bronze sculpture of four muscular Indian labourers straining together to move a huge rock.",
        "imagineIt": "Walk around 4 straining bronze workers leaning diagonally with long wooden poles—every vein and back muscle pops against the open sky, shouting 'Unity is Strength'.",
        "rememberThese": [
          "Sculptor: D.P. Roy Chowdhury (1954 CE) | Medium: Bronze and Cement.",
          "Locations: NGMA New Delhi & Marina Beach, Chennai (1959).",
          "Rodin-inspired anatomical realism celebrating dignity of labour."
        ],
        "examAnswer": "Debi Prasad Roy Chowdhury's 'Triumph of Labour' (1954, Bronze & Cement, NGMA & Marina Beach) depicts four muscular labourers using wooden levers to move a massive boulder, glorifying teamwork and the dignity of manual labour.",
        "memoryTrick": "D.P. Roy = '4 Muscular Workers + Wooden Poles + Marina Beach'."
      },
      {
        "id": "scu-2",
        "label": "Pedestal 2: Santhal",
        "artworkId": 27,
        "title": "Santhal Family",
        "artist": "Ramkinkar Baij",
        "image": "assets/images/27_santhal_family.jpeg",
        "whatIsIt": "India's first truly modern outdoor sculpture (1938) depicting a migrating tribal Santhal family in rugged concrete.",
        "imagineIt": "Stand beneath Santiniketan trees beside a rough, earthy concrete sculpture—a tribal father carries a shoulder-pole with a child in one basket, his wife walks beside him, and their dog trots underneath.",
        "rememberThese": [
          "Sculptor: Ramkinkar Baij (1938 CE) | Medium: Cement, Concrete & laterite pebbles.",
          "Location: Kala Bhavana, Visva-Bharati, Santiniketan.",
          "Unconventional local materials + raw texture = tribal resilience."
        ],
        "examAnswer": "Ramkinkar Baij's 'Santhal Family' (1938, Cement & Concrete, Kala Bhavana, Santiniketan) is India's pioneering outdoor modern sculpture, portraying a striding Santhal man with shoulder-pole baskets, his wife, children, and dog in rugged earthy texture.",
        "memoryTrick": "Ramkinkar 1938 = 'Concrete + Santiniketan + Shoulder-Pole + Dog'."
      },
      {
        "id": "scu-3",
        "label": "Pedestal 3: Cries",
        "artworkId": 28,
        "title": "Cries Unheard",
        "artist": "Amarnath Sehgal",
        "image": "assets/images/28_cries_unheard.jpeg",
        "whatIsIt": "A 1958 expressionist bronze sculpture of three elongated, gaunt figures screaming skyward against injustice.",
        "imagineIt": "Look up at three stick-thin bronze silhouettes—man, woman, and child—flinging their arms up with hollow mouths wide open in silent agony.",
        "rememberThese": [
          "Sculptor: Amarnath Sehgal (1958 CE) | Medium: Bronze | Collection: NGMA.",
          "Won the President of India's Golden Plaque Award (1958).",
          "Giacometti-like elongation expressing poverty and ignored suffering."
        ],
        "examAnswer": "Amarnath Sehgal's 'Cries Unheard' (1958, Bronze, NGMA) portrays three drastically elongated figures (man, woman, child) with raised arms and gaping mouths, protesting poverty and social indifference.",
        "memoryTrick": "Sehgal 1958 = '3 Elongated Bronze Screams + President's Award'."
      },
      {
        "id": "scu-4",
        "label": "Pedestal 4: Ganesha",
        "artworkId": 29,
        "title": "Ganesha",
        "artist": "P.V. Janakiram",
        "image": "assets/images/29_ganesha.jpeg",
        "whatIsIt": "A 1970 frontal sheet-metal sculpture of Lord Ganesha crafted from beaten oxidised copper and welded copper wires.",
        "imagineIt": "Inspect a dark metallic temple-inspired icon—hammered copper sheets, swirling fan-like ears, a bold curving trunk, and a slender circular wire halo.",
        "rememberThese": [
          "Sculptor: P.V. Janakiram (1970 CE, Madras Art Movement) | Collection: NGMA.",
          "Medium: Oxidised copper, tin, and welded copper wires (Repoussé technique).",
          "Bridges South Indian temple kavacha craft with modern geometric form."
        ],
        "examAnswer": "P.V. Janakiram's 'Ganesha' (1970, Oxidised copper, tin & wires, NGMA) adapts South Indian temple repoussé into contemporary sculpture, featuring a frontal silhouette, geometric crown with wire halo, swirling ears, and welded wire motifs.",
        "memoryTrick": "Janakiram 1970 = 'Hammered Copper Repoussé + Wire Halo + Madras'."
      }
    ],
    "quiz": [
      {
        "q": "Which sculptor created 'Santhal Family' (1938) using cement and concrete?",
        "options": [
          "D.P. Roy Chowdhury",
          "Ramkinkar Baij",
          "Amarnath Sehgal",
          "P.V. Janakiram"
        ],
        "answer": 1,
        "exp": "Ramkinkar Baij created 'Santhal Family' at Santiniketan in 1938."
      },
      {
        "q": "Which sculpture won the President of India's Award in 1958?",
        "options": [
          "Ganesha",
          "Triumph of Labour",
          "Cries Unheard",
          "Santhal Family"
        ],
        "answer": 2,
        "exp": "Amarnath Sehgal's bronze sculpture 'Cries Unheard' won the President's Award in 1958."
      }
    ]
  },
  {
    "id": "flag",
    "chapterNum": 9,
    "title": "Indian National Flag",
    "worldName": "Interactive 3D Flag Monument",
    "subtitle": "3D Animated Tiranga • 1906 → 1921 → 1947 Evolution & Colour Symbolism",
    "themeColor": "#4ade80",
    "accentGlow": "rgba(74, 222, 128, 0.34)",
    "environmentType": "flag3d",
    "whatIsIt": "The constitutional Tricolour (Tiranga) of India, adopted on 22 July 1947 in a 3:2 ratio after evolving through the 1906 and 1921 freedom-struggle flags.",
    "imagineIt": "Watch a glowing 3D Tiranga wave in front of you—click 1906, 1921, or 1947 to morph its bands live, and click Saffron, White, Green, or the 24-spoked Navy Blue Ashoka Chakra to unlock its exact CBSE meaning.",
    "rememberThese": [
      "Adopted on: 22 July 1947 by the Constituent Assembly | Ratio: 3 : 2 (Length : Width).",
      "1906 Calcutta Flag: Green (8 lotuses), Yellow ('Vande Mataram'), Red (Sun & Crescent).",
      "1921 Pingali Venkayya / Gandhi Flag: White, Green, Red with blue Charkha.",
      "1947 Final Flag: Saffron (Courage), White (Truth/Peace), Green (Growth) + 24-spoked Navy Blue Ashoka Chakra (Sarnath Lion Capital)."
    ],
    "examAnswer": "Adopted on 22 July 1947 in a 3:2 ratio, the Indian National Flag evolved through the 1906 Calcutta Flag (Green-Yellow-Red) and 1921 Charkha Flag (Pingali Venkayya). Its Saffron symbolizes courage and sacrifice, White truth and peace, Green growth and prosperity, and the 24-spoked Navy Blue Ashoka Chakra (from Sarnath) symbolizes Dharma and continuous progress.",
    "memoryTrick": "22-7-47 | 3:2 | 24 Spokes = 'Saffron Courage, White Peace, Green Growth, Blue Dharma Wheel'.",
    "summary30s": "3 Stages: 1906 (Green 8 lotuses, Yellow Vande Mataram, Red Sun/Crescent) → 1921 (White-Green-Red + Charkha, Pingali Venkayya) → 1947 (Adopted 22 July 1947, Ratio 3:2, Saffron-White-Green + 24-spoked Navy Blue Ashoka Chakra from Sarnath).",
    "quickRecall": [
      {
        "q": "On which exact date was the Indian National Flag adopted, and what is its ratio?",
        "a": "22 July 1947, in a standard length-to-width ratio of 3 : 2."
      },
      {
        "q": "Where was the 24-spoked Navy Blue Ashoka Chakra taken from?",
        "a": "The abacus of the Sarnath Lion Capital of Emperor Ashoka."
      }
    ],
    "rooms": [
      {
        "id": "flg-1906",
        "label": "1906 Flag",
        "artworkId": null,
        "title": "1906 — First National Flag (Calcutta)",
        "artist": "Swadeshi Movement",
        "image": "assets/images/indian_national_flag_evolution.jpeg",
        "whatIsIt": "The first unofficial Indian National Flag hoisted on 7 August 1906 at Parsee Bagan Square, Calcutta.",
        "imagineIt": "See 3 bright bands: Green top with 8 white lotuses, Yellow middle with 'Vande Mataram' in blue Devanagari, and Red bottom with a white Sun and Crescent.",
        "rememberThese": [
          "Hoisted: 7 August 1906, Parsee Bagan Square (Green Park), Calcutta.",
          "Top Green: 8 white blooming lotuses (8 provinces).",
          "Middle Yellow: 'Vande Mataram' | Bottom Red: White Sun & Crescent."
        ],
        "examAnswer": "Hoisted on 7 August 1906 at Parsee Bagan Square, Calcutta, the first flag had three horizontal stripes: Green (8 white lotuses), Yellow ('Vande Mataram' in Devanagari), and Red (white Sun and Crescent).",
        "memoryTrick": "1906 Calcutta = 'G-Y-R' (Green 8 Lotuses, Yellow Vande Mataram, Red Sun-Moon)."
      },
      {
        "id": "flg-1921",
        "label": "1921 Flag",
        "artworkId": null,
        "title": "1921 — Middle Stage Flag (Bezwada)",
        "artist": "Pingali Venkayya & Mahatma Gandhi",
        "image": "assets/images/indian_national_flag_evolution.jpeg",
        "whatIsIt": "The 1921 freedom-struggle flag designed by Pingali Venkayya and modified on Mahatma Gandhi's suggestion with White and the Charkha.",
        "imagineIt": "Watch the stripes shift to White, Green, and Red with a giant blue Spinning Wheel (Charkha) symbolizing Swadeshi self-reliance.",
        "rememberThese": [
          "Presented at AICC Bezwada (Vijayawada) session in 1921.",
          "Gandhi added White (peace/other communities) and the blue Charkha.",
          "In 1931 (Karachi), bands became Saffron-White-Green with Charkha."
        ],
        "examAnswer": "Designed by Pingali Venkayya in 1921 (Bezwada), this flag featured White, Green, and Red stripes with Mahatma Gandhi's addition of a blue spinning wheel (Charkha) symbolizing self-reliance and economic progress.",
        "memoryTrick": "1921 Pingali + Gandhi = 'White Peace + Spinning Charkha'."
      },
      {
        "id": "flg-1947",
        "label": "1947 Tiranga",
        "artworkId": null,
        "title": "1947 — Present National Flag (Tiranga)",
        "artist": "Constituent Assembly of India",
        "image": "assets/images/indian_national_flag_evolution.jpeg",
        "whatIsIt": "India's official National Flag adopted on 22 July 1947 in a 3:2 ratio with the 24-spoked Navy Blue Ashoka Chakra.",
        "imagineIt": "See the 3D Tiranga wave proudly: Saffron (courage & sacrifice), White (truth & peace), Green (growth & prosperity), and the spinning 24-spoked Navy Blue Chakra (Dharma & progress).",
        "rememberThese": [
          "Adopted: 22 July 1947 | Ratio: 3 : 2.",
          "Saffron = Courage & Sacrifice | White = Truth & Peace | Green = Growth & Prosperity.",
          "Ashoka Chakra: Navy Blue, 24 spokes, from Sarnath Lion Capital."
        ],
        "examAnswer": "Adopted on 22 July 1947 (ratio 3:2), the present Tiranga has Saffron (courage/sacrifice), White (truth/peace), and Green (growth/prosperity) bands, with the 24-spoked Navy Blue Ashoka Chakra from Sarnath symbolizing Dharma and continuous progress.",
        "memoryTrick": "1947 Tiranga = '22 July • 3:2 • 24 Navy-Blue Spokes from Sarnath'."
      }
    ],
    "quiz": [
      {
        "q": "Which band was at the TOP of the 1906 Calcutta Flag?",
        "options": [
          "Saffron",
          "Green with 8 white lotuses",
          "White",
          "Red"
        ],
        "answer": 1,
        "exp": "The 1906 flag had Green with 8 white lotuses at the top."
      },
      {
        "q": "What does the Navy Blue Ashoka Chakra symbolize?",
        "options": [
          "Wealth",
          "Dharma (righteousness) and continuous progress",
          "Military victory",
          "Agriculture"
        ],
        "answer": 1,
        "exp": "The 24-spoked Ashoka Chakra symbolizes Dharma and continuous progress ('motion is life')."
      }
    ]
  }
];
