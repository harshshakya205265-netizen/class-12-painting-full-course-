// CBSE Class 12 Painting (049) — NCERT-Audited Dataset (Harsh Labs v9)
const CHAPTERS = [
  {
    "id": 1,
    "title": "Chapter 1: Rajasthani School of Painting",
    "short": "Rajasthani School",
    "count": 5,
    "period": "16th – 19th Century CE",
    "desc": "Vibrant miniature paintings from Mewar, Jodhpur, Bikaner, Kishangarh, and Jaipur courts rooted in Bhakti poetry, Ragamala, and epics."
  },
  {
    "id": 2,
    "title": "Chapter 2: Pahari School of Painting",
    "short": "Pahari School",
    "count": 2,
    "period": "17th – 19th Century CE",
    "desc": "Lyrical hill-state miniatures from Basohli and Kangra celebrating Krishna-bhakti, lush Himalayan landscapes, and delicate emotion."
  },
  {
    "id": 3,
    "title": "Chapter 3: Mughal School of Painting",
    "short": "Mughal School",
    "count": 4,
    "period": "16th – 18th Century CE",
    "desc": "Refined imperial court art blending Persian precision with Indian naturalism—renowned for portraiture, wildlife studies, and grand narratives."
  },
  {
    "id": 4,
    "title": "Chapter 4: Deccan School of Painting",
    "short": "Deccan School",
    "count": 2,
    "period": "16th – 19th Century CE",
    "desc": "Richly patterned paintings from Hyderabad and Golconda combining Persian, Turkish, and South Indian aesthetics with jewel-like colours."
  },
  {
    "id": 5,
    "title": "Chapter 5: Bengal School of Painting",
    "short": "Bengal School",
    "count": 4,
    "period": "Early 20th Century",
    "desc": "Nationalist art revival led by Abanindranath Tagore and Nandalal Bose using atmospheric wash technique and Indian literary themes."
  },
  {
    "id": 6,
    "title": "Chapter 6: Modern Indian Paintings",
    "short": "Modern Paintings",
    "count": 4,
    "period": "Late 19th – 20th Century",
    "desc": "Pioneering oil, tempera, and acrylic works by Raja Ravi Varma, Jamini Roy, Amrita Sher-Gil, and M.F. Husain shaping modern Indian identity."
  },
  {
    "id": 7,
    "title": "Chapter 7: Graphic Prints",
    "short": "Graphic Prints",
    "count": 4,
    "period": "Mid – Late 20th Century",
    "desc": "Powerful intaglio, etching, and aquatint prints addressing human suffering, folk symbolism, social isolation, and rural intimacy."
  },
  {
    "id": 8,
    "title": "Chapter 8: Sculptures",
    "short": "Sculptures",
    "count": 4,
    "period": "20th Century",
    "desc": "Monumental and expressive modern Indian sculptures in bronze, cement-concrete, and oxidised copper by pioneering sculptors."
  }
];

const ARTWORKS = [
  {
    "id": 1,
    "chapterId": 1,
    "title": "Maru-Ragini",
    "artist": "Sahibdin",
    "school": "Rajasthani School",
    "subSchool": "Mewar",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1628 CE (17th Century CE; some NCERT/CBSE editions note 18th Century CE — verify in your textbook)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/01_maru_ragini.png",
    "expectedFile": "assets/images/01_maru_ragini.png",
    "theme": "Ragamala painting depicting the romantic folk-ballad of Prince Dhola and Princess Maru eloping across the desert on a camel.",
    "visualDescription": "This vertical miniature painting from the Mewar Ragamala series depicts the royal couple, Prince Dhola and Princess Maru, riding a beautifully decorated camel across a vast yellow desert. Dhola sits in front wearing a colourful turban, floral ornaments, and a traditional Rajasthani jama, holding the camel's reins while looking lovingly back at Maru. Two male royal escorts walk ahead and alongside the camel carrying sticks and swords, while a white hunting dog runs swiftly in the lower-left foreground. At the top, a bold Devanagari inscription in black ink on a yellow band identifies the raga and artist.",
    "hinglishNote": "Yaad rakhne ki trick: Bright yellow desert background + oont (camel) par baithe Raja Dhola aur Rani Maru + neeche safed hunting dog + upar Devanagari script = Maru-Ragini by Sahibdin (Mewar).",
    "characteristics": [
      "Flat bright yellow background symbolizing the scorching Thar desert.",
      "Deep dark-blue band at the top representing the night/horizon sky.",
      "Profile faces (ek-chashm chehra) with large fish-shaped eyes and sharp noses.",
      "Rhythmic movement shown through the striding camel, walking attendants, and running dog.",
      "Calligraphic Devanagari inscription on a yellow rectangular band at the top."
    ],
    "colourComposition": "Warm, vibrant primary colours dominate—bright yellow desert, glowing orange-red borders and garments, deep blue sky strip, and ochre camel. The diagonal posture of the camel creates dynamic forward motion while the red outer border frames the entire composition.",
    "importance": "A landmark of the Mewar Ragamala tradition by master painter Sahibdin, demonstrating how Indian miniature art visually translated classical musical modes (Ragas/Raginis) and regional folklore into poetic imagery.",
    "examFacts": [
      "Artist: Sahibdin (most celebrated painter of the Mewar school).",
      "Sub-school: Mewar (Rajasthani School).",
      "Subject: Ragamala series depicting Dhola and Maru on a camel.",
      "Collection: National Museum, New Delhi.",
      "Medium: Water colour on paper in Tempera technique."
    ],
    "questions": [
      {
        "q": "Who painted 'Maru-Ragini' and to which sub-school of Rajasthani painting does it belong?",
        "a": "It was painted by Sahibdin and belongs to the Mewar sub-school of the Rajasthani School of Miniature Painting."
      },
      {
        "q": "What is the main theme of the painting 'Maru-Ragini'?",
        "a": "It is a Ragamala painting based on the romantic desert ballad of Prince Dhola and Princess Maru travelling together on a camel."
      },
      {
        "q": "Describe the background and colour scheme of 'Maru-Ragini'.",
        "a": "The background is painted in bright flat yellow representing the desert, topped by a dark blue curved band for the sky, contrasted with glowing reds, oranges, and greens in the figures and borders."
      },
      {
        "q": "Name the supporting figures shown in the foreground of 'Maru-Ragini'.",
        "a": "Three male attendants/escorts carrying sticks and daggers walk near the camel, accompanied by a white hunting dog running in the bottom-left corner."
      },
      {
        "q": "What distinctive textual feature appears at the top of 'Maru-Ragini'?",
        "a": "A yellow horizontal panel at the top contains Devanagari calligraphy in black ink identifying the Ragini and recording details of the artwork."
      }
    ]
  },
  {
    "id": 2,
    "chapterId": 1,
    "title": "Chaugan Players",
    "artist": "Dana",
    "school": "Rajasthani School",
    "subSchool": "Jodhpur",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 18th Century CE (c. 1810 CE)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/02_chaugan_players.png",
    "expectedFile": "assets/images/02_chaugan_players.png",
    "theme": "Royal Rajput princesses playing the equestrian game of Chaugan (polo) on horseback.",
    "visualDescription": "This horizontal miniature depicts six royal ladies—two princesses in the upper register and four companions/maids in the lower register—playing polo (chaugan) on galloping horses. The two main princesses face each other in the upper half on white and pale-blue steeds, while the four companions ride diagonally below on dark-brown, white, and chestnut horses. All six players lean forward gracefully, stretching their long wooden polo sticks toward a small white ball positioned in the exact centre of the composition.",
    "hinglishNote": "Chaugan Players (Jodhpur) aur Chand Bibi Playing Polo (Golconda) mein confuse mat hona! Jodhpur wali mein 6 ladies hain (flat green background, upar Devanagari text), jabki Golconda wali mein 4 ladies + 1 referee + lotus pond aur hills hain.",
    "characteristics": [
      "Six female riders arranged symmetrically around a central white polo ball.",
      "Elongated, graceful Jodhpur-style Rajput princesses wearing ghaghras, cholis, and flowing odhanis.",
      "High-spirited, stylized horses with lifted hooves conveying fast galloping motion.",
      "Flat light-green background with a narrow blue-and-white cloudy sky strip at the top.",
      "Rhythmic criss-crossing of long polo sticks pulling the viewer's eye straight to the centre."
    ],
    "colourComposition": "A cool, flat pistachio-green ground allows the richly coloured costumes (orange, olive green, deep purple, crimson, and gold) and contrasting horses (white, dark brown, blue-grey) to stand out sharply. The radial geometry of the polo sticks creates balance and high energy.",
    "importance": "Highlights the refinement, athleticism, and courtly leisure of Rajput royal women in 18th-century Jodhpur, breaking the stereotype that miniature art only depicted passive court scenes.",
    "examFacts": [
      "Artist: Dana.",
      "Sub-school: Jodhpur (Marwar), Rajasthani School.",
      "Number of riders: 6 female polo players (2 princesses + 4 attendants).",
      "Distinguishing clue vs. Chand Bibi: No referee figure and no lotus pond; 6 players instead of 4.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Identify the artist and sub-school of 'Chaugan Players'.",
        "a": "'Chaugan Players' was painted by Dana and belongs to the Jodhpur sub-school of Rajasthani painting."
      },
      {
        "q": "How many players are depicted in 'Chaugan Players' and how are they arranged?",
        "a": "Six female players on horseback are arranged symmetrically—two princesses facing each other in the upper section and four companions galloping in the lower section."
      },
      {
        "q": "How does the artist create a sense of movement in 'Chaugan Players'?",
        "a": "Through the lifted legs of the galloping horses, flowing garments and scarves, leaning postures of the riders, and the dynamic intersecting lines of the polo sticks converging on the ball."
      },
      {
        "q": "How can you distinguish 'Chaugan Players' (Jodhpur) from 'Chand Bibi Playing Polo' (Golconda)?",
        "a": "'Chaugan Players' has six female riders on a flat green background without a referee or lotus pond, whereas 'Chand Bibi Playing Polo' has four riders, a standing referee in the foreground, a rocky fort horizon, and a lotus pond at the bottom."
      },
      {
        "q": "Describe the attire of the royal ladies in 'Chaugan Players'.",
        "a": "They wear colourful Rajput royal costumes—pleated ghaghras, fitted cholis, transparent odhanis, pearl necklaces, and plumed turbans/headgear."
      }
    ]
  },
  {
    "id": 3,
    "chapterId": 1,
    "title": "Krishna on Swing",
    "artist": "Nuruddin",
    "school": "Rajasthani School",
    "subSchool": "Bikaner",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "1683 CE (Late 17th Century)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/03_krishna_on_swing.png",
    "expectedFile": "assets/images/03_krishna_on_swing.png",
    "theme": "Continuous narrative from Rasikapriya depicting Krishna on a swing and his subsequent reconciliation with Radha through a messenger (Sakhi).",
    "visualDescription": "This vertical Bikaner miniature is divided into two horizontal narrative panels. In the upper panel, blue-complexioned Krishna wearing a crown and orange dhoti sits on a decorated hexagonal swing inside a lavender-walled pavilion, gazing across at Radha who sits on a red-and-blue patterned balcony wearing a yellow choli and ghaghra. In the lower panel, set outdoors amidst lush stylized trees on a gentle mound, Krishna and Radha sit separately on small patterned carpets with bolsters, while an attendant (Sakhi/messenger) stands between them gesturing gently to mediate their love-quarrel (mana).",
    "hinglishNote": "Do hisson (two panels) mein banti painting: Upar Krishna jhule (swing) par hain aur Radha balcony mein; neeche dono pedon ke neeche alag-alag carpets par baithe hain aur beech mein Sakhi unhe mana rahi hai. Artist: Nuruddin (Bikaner).",
    "characteristics": [
      "Two-tier continuous narration showing two sequential moments in one frame.",
      "Delicate Mughal-influenced Bikaner brushwork, fine architectural pillars, and soft shading.",
      "Mound-like stylized green trees with individually painted leaf clusters separating the panels.",
      "Expressive hand gestures (mudras) showing longing, hesitation, and persuasion.",
      "Blue-skinned Krishna wearing a golden crown, pearl garlands, and bright orange/yellow dhotis."
    ],
    "colourComposition": "Harmonious blend of soft architectural purples, whites, and blues in the upper register with rich foliage greens, earthy ochres, and glowing accents of yellow, red, and orange in the figures below.",
    "importance": "A masterpiece of the Bikaner sub-school showing how Mughal-trained Muslim master artists like Nuruddin painted deeply devotional Hindu Bhakti themes (Keshavadasa's Rasikapriya) with extraordinary sensitivity.",
    "examFacts": [
      "Artist: Nuruddin (signed and dated 1683 CE).",
      "Sub-school: Bikaner (Rajasthani School).",
      "Literary source: Rasikapriya by poet Keshavadasa.",
      "Structure: Divided into upper (palace swing) and lower (garden reconciliation) panels.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Krishna on Swing' and which sub-school does it represent?",
        "a": "It was painted by Nuruddin in 1683 CE and represents the Bikaner sub-school of Rajasthani painting."
      },
      {
        "q": "Explain the two-panel composition of 'Krishna on Swing'.",
        "a": "The upper panel shows Krishna seated on a swing looking at Radha on a balcony, while the lower panel shows them seated separately in a garden with a Sakhi (messenger) mediating between them."
      },
      {
        "q": "What role does the Sakhi play in the lower half of the painting?",
        "a": "The Sakhi acts as a confidante and messenger, standing between Krishna and Radha and using persuasive hand gestures to resolve their lovers' quarrel."
      },
      {
        "q": "What stylistic influences are visible in 'Krishna on Swing'?",
        "a": "The Bikaner school shows a refined fusion of Rajasthani devotional themes with Mughal delicacy in architectural columns, soft modelling, and fine linework."
      },
      {
        "q": "Where is 'Krishna on Swing' currently housed, and what is its medium?",
        "a": "It is housed in the National Museum, New Delhi, and is painted in water colour on paper using the tempera technique."
      }
    ]
  },
  {
    "id": 4,
    "chapterId": 1,
    "title": "Radha (Bani-Thani)",
    "artist": "Nihal Chand",
    "school": "Rajasthani School",
    "subSchool": "Kishangarh",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1760 CE (Mid-18th Century)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/04_radha_bani_thani.jpg",
    "expectedFile": "assets/images/04_radha_bani_thani.jpg",
    "theme": "Idealized lyrical portrait of Radha modelled on Bani-Thani, the poetess-singer beloved of Raja Sawant Singh (Nagaridas) of Kishangarh.",
    "visualDescription": "Often called the 'Indian Mona Lisa', this iconic profile portrait depicts Radha (Bani-Thani) with an elongated, exquisitely stylized face—receding forehead, sharply pointed nose and chin, thin arched eyebrows, and long lotus-petal eyes tinted with pink at the corners. A wavy lock of dark hair curls gracefully down her cheek. She wears a sheer, gold-bordered transparent odhani delicately held with her left hand, while her right hand holds two slender pink lotus buds. Rich pearl and gold jewellery adorns her ears, neck, wrists, and nose.",
    "hinglishNote": "Sabse famous CBSE painting! 'Indian Mona Lisa' kahi jaati hai. Sharp pointed nose, lambi lotus-like aankhein, gaal par latakti hui baalon ki lat (curl), transparent odhani aur haath mein 2 pink lotus buds = Radha (Bani-Thani) by Nihal Chand (Kishangarh).",
    "characteristics": [
      "Exaggerated, poetic Kishangarh facial ideal: elongated face, arched eyebrows, and long khanjana/lotus eyes.",
      "Enigmatic faint smile on thin crimson lips.",
      "Delicate transparent veil (odhani) decorated with fine gold motifs.",
      "Long tapering fingers painted with red alta holding two pink lotus buds.",
      "Deep indigo-blue plain background highlighting the luminous golden-fair complexion."
    ],
    "colourComposition": "Set against a rich dark blue-grey backdrop, the warm golden skin tone, glowing red-pink lips, delicate white pearls, gold zari borders, and sheer translucent veil create an ethereal, jewel-like contrast.",
    "importance": "The crowning achievement of the Kishangarh school and one of India's most celebrated paintings; it was even featured on an Indian postal stamp in 1973.",
    "examFacts": [
      "Artist: Nihal Chand.",
      "Sub-school: Kishangarh (Rajasthani School).",
      "Patron: Raja Sawant Singh (pen name: Nagaridas).",
      "Nickname: Often referred to as the 'Mona Lisa of India'.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Radha (Bani-Thani)' and under whose patronage was it created?",
        "a": "It was painted by Nihal Chand under the patronage of Raja Sawant Singh (also known as poet Nagaridas) of Kishangarh."
      },
      {
        "q": "Why is 'Radha (Bani-Thani)' often called the 'Indian Mona Lisa'?",
        "a": "Because of her idealized ethereal beauty, graceful poise, and enigmatic, subtle smile that captivates the viewer."
      },
      {
        "q": "List four distinctive facial features of Kishangarh style visible in 'Bani-Thani'.",
        "a": "An elongated face with a receding forehead, sharply pointed nose and chin, high arched eyebrows, and long lotus-petal shaped eyes."
      },
      {
        "q": "What is Radha holding in her hands in this painting?",
        "a": "With her slender fingers she holds two pink lotus buds in her right hand while delicately holding the edge of her transparent gold-bordered odhani with her left hand."
      },
      {
        "q": "Which sub-school and museum collection does 'Radha (Bani-Thani)' belong to?",
        "a": "It belongs to the Kishangarh sub-school of Rajasthani painting and is housed at the National Museum, New Delhi."
      }
    ]
  },
  {
    "id": 5,
    "chapterId": 1,
    "title": "Bharat Meets Rama at Chitrakuta",
    "artist": "Guman",
    "school": "Rajasthani School",
    "subSchool": "Jaipur",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 18th Century CE",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/05_bharat_meets_rama.jpeg",
    "expectedFile": "assets/images/05_bharat_meets_rama.jpeg",
    "theme": "Continuous narrative episode from the Ramayana (Ayodhya Kanda) depicting Bharat's emotional visit to Chitrakuta to persuade Rama to return to Ayodhya.",
    "visualDescription": "This crowded yet remarkably clear continuous narrative painting contains 49 small figures arranged across an earthy ochre clearing in front of Rama's thatched hermitage hut at Chitrakuta. Multiple sequential episodes unfold simultaneously: Bharat prostrating before Rama, Rama embracing his mothers (Kaushalya, Sumitra, Kaikeyi dressed in white widows' attire), sages Vishwamitra/Vashishtha counselling the brothers, Sita conversing with the queens, and the entire royal retinue departing on the lower right. Dense dark-green forest groves, rocky hills in the upper left, and a lotus-filled stream along the bottom border frame the emotional reunion.",
    "hinglishNote": "49 figures wali continuous narrative painting! Right side par dark brown jhopdi (hut), safed saadi mein teeno maataayein (queens), neeche zameen par let kar pranam karte Bharat = Bharat Meets Rama at Chitrakuta by Guman (Jaipur).",
    "characteristics": [
      "Continuous narrative technique: the same characters (Rama, Bharat, queens) appear multiple times showing the sequence of events.",
      "Contains 49 distinct figures, many labelled with tiny Devanagari inscriptions.",
      "Deep emotional intensity—devotion, grief, humility, and family duty (dharma).",
      "High horizon with rocky hills, dense green forest canopy, and a lotus pond at the bottom edge.",
      "Contrast between the white-clad widowed queens, dark-skinned Rama, and earthy terracotta ground."
    ],
    "colourComposition": "Warm terracotta/ochre earth serves as a unifying stage for crisp white garments, dark-green foliage, saffron-clad sages, and dark-complexioned Rama with golden halos. The lotus stream at the bottom adds a cool decorative base.",
    "importance": "A textbook example of Indian narrative painting in the Jaipur school, illustrating moral values of brotherhood, sacrifice, and filial devotion from the Ramayana.",
    "examFacts": [
      "Artist: Guman.",
      "Sub-school: Jaipur (Rajasthani School).",
      "Total figures: 49 figures in continuous narration.",
      "Epic source: Ramayana (Ayodhya Kanda).",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Bharat Meets Rama at Chitrakuta' and to which sub-school does it belong?",
        "a": "It was painted by Guman and belongs to the Jaipur sub-school of Rajasthani painting."
      },
      {
        "q": "What is meant by 'continuous narration' in this painting?",
        "a": "Continuous narration means showing multiple sequential moments of the same story—such as greeting, prostrating, conversing, and departing—within a single pictorial space by repeating the main characters."
      },
      {
        "q": "How many figures are depicted in 'Bharat Meets Rama at Chitrakuta'?",
        "a": "A total of 49 figures are depicted across the clearing, many identified with small inscriptions."
      },
      {
        "q": "Why are the royal mothers dressed in white in this painting?",
        "a": "They wear simple white garments to signify widowhood and mourning following the death of King Dasharatha."
      },
      {
        "q": "Describe the natural setting painted by Guman in this artwork.",
        "a": "The setting features a thatched hermitage hut, rocky hills at the top-left, dense dark-green trees, an ochre courtyard, and a lotus-filled stream running along the bottom foreground."
      }
    ]
  },
  {
    "id": 6,
    "chapterId": 2,
    "title": "Krishna with Gopis",
    "artist": "Manku (Manaku)",
    "school": "Pahari School",
    "subSchool": "Basohli",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "1730 CE (Early 18th Century)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/06_krishna_with_gopis.jpeg",
    "expectedFile": "assets/images/06_krishna_with_gopis.jpeg",
    "theme": "Illustration from Jayadeva's Gita Govinda celebrating the divine love and devotion between Lord Krishna and the Gopis on the banks of the Yamuna.",
    "visualDescription": "Painted in the bold, jewel-like Basohli idiom, this horizontal miniature shows blue-skinned Krishna standing at the centre wearing a yellow pitambara, pearl garlands, and a peacock-feather crown. He is surrounded by five adoring Gopis in richly patterned ghaghras and cholis—two embracing him closely, while others stand with folded hands, a fly-whisk/offering, or a golden pitcher. Behind them is a flat, glowing burnt-orange background topped by a thin blue-and-white horizon. Stylized geometric trees with crisp leaves flank the sides and foreground, while a dark meandering Yamuna river lined with white ripples flows along the bottom, all enclosed in a thick red border.",
    "hinglishNote": "Basohli style ki pehchan: Thick red border + bright burnt-orange flat background + badi-badi expressive aankhein + blue Krishna in yellow dhoti surrounded by Gopis + neeche black-white wavy Yamuna river = Krishna with Gopis by Manku.",
    "characteristics": [
      "Bold, fiery burnt-orange background typical of the Basohli sub-school.",
      "Large, intense lotus-shaped eyes and prominent profile noses.",
      "Rich decorative jewellery originally accented with gleaming beetle-wing (green) highlights in Basohli style.",
      "Stylized, rhythmic trees of varied shapes and shades of green in the foreground and sides.",
      "Wide red border framing the entire composition."
    ],
    "colourComposition": "Saturated warm tones—fiery orange background, crimson border, bright yellow pitambara—balanced against cool blue skin of Krishna, deep forest greens of the trees, and the dark ribbon of the Yamuna river.",
    "importance": "A masterpiece from the famous 1730 Gita Govinda series painted by Manku (Manaku), showcasing the emotional vigour and folk-rooted sophistication of the earliest Pahari school (Basohli).",
    "examFacts": [
      "Artist: Manku (Manaku).",
      "Sub-school: Basohli (Pahari School).",
      "Literary source: Gita Govinda by Jayadeva (1730 CE series).",
      "Key visual cue: Thick red border, bright orange backdrop, large passionate eyes.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Name the artist, sub-school, and literary source of 'Krishna with Gopis'.",
        "a": "It was painted by Manku (Manaku) in the Basohli sub-school of the Pahari School, illustrating Jayadeva's 'Gita Govinda'."
      },
      {
        "q": "What are the signature Basohli stylistic traits seen in 'Krishna with Gopis'?",
        "a": "A bold flat burnt-orange background, wide red border, large expressive eyes, stylized decorative trees, and glowing primary colours."
      },
      {
        "q": "How is Lord Krishna depicted in this painting?",
        "a": "Krishna stands at the centre with a blue complexion, wearing a bright yellow pitambara, pearl necklaces, and a crown topped with a peacock feather, lovingly interacting with the surrounding Gopis."
      },
      {
        "q": "Describe the treatment of nature (trees and river) in 'Krishna with Gopis'.",
        "a": "Trees are highly stylized with varied geometric silhouettes and rhythmic leaf patterns, while the Yamuna river is rendered as a dark horizontal band edged with delicate white ripples."
      },
      {
        "q": "Which museum holds this 1730 CE Basohli masterpiece?",
        "a": "It is preserved in the National Museum, New Delhi."
      }
    ]
  },
  {
    "id": 7,
    "chapterId": 2,
    "title": "Nand, Yashoda and Krishna with Kinsmen Going to Vrindavana",
    "artist": "Nainsukh",
    "school": "Pahari School",
    "subSchool": "Kangra",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1785–1790 CE (Late 18th Century)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/07_nand_yashoda_vrindavana.jpg",
    "expectedFile": "assets/images/07_nand_yashoda_vrindavana.jpg",
    "theme": "Episode from the Bhagavata Purana showing Nanda, Yashoda, young Krishna, Balarama, and the cowherd community (Gopas) migrating from Gokul to Vrindavana.",
    "visualDescription": "This lyrical Kangra painting captures a lively yet harmonious rural migration. Thirteen figures and cattle move across a gently rolling landscape toward Vrindavana. Nanda leads in a bullock cart wearing a blue jama and holding a whip, while another cart carries Yashoda with young Krishna and Balarama, and Rohini. Cowherd men and women walk alongside carrying bundles of household goods, earthen pots, and spinning wheels on their heads, herding cows and calves. Soft misty hills, delicate trees, and a serene river/landscape in the background reflect the naturalistic poetry of the Kangra valley.",
    "hinglishNote": "Gokul se Vrindavana jaate hue gaon walon ka juloos (procession): Bailgaadi (bullock carts) mein Nand Baba, Yashoda, chhote Krishna aur Balarama, saath mein gaayein aur sir par samaan uthaye Gop-Gopiyan = Kangra School (Nainsukh).",
    "characteristics": [
      "Delicate, rhythmic, naturalistic Kangra linework and gentle facial expressions.",
      "Realistic depiction of everyday rural life—bullock carts, household bundles, and cattle.",
      "Soft pastel and earthy colour palette instead of harsh flat primaries.",
      "Clear sense of depth created by receding trees, gentle slopes, and distant hills.",
      "Harmonious movement of all figures walking from right to left (or across the landscape)."
    ],
    "colourComposition": "Subtle, soothing tones of earthy ochre, muted greens, soft blues, creams, and gentle reds create a serene pastoral atmosphere characteristic of Kangra miniatures.",
    "importance": "Represents the zenith of Kangra naturalism and tender human storytelling in Pahari art, attributed to the master lineage of Nainsukh (CBSE syllabus attributes it to Nainsukh, Kangra).",
    "examFacts": [
      "Artist: Nainsukh (as prescribed in CBSE Class 12 syllabus).",
      "Sub-school: Kangra (Pahari School).",
      "Literary source: Bhagavata Purana.",
      "Theme: Migration of Nanda, Yashoda, Krishna, Balarama, and kinsmen from Gokul to Vrindavana.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Who is the artist and what is the sub-school of 'Nand, Yashoda and Krishna with Kinsmen Going to Vrindavana'?",
        "a": "According to the CBSE syllabus, the artist is Nainsukh and it belongs to the Kangra sub-school of the Pahari School."
      },
      {
        "q": "What event from the Bhagavata Purana is illustrated in this painting?",
        "a": "It depicts Nanda, Yashoda, young Krishna, Balarama, and the cowherd community migrating from Gokul to Vrindavana to keep Krishna safe from Kansa's demons."
      },
      {
        "q": "How is the rural procession depicted in this artwork?",
        "a": "Nanda and Yashoda travel in wooden bullock carts with Krishna and Balarama, while villagers walk beside them herding cattle and carrying bundles, pots, and household items."
      },
      {
        "q": "Contrast the style of this Kangra painting with Basohli's 'Krishna with Gopis'.",
        "a": "Unlike Basohli's bold flat orange background and stylized intensity, this Kangra work uses delicate rhythmic lines, naturalistic landscapes, soft earthy colours, and tender human expressions."
      },
      {
        "q": "What medium and technique were used in this painting?",
        "a": "Water colour on paper using the tempera technique."
      }
    ],
    "imageNotice": "IMAGE AUDIT WARNING: This uploaded photo depicts a different Pahari painting (Krishna & Balarama pointing to a golden city in the clouds), NOT the prescribed Kangra painting showing bullock carts migrating to Vrindavana. Replace assets/images/07_nand_yashoda_vrindavana.jpg with the exact NCERT reproduction."
  },
  {
    "id": 8,
    "chapterId": 3,
    "title": "Krishna Lifting Mount Govardhan",
    "artist": "Miskin",
    "school": "Mughal School",
    "subSchool": "Akbar Period",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1585–1590 CE (Akbar Period)",
    "collection": "Metropolitan Museum of Art, New York (also referenced from Harivamsha manuscript in NCERT)",
    "image": "assets/images/08_krishna_lifting_mount_govardhan.jpeg",
    "expectedFile": "assets/images/08_krishna_lifting_mount_govardhan.jpeg",
    "theme": "Illustration from the Persian translation of the Harivamsha showing Lord Krishna lifting Mount Govardhan to shelter the villagers of Braj from Indra's torrential storm.",
    "visualDescription": "This towering vertical Mughal miniature from Emperor Akbar's atelier shows a tall, serene blue-skinned Krishna standing at the centre in a glowing yellow pitambara, peacock crown, and long floral garland (vaijayantimala). Effortlessly balancing the colossal multi-coloured rocky Mount Govardhan on the little finger of his raised left hand, Krishna shelters the crowded villagers of Gokul and their cattle underneath. The mountain itself is a Persian-inspired marvel of swirling pastel-pink, blue, green, and ochre rock formations inhabited by deer, monkeys, mountain goats, and lush trees, beneath a dark stormy sky.",
    "hinglishNote": "Akbar ke time ki famous Mughal painting! Blue Krishna yellow pitambara mein apni chhoti ungli par multi-coloured Persian-style pahaad (Govardhan) uthaye hue hain, neeche gaon wale aur gaayein khadi hain = Miskin (Mughal School).",
    "characteristics": [
      "Persian-influenced swirling, multi-coloured craggy rock formations on Mount Govardhan.",
      "Crowded yet individually characterized figures of villagers, elders, women, children, and cattle.",
      "Krishna is painted slightly larger (virat-roopa / hieratic scale) in the centre to emphasize divinity.",
      "Dark stormy sky above contrasted with a luminous aura around Krishna's yellow robe.",
      "Remarkable fusion of Hindu mythological narrative with Akbar-era Mughal realism."
    ],
    "colourComposition": "Rich interplay of Krishna's bright yellow pitambara and blue skin against deep forest greens and dark stormy skies, while the mountain shimmers with soft Persian mauves, pinks, turquoise, and earthy browns.",
    "importance": "Demonstrates Emperor Akbar's policy of religious harmony (Sulh-i-Kul), as Mughal court ateliers illustrated major Hindu epics like the Harivamsha, Mahabharata (Razmnama), and Ramayana.",
    "examFacts": [
      "Artist: Miskin (master painter in Akbar's court).",
      "Period/Patron: Akbar Period (c. 1585–1590 CE), Mughal School.",
      "Manuscript: Harivamsha (Persian translation).",
      "Key visual detail: Krishna lifts the mountain with his left hand while wearing a long floral garland.",
      "Collection: Metropolitan Museum of Art, New York."
    ],
    "questions": [
      {
        "q": "Name the artist, period, and manuscript of 'Krishna Lifting Mount Govardhan'.",
        "a": "It was painted by Miskin during Emperor Akbar's reign (c. 1585–1590 CE) for the Persian translation of the 'Harivamsha'."
      },
      {
        "q": "Why did Krishna lift Mount Govardhan according to the story?",
        "a": "To protect the people and cattle of Braj from the torrential rain and storm sent by an angry Lord Indra."
      },
      {
        "q": "How does Miskin combine Persian and Indian artistic elements in this painting?",
        "a": "The craggy, swirling multi-coloured rocks and dense animals on the mountain reflect Persian style, while the devotional subject, Indian attire, and expressive crowd reflect Indian naturalism."
      },
      {
        "q": "How is Krishna visually highlighted as the central divine figure?",
        "a": "He is placed dead-centre in slightly larger scale, dressed in a luminous yellow pitambara with a long garland against a dark green backdrop that draws immediate attention."
      },
      {
        "q": "What historical value does this painting hold regarding Akbar's court?",
        "a": "It reflects Akbar's secular patronage and respect for Indian traditions, commissioning Mughal court artists to illustrate Hindu scriptures."
      }
    ]
  },
  {
    "id": 9,
    "chapterId": 3,
    "title": "Falcon on a Bird-Rest",
    "artist": "Ustad Mansoor",
    "school": "Mughal School",
    "subSchool": "Jahangir Period",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1618–1620 CE (Jahangir Period)",
    "collection": "Maharaja Sawai Man Singh II Museum, Jaipur (Note: verify against your NCERT edition; some guides cite National Museum, New Delhi)",
    "image": "assets/images/09_falcon_on_a_bird_rest.jpeg",
    "expectedFile": "assets/images/09_falcon_on_a_bird_rest.jpeg",
    "theme": "Naturalistic royal portrait of Emperor Jahangir's prized pet falcon (Bahri / Shahin) perched on a cushioned bird-rest.",
    "visualDescription": "Painted by Ustad Mansoor—honoured by Jahangir with the title 'Nadir-ul-Asr' (Wonder of the Age)—this exquisite wildlife study depicts a white-and-brown tamed falcon perched alertly in profile on a padded red-and-gold bird-rest (chaugah). A thin golden-orange string with a decorative tassel is tied around its legs. Every feather on its wings, breast, and barred tail is rendered with microscopic botanical-level precision, and its sharp dark eye and curved beak convey regal alertness. The background is kept soft and uncluttered, enclosed within a richly gilded maroon-and-navy border.",
    "hinglishNote": "Jahangir ko birds aur animals ka bada shauk tha! Unke court painter Ustad Mansoor ('Nadir-ul-Asr') ne ye super-realistic baaz (falcon) banaya—ek-ek pankh (feather) detail mein, red cushioned stand par baitha hua.",
    "characteristics": [
      "Extraordinary scientific accuracy and feather-by-feather naturalistic detailing.",
      "Sharp, piercing eye and hooked beak capturing the bird's proud, alert temperament.",
      "Padded crimson-and-gold bird-rest with a finely knotted leash and hanging tassel.",
      "Minimal, calm background so complete focus stays on the falcon.",
      "Ornate gold-flecked maroon and dark-blue Mughal margin border (hashiya)."
    ],
    "colourComposition": "Subtle naturalistic browns, whites, and soft greys of the falcon contrast elegantly against the bright crimson-and-gold perch and the muted greenish/yellowish background.",
    "importance": "Represents the pinnacle of natural history painting under Emperor Jahangir, who was a keen naturalist and commissioned Ustad Mansoor to document rare birds, animals, and flowers.",
    "examFacts": [
      "Artist: Ustad Mansoor (titled 'Nadir-ul-Asr' by Jahangir).",
      "Period/Patron: Jahangir Period (c. 1618–1620 CE), Mughal School.",
      "Subject: Jahangir's favourite pet falcon gifted by Shah Abbas of Persia (later killed by a cat, memorialized by Jahangir).",
      "Famous inscriptions on original folio: 'Jahangir Padshah', 'Bahri', 'Uttam'.",
      "Medium: Water colour on paper (Tempera)."
    ],
    "questions": [
      {
        "q": "Who painted 'Falcon on a Bird-Rest' and what honorific title did Emperor Jahangir give him?",
        "a": "It was painted by Ustad Mansoor, whom Emperor Jahangir honoured with the title 'Nadir-ul-Asr' (Wonder of the Age)."
      },
      {
        "q": "Under which Mughal emperor's patronage was this painting created, and why?",
        "a": "It was created under Emperor Jahangir (c. 1618–1620 CE), who was a passionate naturalist and wanted a lifelike portrait of his prized pet falcon."
      },
      {
        "q": "Describe the artistic qualities that make 'Falcon on a Bird-Rest' a masterpiece of wildlife art.",
        "a": "Its microscopic feather detailing, lifelike anatomy, sharp alert gaze, realistic talons gripping the padded perch, and uncluttered composition show supreme naturalism."
      },
      {
        "q": "What accessories are shown with the falcon in the painting?",
        "a": "The falcon perches on a red-and-gold cushioned bird-rest with a delicate orange-gold cord and decorative tassel tied to its legs."
      },
      {
        "q": "Why is the Jahangir period considered the golden age of Mughal natural history painting?",
        "a": "Because Jahangir encouraged scientific observation of flora and fauna, moving Mughal art from crowded manuscripts to refined single-page portraits and nature studies."
      }
    ]
  },
  {
    "id": 10,
    "chapterId": 3,
    "title": "Kabir and Raidas",
    "artist": "Ustad Faquirullah Khan",
    "school": "Mughal School",
    "subSchool": "Shah Jahan Period",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1640 CE (Shah Jahan Period)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/10_kabir_and_raidas.jpeg",
    "expectedFile": "assets/images/10_kabir_and_raidas.jpeg",
    "theme": "Spiritual companionship and humility of two great Bhakti saints—Sant Kabir weaving at his loom and Sant Raidas seated beside him in meditation.",
    "visualDescription": "This quiet, contemplative horizontal miniature depicts Saint Kabir seated outside his simple mud-and-thatch hut, deeply absorbed in weaving cloth on a traditional handloom stretched across the ground. Opposite him sits Saint Raidas on a woven mat, holding a rosary (mala) in his hands as the two saints share a serene spiritual dialogue. Both saints wear minimal, humble attire—simple dhotis and light turbans—showing ribs and aged contours with tender realism. The background shows rustic village terrain, distant trees, and a pale sky, framed by a refined floral-and-gold Mughal border.",
    "hinglishNote": "Shah Jahan ke time (Dara Shukoh ke liye bani) shaant aur simple painting: Baayein taraf Kabir ji kapda bun (weave) rahe hain aur daayein taraf Raidas ji chatai par maala jap rahe hain. Muted brown-ochre colours = Ustad Faquirullah Khan.",
    "characteristics": [
      "Monochromatic/muted earthy palette of browns, ochres, creams, and soft greens reflecting ascetic simplicity.",
      "Realistic, dignified portrayal of aged spiritual figures without royal pomp or halos.",
      "Everyday Indian craft depicted authentically (Kabir's floor-stretched handloom).",
      "Calm, meditative rural setting outside a modest hut.",
      "Delicate floral Mughal border contrasting with the humble subject."
    ],
    "colourComposition": "Deliberately restrained palette of warm browns, sepia, faded ochre, soft olive, and off-white conveys peace, detachment, and spiritual purity.",
    "importance": "Commissioned during Shah Jahan's reign (closely associated with Prince Dara Shukoh's reverence for Sufi and Bhakti saints), it stands as a powerful symbol of India's syncretic spiritual heritage.",
    "examFacts": [
      "Artist: Ustad Faquirullah Khan (head painter of Shah Jahan's atelier).",
      "Period: Shah Jahan Period (c. 1640 CE), Mughal School.",
      "Patronage link: Reflects Prince Dara Shukoh's deep respect for Bhakti and Sufi saints.",
      "Key visual cue: Kabir weaving on a loom + Raidas with a rosary in muted brown/ochre tones.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Kabir and Raidas' and during which Mughal emperor's reign?",
        "a": "It was painted by Ustad Faquirullah Khan around 1640 CE during the reign of Emperor Shah Jahan."
      },
      {
        "q": "What activities are Saint Kabir and Saint Raidas shown performing?",
        "a": "Saint Kabir is shown weaving cloth on a traditional handloom outside his hut, while Saint Raidas sits opposite him on a mat holding a rosary in quiet spiritual conversation."
      },
      {
        "q": "How does the colour scheme reinforce the theme of 'Kabir and Raidas'?",
        "a": "The muted, earthy palette of browns, ochres, and creams avoids courtly luxury and conveys humility, simplicity, and inner spiritual peace."
      },
      {
        "q": "Which Mughal prince's spiritual outlook is associated with this painting?",
        "a": "Prince Dara Shukoh, who deeply admired both Hindu Bhakti saints and Muslim Sufis and promoted interfaith harmony."
      },
      {
        "q": "Mention two Mughal technical features still visible despite the humble subject.",
        "a": "Fine realistic portraiture/anatomy of the saints and the ornate golden-floral Mughal border (hashiya) framing the scene."
      }
    ]
  },
  {
    "id": 11,
    "chapterId": 3,
    "title": "Marriage Procession of Dara Shukoh",
    "artist": "Haji Madni",
    "school": "Mughal School",
    "subSchool": "Provincial Mughal (Oudh / Awadh, c. 1740–1750 CE)",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1740–1750 CE (Mid-18th Century, Provincial Mughal)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/11_marriage_procession_of_dara_shukoh.jpeg",
    "expectedFile": "assets/images/11_marriage_procession_of_dara_shukoh.jpeg",
    "theme": "Grand nocturnal royal wedding procession (Baraat) of Prince Dara Shukoh, eldest son of Emperor Shah Jahan.",
    "visualDescription": "This dazzling, crowded vertical miniature captures the night-time splendour of Prince Dara Shukoh's wedding procession. Dara Shukoh rides a decorated dark-brown horse near the centre wearing a golden brocade jama and pearl veil (sehra). Directly behind him rides Emperor Shah Jahan on a richly caparisoned steed, distinguished by a glowing green-and-gold halo around his head. On the left, royal nobles, horsemen, drummers on elephants, and ladies in howdahs accompany the baraat. On the right, the bride's party welcomes them with glowing candle-lanterns, torches, and a dancer in the foreground. Above, golden fireworks burst brilliantly across the dark night sky.",
    "hinglishNote": "Raat ka royal shaadi scene (Baraat)! Aasmaan mein golden fireworks, ghode par dulha Dara Shukoh (sehra pehne), unke peeche halo (prabhamandal) wale Shah Jahan, haathiyon par dhol-nagade aur haath mein candle-lanterns liye log = Haji Madni.",
    "characteristics": [
      "Dramatic night scene illuminated by bursting golden fireworks, torches, and handheld candle lanterns.",
      "Masterful handling of a vast crowd (dozens of individualized faces in profile and three-quarter view).",
      "Emperor Shah Jahan clearly identified by the luminous green halo behind his head.",
      "Opulent gold, brocade, elephants with royal kettledrums (naqqara), and decorative horses.",
      "Ornate floral border framed in wide gold leaf margins."
    ],
    "colourComposition": "Rich charcoal-black night sky and earthy brown ground provide dramatic contrast for glittering gold fireworks, white and pastel court robes, crimson-orange saddlecloths, and warm candlelight.",
    "importance": "A masterpiece of Provincial Mughal (Awadh/Oudh) painting by Haji Madni, documenting the pomp, music, architecture, and ceremonial grandeur of Mughal royal weddings.",
    "examFacts": [
      "Artist: Haji Madni.",
      "School / Sub-school: Provincial Mughal (Oudh / Awadh), c. 1740–1750 CE.",
      "Central figures: Prince Dara Shukoh (groom with sehra) and Emperor Shah Jahan (with halo).",
      "Key visual cue: Night-time fireworks, elephants with drums, candle-bearers, vast baraat crowd.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Marriage Procession of Dara Shukoh' and to which phase of Mughal art does it belong?",
        "a": "It was painted by Haji Madni around 1740–1750 CE and belongs to the Provincial Mughal (Awadh/Oudh) school."
      },
      {
        "q": "How can you identify Emperor Shah Jahan and Prince Dara Shukoh in the crowded composition?",
        "a": "Dara Shukoh rides in the centre on a brown horse wearing a golden brocade robe and pearl wedding veil (sehra), while Shah Jahan rides immediately behind him with a glowing green-gold halo around his head."
      },
      {
        "q": "How has the artist created a festive night-time atmosphere?",
        "a": "By contrasting a dark starry night sky with bursting golden fireworks, tall illuminated poles, handheld torches, and glowing candle-lanterns carried by attendants."
      },
      {
        "q": "Describe the two groups of people shown on the left and right sides of the painting.",
        "a": "On the left is the groom's royal baraat with nobles, horsemen, elephants carrying drummers and women; on the right is the bride's welcoming party holding lanterns, flowers, and music."
      },
      {
        "q": "What makes the crowd depiction in this painting artistically remarkable?",
        "a": "Despite depicting dozens of people, every figure has distinct attire, posture, and expressive facial features, arranged in clear perspective without visual confusion."
      }
    ]
  },
  {
    "id": 12,
    "chapterId": 4,
    "title": "Hazrat Nizamuddin Auliya and Amir Khusro",
    "artist": "Unknown",
    "school": "Deccan School",
    "subSchool": "Hyderabad",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1750–1770 CE (Mid-18th Century)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/12_hazrat_nizamuddin_auliya_and_amir_khusro.jpeg",
    "expectedFile": "assets/images/12_hazrat_nizamuddin_auliya_and_amir_khusro.jpeg",
    "theme": "Devotional Sufi dialogue between the revered saint Hazrat Nizamuddin Auliya and his devoted poet-musician disciple Amir Khusro.",
    "visualDescription": "This serene Hyderabad Deccan miniature shows the aged Sufi saint Hazrat Nizamuddin Auliya seated on the right on a woven yellow mat, wearing a flowing green robe, a green Sufi cap, and a radiant golden sun-like halo behind his white-bearded head. Opposite him on the left kneels his disciple Amir Khusro in a richly patterned yellow floral jama and turban, passionately playing a stringed musical instrument (tanpura/sitar-like lute) while gazing respectfully at his master. Between them lie a red-bound holy book, a brass incense/candle holder, and a small offering tray. Behind a low terrace railing, a neat row of blooming red flowers stands against a soft pale-blue sky.",
    "hinglishNote": "Hyderabad Deccan ki famous Sufi painting: Right side mein hare (green) kapde aur golden halo wale Hazrat Nizamuddin Auliya, left side mein peele floral kapde mein sitar/veena bajaate Amir Khusro, aur beech mein laal phoolon ki kyari.",
    "characteristics": [
      "Radiant golden halo with sun-rays framing Hazrat Nizamuddin Auliya's head.",
      "Rich Deccani textile patterns (Amir Khusro's floral yellow robe and pink sash).",
      "Peaceful, intimate spiritual atmosphere symbolizing Guru-Shishya (Pir-Murid) devotion.",
      "Symmetrical terrace composition with a neat row of red flowers in the middle ground.",
      "Soft pastel blue sky balancing the warm yellows, greens, and reds."
    ],
    "colourComposition": "Harmonious contrast of deep spiritual green (Nizamuddin's robe), warm golden-yellow (mat and Khusro's tunic), vibrant red accents (flowers, book, turban top), and tranquil sky blue.",
    "importance": "Celebrates the Sufi tradition of spiritual music (Qawwali/Sama) and Indo-Islamic cultural synthesis in India, rendered with the characteristic elegance of the Hyderabad Deccan school.",
    "examFacts": [
      "Artist: Unknown.",
      "School / Sub-school: Deccan School — Hyderabad.",
      "Period: Circa 1750–1770 CE (18th Century).",
      "Key objects between them: Red book, brass lamp/incense stand, and offering bowl.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Which school and sub-school does 'Hazrat Nizamuddin Auliya and Amir Khusro' belong to, and who is the artist?",
        "a": "It belongs to the Hyderabad sub-school of the Deccan School of Painting; the artist is Unknown."
      },
      {
        "q": "Describe the appearance and attire of Hazrat Nizamuddin Auliya in the painting.",
        "a": "He sits on the right with a calm white-bearded face, wearing a simple green robe and Sufi cap, with a glowing golden rayed halo behind his head signifying spiritual saintliness."
      },
      {
        "q": "How is Amir Khusro depicted in relation to his master?",
        "a": "Amir Khusro kneels respectfully on the left in a floral yellow robe and turban, playing a stringed instrument as an offering of devotional music to his Pir."
      },
      {
        "q": "What symbolic items are placed between the two figures?",
        "a": "A red-bound scripture/book, a brass two-pronged candle/incense holder, and a small white offering tray rest on the yellow mat between them."
      },
      {
        "q": "What Deccan artistic qualities are visible in this painting?",
        "a": "Rich floral costume patterns, balanced symmetrical composition, bright yet soothing colour harmony, and refined poetic serenity."
      }
    ]
  },
  {
    "id": 13,
    "chapterId": 4,
    "title": "Chand Bibi Playing Polo (Chaugan)",
    "artist": "Unknown",
    "school": "Deccan School",
    "subSchool": "Golconda",
    "medium": "Water colour on paper (Tempera technique)",
    "period": "Circa 1750 CE (Mid-18th Century)",
    "collection": "National Museum, New Delhi",
    "image": "assets/images/13_chand_bibi_playing_polo.jpeg",
    "expectedFile": "assets/images/13_chand_bibi_playing_polo.jpeg",
    "theme": "The courageous Deccan queen Chand Bibi playing polo (chaugan) with three royal companions on an undulating green field.",
    "visualDescription": "This vibrant Golconda miniature portrays Queen Chand Bibi (riding a white horse on the upper left) and three royal female companions riding yellow, black, and brown horses as they play a spirited match of polo on a vast rolling green mound. All four riders lean dynamically with long polo sticks aiming at a white ball in the centre. Below them in the foreground stands a female referee/attendant in purple attire directing the play with outstretched arms. At the very bottom lies a serene silvery-grey lotus pond dotted with white waterbirds (cranes/herons), while along the high curved horizon stand rocky hills, white domes, fortresses, and palaces under a deep blue sky with a golden moon/sun.",
    "hinglishNote": "Golconda (Deccan) ki polo painting: 4 ladies (white, yellow, black, brown horses par) + beech mein purple kapde wali referee + neeche lotus pond aur safed bagule (herons) + upar pahaadi par fort aur blue sky.",
    "characteristics": [
      "Four royal female riders on four differently coloured horses (white, yellow, black, brown).",
      "A standing referee/attendant figure in the lower centre directing the game.",
      "Lush rolling green hillside typical of Deccan landscape convention.",
      "Foreground water body filled with blooming pink lotuses and white wading birds.",
      "Distant rocky Deccan horizon with miniature forts, trees, and white architectural domes."
    ],
    "colourComposition": "Dominated by rich lush greens of the polo field and deep lapis-blue sky, accented by glowing costumes in red, yellow, gold, and purple, plus delicate silver-grey water and pink lotuses below.",
    "importance": "Honours Chand Bibi, the legendary warrior-queen of Bijapur and Ahmednagar, showcasing the Golconda school's blend of Persian rhythmic elegance, Mughal perspective, and Deccani richness.",
    "examFacts": [
      "Artist: Unknown.",
      "School / Sub-school: Deccan School — Golconda.",
      "Period: Circa 1750 CE (18th Century).",
      "Key distinction vs. Jodhpur 'Chaugan Players': 4 riders + 1 standing referee + lotus pond + distant fort horizon.",
      "Collection: National Museum, New Delhi."
    ],
    "questions": [
      {
        "q": "Identify the school, sub-school, and artist of 'Chand Bibi Playing Polo (Chaugan)'.",
        "a": "It belongs to the Golconda sub-school of the Deccan School of Painting; the artist is Unknown."
      },
      {
        "q": "Describe the arrangement of the polo players and the referee in this painting.",
        "a": "Four royal women on white, yellow, black, and brown horses converge on a central white polo ball, while a female attendant/referee in purple stands below with arms raised to direct the game."
      },
      {
        "q": "What natural and architectural details are shown in the foreground and background?",
        "a": "The foreground features a silvery lotus pond with pink lotuses and white waterbirds; the high background horizon shows rocky hills, trees, fortresses, and white-domed palaces beneath a blue sky."
      },
      {
        "q": "How is 'Chand Bibi Playing Polo' different from Dana's 'Chaugan Players'?",
        "a": "Golconda's painting shows 4 riders, a standing referee, a lotus pond, and a detailed fort-and-hill horizon, whereas Jodhpur's 'Chaugan Players' shows 6 riders on a flat green ground with no referee or pond."
      },
      {
        "q": "What historical figure is celebrated in this painting?",
        "a": "Chand Bibi, the brave and cultured 16th-century Deccan queen famous for her leadership and defence of Ahmednagar."
      }
    ]
  },
  {
    "id": 14,
    "chapterId": 5,
    "title": "Journey's End",
    "artist": "Abanindranath Tagore",
    "school": "Bengal School",
    "subSchool": "Bengal Revivalist (Wash Technique)",
    "medium": "Water colour on paper (Wash and Tempera technique)",
    "period": "1913 CE (Early 20th Century)",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/14_journeys_end.jpeg",
    "expectedFile": "assets/images/14_journeys_end.jpeg",
    "theme": "Poignant allegory of exhaustion, lifelong toil, and the final rest of life, symbolized through a heavily burdened desert camel collapsing at sunset.",
    "visualDescription": "Painted in Abanindranath Tagore's signature misty wash technique, this deeply moving horizontal artwork depicts a lone, overloaded camel collapsing onto the desert sands at the end of a gruelling day's journey. Its front legs are bent under its weight while its hind legs still struggle upright, its neck stretched forward in sheer exhaustion, mouth slightly open, and eyes half-closed in silent pain. A massive dark bundle of cargo remains strapped tightly to its back. The entire background glows in a haunting, atmospheric crimson-red and burnt-orange twilight, fading into sombre dark browns and purples along the ground.",
    "hinglishNote": "Abanindranath Tagore (Father of Bengal School) ki emotional masterpiece! Laal-orange sunset sky ke saamne bhaari samaan se lada thaka hua oont (camel) zameen par gir raha hai — zindagi ke safar ke ant (Journey's End) ka symbol.",
    "characteristics": [
      "Atmospheric Japanese-inspired wash technique combined with Indian tempera delicacy.",
      "Deep emotional pathos and poetic symbolism (human exhaustion and mortality).",
      "Minimalist composition focused entirely on the collapsing silhouette of the camel.",
      "Glowing crimson-red and terracotta sunset washes creating an aura of solemnity.",
      "Soft blurred contours rather than harsh outlines."
    ],
    "colourComposition": "Warm, smouldering shades of deep crimson, burnt sienna, and terracotta dominate the sky, descending into dark umber, sepia, and shadowy violet-grey beneath the camel's collapsing form.",
    "importance": "An iconic landmark of the Bengal School led by Abanindranath Tagore, proving that Indian nationalist art could achieve universal emotional depth without imitating European academic oil painting.",
    "examFacts": [
      "Artist: Abanindranath Tagore (Pioneer of the Bengal School).",
      "Year: 1913 CE.",
      "Technique: Water colour wash and tempera on paper.",
      "Symbolism: Endless human labour, suffering, and the final rest of life's journey.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Journey's End' and what technique was used?",
        "a": "It was painted by Abanindranath Tagore in 1913 CE using water colour in the wash and tempera technique on paper."
      },
      {
        "q": "What deeper symbolic meaning does the collapsing camel represent?",
        "a": "The overburdened, collapsing camel symbolizes relentless human toil, exploitation, fatigue, and the poignant conclusion of life's journey."
      },
      {
        "q": "Describe the posture and expression of the camel in 'Journey's End'.",
        "a": "Its forelegs fold weakly onto the ground while its hind legs still bear the heavy cargo; its stretched neck, half-closed eyes, and slightly open mouth express utter exhaustion and quiet endurance."
      },
      {
        "q": "How does the colour palette enhance the mood of 'Journey's End'?",
        "a": "The glowing crimson-orange twilight sky merging into dark earthy browns and shadows evokes dusk, sorrow, and the fading of life's energy."
      },
      {
        "q": "Where is 'Journey's End' preserved today?",
        "a": "It is in the collection of the National Gallery of Modern Art (NGMA), New Delhi."
      }
    ]
  },
  {
    "id": 15,
    "chapterId": 5,
    "title": "Shiv and Sati",
    "artist": "Nandalal Bose",
    "school": "Bengal School",
    "subSchool": "Bengal Revivalist (Wash Technique)",
    "medium": "Water colour on paper (Wash and Tempera technique)",
    "period": "1908 CE (Early 20th Century)",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/15_shiv_and_sati.jpg",
    "expectedFile": "assets/images/15_shiv_and_sati.jpg",
    "theme": "Mythological episode depicting Lord Shiva's profound grief as he cradles the lifeless/fainted body of his consort Sati in his lap.",
    "visualDescription": "Painted in monochrome sepia-brown wash tones, this deeply spiritual artwork shows a sorrowful Lord Shiva seated quietly, cradling the limp, lifeless body of Sati across his lap. Shiva's head is bowed tenderly toward her face, with a luminous light halo radiating behind his matted hair (jata) and crescent moon. His left hand gently supports her shoulder while his right hand rests near her body in quiet grief. Sati's delicate body, draped in a soft pale sari with ornaments, stretches horizontally across the foreground. Misty, smoky clouds and soft earth tones envelop the figures, creating a timeless, mournful atmosphere.",
    "hinglishNote": "Nandalal Bose ki famous monochromatic brown/sepia wash painting: Baithe hue Lord Shiva apni god (lap) mein behosh/dead Sati ko pakde hue hain, sir ke peeche light halo hai. (Note: Standing Shiva wali photo galat thi, asli painting mein Shiva baithe hain!)",
    "characteristics": [
      "Monochromatic sepia, ochre, and warm brown wash palette creating solemn grief.",
      "Graceful, rhythmic Ajanta-inspired linear curves and delicate modelling.",
      "Glowing soft halo behind Shiva's head emphasizing divinity amidst sorrow.",
      "Misty, ethereally diffused background without distracting architectural details.",
      "Poignant emotional restraint—grief expressed through posture rather than melodrama."
    ],
    "colourComposition": "Restrained tonal harmony of sepia, burnt umber, pale ochre, and soft cream highlights. The horizontal curve of Sati's body balances Shiva's vertical seated form in a serene pyramidal composition.",
    "importance": "Created when Nandalal Bose was a young disciple of Abanindranath Tagore, 'Shiv and Sati' won widespread acclaim and established Bose as a master of Indian mythological painting.",
    "examFacts": [
      "Artist: Nandalal Bose (disciple of Abanindranath Tagore).",
      "Year: 1908 CE.",
      "Medium/Technique: Water colour wash and tempera on paper (monochromatic brown tones).",
      "Key composition: Seated Shiva holding lifeless Sati in his lap with a glowing halo.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Shiv and Sati' and in which year?",
        "a": "It was painted by Nandalal Bose in 1908 CE."
      },
      {
        "q": "Describe the central pose and emotional mood of 'Shiv and Sati'.",
        "a": "Lord Shiva sits quietly with bowed head, cradling the limp body of Sati across his lap, conveying deep, restrained grief and divine tenderness."
      },
      {
        "q": "What colour scheme did Nandalal Bose choose for 'Shiv and Sati', and why?",
        "a": "He used a monochromatic palette of warm browns, sepia, and soft ochre to create a solemn, tragic, and meditative atmosphere."
      },
      {
        "q": "Which classical Indian art tradition inspired Nandalal Bose's flowing linework in this painting?",
        "a": "The graceful linear rhythm and expressive gestures of the classical Ajanta murals."
      },
      {
        "q": "Where is 'Shiv and Sati' housed?",
        "a": "It is housed in the National Gallery of Modern Art (NGMA), New Delhi."
      }
    ],
    "imageNotice": "IMAGE AUDIT WARNING: This uploaded photo is a black-and-white standing Shiva & Parvati illustration, NOT Nandalal Bose's 1908 sepia-brown wash painting of seated Shiva cradling Sati. Replace assets/images/15_shiv_and_sati.jpg with the exact NCERT reproduction."
  },
  {
    "id": 16,
    "chapterId": 5,
    "title": "Radhika",
    "artist": "M.A.R. Chughtai",
    "school": "Bengal School",
    "subSchool": "Bengal School (Indo-Persian Wash Style)",
    "medium": "Water colour on paper (Wash and Tempera technique)",
    "period": "Circa 1940 CE",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/16_radhika.jpeg",
    "expectedFile": "assets/images/16_radhika.jpeg",
    "theme": "Poetic, romanticized portrayal of Radhika stepping gracefully in quiet shyness and devotion beside a glowing traditional oil lamp.",
    "visualDescription": "Painted by Mohammad Abdur Rahman (M.A.R.) Chughtai, this lyrical vertical artwork depicts Radhika in delicate profile, standing with her head gently bowed and eyes downcast in bashful grace. She wears a glowing red-orange blouse (choli), a flowing pale-yellow sari draped softly over a deep indigo-blue pleated lehenga, and intricate pearl and gold jewellery. Both her slender hands hold blooming pink lotuses—one raised delicately near her face and the other hanging gracefully at her side with a tiny honeybee hovering over the petals. To her left stands an ornate Mughal-style standing brass oil lamp (diya) emitting a warm amber glow and delicate curling wisps of smoke into the shadowy brown-ochre background.",
    "hinglishNote": "M.A.R. Chughtai ki ultra-graceful painting: Sharmeeli Radhika (red blouse, yellow sari, blue lehenga), dono haathon mein pink kamal (lotus), aur left side mein jalte hue lamp se uthta hua dhuwaan (smoke) + warm golden glow.",
    "characteristics": [
      "Exquisite rhythmic, calligraphic linework blending Bengal wash with Indo-Persian miniature elegance.",
      "Dreamy golden-amber illumination radiating from the standing oil lamp.",
      "Delicate curling smoke lines rising from the lamp flame.",
      "Graceful S-curve posture, long flowing black hair, and shy downcast eyes.",
      "Symbolic pink lotuses with a tiny bee representing purity and romantic longing."
    ],
    "colourComposition": "Warm, luminous harmonies of golden yellow, vermilion red, soft pink, and glowing amber light, beautifully anchored by the cool indigo-blue lehenga and velvety dark-brown background washes.",
    "importance": "A celebrated example of how M.A.R. Chughtai fused the Bengal School wash technique with Mughal/Persian poetic refinement to create an unforgettable lyrical masterpiece.",
    "examFacts": [
      "Artist: M.A.R. Chughtai (Mohammad Abdur Rahman Chughtai).",
      "School: Bengal School (Wash and Tempera technique).",
      "Key visual cues: Ornate standing oil lamp with smoke, pink lotuses in both hands, red blouse + yellow sari + blue lehenga.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Radhika' and which school of art does it represent?",
        "a": "It was painted by M.A.R. Chughtai (Mohammad Abdur Rahman Chughtai) and represents the Bengal School of Painting."
      },
      {
        "q": "Describe the costume and posture of Radhika in Chughtai's painting.",
        "a": "Radhika stands in a graceful, slightly bent posture with downcast eyes, wearing a red choli, a translucent yellow sari, a deep blue lehenga, and delicate jewellery."
      },
      {
        "q": "What is the artistic significance of the oil lamp on the left side of the painting?",
        "a": "The ornate standing brass lamp serves as the warm light source illuminating Radhika's figure, while its slender curling wisps of smoke add rhythm and poetic mysticism."
      },
      {
        "q": "What objects is Radhika holding in her hands?",
        "a": "She holds delicate pink lotus flowers in both hands—one raised near her face and the other held gracefully below with a tiny bee perched on it."
      },
      {
        "q": "Which stylistic traditions did M.A.R. Chughtai blend in 'Radhika'?",
        "a": "He blended the misty Bengal School wash technique with the calligraphic elegance and romantic refinement of Persian and Mughal miniature painting."
      }
    ]
  },
  {
    "id": 17,
    "chapterId": 5,
    "title": "Meghdoot",
    "artist": "Ram Gopal Vijaivargiya",
    "school": "Bengal School",
    "subSchool": "Bengal School (Jaipur/Rajasthan Wash Tradition)",
    "medium": "Water colour on paper (Wash and Tempera technique)",
    "period": "Circa 1940s (Mid-20th Century)",
    "collection": "Lalit Kala Akademi / Maharaja Sawai Man Singh II Museum (series across collections)",
    "image": "assets/images/17_meghdoot.jpeg",
    "expectedFile": "assets/images/17_meghdoot.jpeg",
    "theme": "Inspired by Kalidasa's Sanskrit classic 'Meghaduta', depicting the exiled Yaksha sending a message of love to his wife through a monsoon cloud.",
    "visualDescription": "Painted in the luminous wash technique of the Bengal School, Ram Gopal Vijaivargiya's 'Meghdoot' illustrates the romantic pathos of Kalidasa's famous poem. The youthful, graceful Yaksha stands atop craggy ochre-brown rocky peaks of Ramagiri, wearing a flowing white dhoti, delicate golden ornaments, and a billowing saffron-orange scarf (uttariva) that sweeps dramatically in the monsoon breeze. With poised, expressive hands, he gestures tenderly toward billowing white-and-blue monsoon clouds rising against a deep cobalt-blue sky, entrusting his message of longing to the cloud messenger.",
    "hinglishNote": "Kalidasa ke 'Meghaduta' par based painting! Deep blue sky aur safed baadalon (clouds) ke saamne pahaad ki choti par khada Yaksha (white dhoti + udta hua orange dupatta) baadal ko apna sandesh bhej raha hai = Ram Gopal Vijaivargiya.",
    "characteristics": [
      "Inspired by Kalidasa's lyrical Sanskrit poem 'Meghaduta' (The Cloud Messenger).",
      "Graceful, rhythmic, Ajanta-like flowing anatomy and expressive hand gestures (mudras).",
      "Soft misty wash transitions in the swirling clouds and rocky mountain peaks.",
      "Dynamic diagonal sweep of the orange scarf conveying wind and emotional longing.",
      "Vibrant deep-blue sky creating romantic poetic depth."
    ],
    "colourComposition": "Cool deep cobalt blue of the sky and soft silvery-white clouds contrast dramatically with the warm golden-ochre rocky peaks and the glowing saffron-orange flowing scarf.",
    "importance": "Ram Gopal Vijaivargiya (Padma Shri awardee) carried the Bengal School wash aesthetic into Rajasthan, creating one of the most celebrated illustrated series on Kalidasa's Meghaduta.",
    "examFacts": [
      "Artist: Ram Gopal Vijaivargiya.",
      "School: Bengal School (Wash and Tempera on paper).",
      "Literary source: Kalidasa's Sanskrit poem 'Meghaduta'.",
      "Note: Vijaivargiya painted a series of Meghdoot works (another well-known version shows Yaksha and Yakshini flying amidst clouds).",
      "Key visual cue: Yaksha standing on rocks addressing monsoon clouds against a blue sky."
    ],
    "questions": [
      {
        "q": "Who painted 'Meghdoot' and which Sanskrit literary work inspired it?",
        "a": "It was painted by Ram Gopal Vijaivargiya and is inspired by Kalidasa's famous Sanskrit poem 'Meghaduta' (The Cloud Messenger)."
      },
      {
        "q": "What story is depicted in 'Meghdoot'?",
        "a": "It depicts the exiled Yaksha standing on Mount Ramagiri, pleading with a passing monsoon cloud to carry a message of love and longing to his separated wife in Alaka."
      },
      {
        "q": "Describe the figure and attire of the Yaksha in this painting.",
        "a": "The Yaksha is shown with graceful, rhythmic proportions, wearing a white dhoti, delicate jewellery, and a flowing saffron-orange scarf billowing in the wind."
      },
      {
        "q": "How has the artist painted the sky and clouds to match the mood of the poem?",
        "a": "Using the soft wash technique, he renders billowing white clouds rising against a deep cobalt-blue sky, creating a dreamy, romantic monsoon atmosphere."
      },
      {
        "q": "Which school of Indian art does Ram Gopal Vijaivargiya's 'Meghdoot' belong to?",
        "a": "It belongs to the Bengal School of Painting, utilizing water colour in the wash and tempera technique."
      }
    ]
  },
  {
    "id": 18,
    "chapterId": 6,
    "title": "Rama Vanquishing the Pride of the Ocean",
    "artist": "Raja Ravi Varma",
    "school": "Modern Indian Paintings",
    "subSchool": "Academic Realism (Company / European Oil Style)",
    "medium": "Oil on canvas",
    "period": "Circa 1890s (Late 19th Century)",
    "collection": "Sri Chitra Art Gallery, Thiruvananthapuram, Kerala",
    "image": "assets/images/18_rama_vanquishing_pride_of_ocean.jpeg",
    "expectedFile": "assets/images/18_rama_vanquishing_pride_of_ocean.jpeg",
    "theme": "Dramatic episode from Valmiki's Ramayana (Yuddha Kanda) where an angered Lord Rama prepares to shoot an arrow to dry up the ocean, forcing Varuna (the Sea God) to appear and plead for mercy.",
    "visualDescription": "Painted in European academic oil realism, this dramatic horizontal composition shows a heroic, muscular Lord Rama standing firmly on dark coastal rocks on the left, dressed in a billowing white dhoti with his hair tied in an ascetic topknot. Drawing his bow and gripping a fiery arrow, his posture radiates controlled fury and determination. Across the churning, white-foaming turquoise waves on the right, Varuna (the Ocean God wearing a golden crown and pink attire) rises urgently from the sea with his outstretched hand begging Rama to stop, accompanied by two female sea-consorts carrying offerings of flowers and a golden vessel.",
    "hinglishNote": "Raja Ravi Varma (Father of Modern Indian Art) ki iconic Oil on Canvas painting! Left mein chattan par khade angry Lord Rama dhanush-baan taane hue, right mein samundar ki lehron se haath jodkar maafi maangte Samudra Dev (Varuna).",
    "characteristics": [
      "Mastery of European academic oil painting—realistic human anatomy, chiaroscuro (light and shadow), and perspective.",
      "Dynamic movement captured in foaming ocean waves, billowing dhoti, and windswept hair.",
      "Theatrical, cinematic storytelling bringing Indian mythology to lifelike realism.",
      "Strong compositional contrast between Rama's stable heroic stance on solid rock and Varuna's agitated emergence from turbulent waves.",
      "Naturalistic atmospheric sky with distant lightning/stormy clouds."
    ],
    "colourComposition": "Cool sea-greens, turquoise, and frothy whites of the surging ocean contrast against warm sunlit skin tones, earthy coastal rocks, Rama's bright white dhoti, and Varuna's vibrant coral-pink robes and gold crown.",
    "importance": "Raja Ravi Varma revolutionized Indian art by fusing Western oil-painting realism with Indian mythological themes, creating visual archetypes of Hindu gods and heroes that shaped modern Indian visual culture.",
    "examFacts": [
      "Artist: Raja Ravi Varma (from Kilimanoor, Travancore/Kerala).",
      "Medium: Oil on canvas (first Indian master to popularize European oil technique for Indian epics).",
      "Epic source: Valmiki's Ramayana (Rama seeking passage across the ocean to Lanka).",
      "Collection: Sri Chitra Art Gallery, Thiruvananthapuram.",
      "Key visual cue: Realistic oil waves, Rama with bow on coastal rocks, Varuna emerging with consorts."
    ],
    "questions": [
      {
        "q": "Who painted 'Rama Vanquishing the Pride of the Ocean' and what medium did he use?",
        "a": "It was painted by Raja Ravi Varma using oil on canvas."
      },
      {
        "q": "Narrate the Ramayana episode depicted in this painting.",
        "a": "When the Ocean God (Varuna) ignored Rama's three-day prayer for safe passage to Lanka, an angered Rama prepared to dry up the sea with his bow and arrow, compelling Varuna and his consorts to emerge and plead for forgiveness."
      },
      {
        "q": "How did Raja Ravi Varma apply European academic realism to this Indian theme?",
        "a": "He used realistic human anatomy, oil-paint shading (chiaroscuro), natural perspective, lifelike foaming waves, and dramatic theatrical lighting."
      },
      {
        "q": "Describe the contrast between the left and right sides of the composition.",
        "a": "The left side shows Rama standing tall, grounded, and resolute on solid coastal rock, while the right side shows dynamic, chaotic waves from which Varuna and his attendants emerge in submission."
      },
      {
        "q": "Where is this painting preserved?",
        "a": "It is housed in the Sri Chitra Art Gallery, Thiruvananthapuram, Kerala."
      }
    ]
  },
  {
    "id": 19,
    "chapterId": 6,
    "title": "Mother and Child",
    "artist": "Jamini Roy",
    "school": "Modern Indian Paintings",
    "subSchool": "Modern Folk Revival (Kalighat Patua Style)",
    "medium": "Water colour / Tempera on paper (or cloth/board; NCERT notes Water colour / Tempera)",
    "period": "Circa 1930s–1940s",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/19_mother_and_child.jpeg",
    "expectedFile": "assets/images/19_mother_and_child.jpeg",
    "theme": "Celebration of universal maternal love and simplicity, rendered in the bold, rhythmic idiom of Bengal's Kalighat folk art (Patachitra).",
    "visualDescription": "Rejecting Western academic illusionism, Jamini Roy draws directly from rural Bengal's Kalighat Patua folk tradition. This vertical tempera painting portrays a serene Indian mother holding her young child tenderly in her lap. She wears a rich indigo-blue sari decorated with bold white-and-ochre dotted borders that frame both figures in a protective oval curve. Both mother and child have simplified, flat yellow-ochre/earthy faces with huge, sweeping almond-shaped eyes, bold rhythmic black outlines, and minimal decorative jewellery. The child playfully holds a small red-and-white rattle while resting securely against his mother.",
    "hinglishNote": "Jamini Roy = Bengal Folk Art (Kalighat Patua) style! Bold black outlines, badi-badi almond-shaped aankhein, flat primary/earthy colours (deep blue sari with dotted border, ochre faces), aur god mein bachcha (rattle pakde hue).",
    "characteristics": [
      "Bold, sweeping, confident black outlines inspired by Kalighat Patua scroll paintings.",
      "Flat, two-dimensional decorative colour fields with no Western shading or perspective.",
      "Large, stylized, elongated almond-shaped eyes and simplified geometric facial features.",
      "Indigenous, earthy, handmade tempera pigments (indigo blue, Indian red, yellow ochre, lamp black, white).",
      "Rhythmic dotted borders creating a warm, protective aura around mother and child."
    ],
    "colourComposition": "Limited, striking folk palette of deep indigo blue, terracotta brown background, warm yellow ochre, lamp black, and crisp white dots—achieving monumentality through simplicity.",
    "importance": "Jamini Roy (Padma Bhushan awardee) pioneered an authentically Indian modern idiom rooted in rural folk traditions, making art accessible, soulful, and proudly indigenous.",
    "examFacts": [
      "Artist: Jamini Roy.",
      "Style inspiration: Kalighat Patua folk art and rural Bengal terracotta/scroll traditions.",
      "Medium: Tempera / Water colour using natural earthy pigments.",
      "Signature visual clues: Bold black outlines, huge stylized almond eyes, flat colours, Bengali signature at bottom-right.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Mother and Child' and which folk art tradition inspired its style?",
        "a": "It was painted by Jamini Roy, deeply inspired by Bengal's traditional Kalighat Patua (Patachitra) folk art."
      },
      {
        "q": "List four prominent stylistic characteristics of Jamini Roy's 'Mother and Child'.",
        "a": "Bold sweeping black outlines, flat unshaded colours, huge stylized almond-shaped eyes, and decorative dotted sari borders."
      },
      {
        "q": "Why did Jamini Roy move away from Western academic oil painting?",
        "a": "He felt European academic realism was alien to Indian sensibility and sought a pure, simple, indigenous visual language rooted in rural Indian folk art."
      },
      {
        "q": "Describe the colour palette and pigments used by Jamini Roy.",
        "a": "He used a restricted, earthy palette of indigo blue, terracotta brown, yellow ochre, white, and black, often prepared from natural indigenous tempera pigments."
      },
      {
        "q": "How is the emotional bond between mother and child visually conveyed in this painting?",
        "a": "The sweeping curved border of the mother's blue sari wraps around both figures like a protective cocoon, expressing warmth, security, and unconditional maternal love."
      }
    ]
  },
  {
    "id": 20,
    "chapterId": 6,
    "title": "Haldi Grinders",
    "artist": "Amrita Sher-Gil",
    "school": "Modern Indian Paintings",
    "subSchool": "Modern Indian Expressionism / Post-Impressionism",
    "medium": "Oil on canvas",
    "period": "1940 CE",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/20_haldi_grinders.jpeg",
    "expectedFile": "assets/images/20_haldi_grinders.jpeg",
    "theme": "Intimate, dignified portrayal of rural Indian women engaged in the daily domestic chore of grinding turmeric (haldi) on a stone mill (chakki).",
    "visualDescription": "Painted in 1940 shortly before her untimely passing, Amrita Sher-Gil's 'Haldi Grinders' captures a quiet rural courtyard framed symmetrically by two dark-green tree trunks in the foreground. Seated in the middle ground are two veiled rural women—one draped in a vivid lime-green veil and red sari, the other completely shrouded in luminous off-white—turning a heavy circular stone grinder (chakki) together to grind turmeric. A young dark-skinned girl in a bright red skirt sits facing away in the foreground, while a fourth dark-robed figure peeks shyly from behind the left tree trunk. Rich, flat blocks of glowing colour and solemn, simplified forms evoke quiet rural endurance.",
    "hinglishNote": "Amrita Sher-Gil ki iconic 1940 Oil on Canvas painting! Do dark-green pedon ke tanon (tree trunks) ke beech baithi gaon ki auratein (green, red aur white saadi mein) stone chakki par haldi pees rahi hain.",
    "characteristics": [
      "Bold, simplified, flat geometric colour planes inspired by both Gauguin/Post-Impressionism and Indian miniatures (Pahari/Ajanta).",
      "Framing device: Two dark-green tree trunks divide the foreground like a natural stage curtain.",
      "Faceless/veiled female figures emphasizing collective rural womanhood rather than individual portraits.",
      "Warm earthy reds, glowing whites, and vivid greens creating rich tonal depth.",
      "Quiet, melancholic yet dignified tribute to everyday Indian rural life."
    ],
    "colourComposition": "Deep mossy greens of the trees and terracotta-red earth frame high-contrast focal shapes of bright lime green, crimson red, warm golden-ochre turmeric/grinder, and radiant ivory-white drapery.",
    "importance": "Amrita Sher-Gil is celebrated as a pioneer of modern Indian art who bridged European modernist oil painting with deep empathy for the quiet beauty and dignity of rural India.",
    "examFacts": [
      "Artist: Amrita Sher-Gil (Indo-Hungarian pioneer of Modern Indian Art).",
      "Year: 1940 CE.",
      "Medium: Oil on canvas.",
      "Key visual cue: Veiled women grinding turmeric on a stone chakki framed between two green tree trunks.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who painted 'Haldi Grinders', in which year, and in what medium?",
        "a": "It was painted by Amrita Sher-Gil in 1940 CE using oil on canvas."
      },
      {
        "q": "Describe the composition and framing technique used in 'Haldi Grinders'.",
        "a": "Two dark-green tree trunks in the foreground frame the central scene of two veiled women grinding turmeric on a stone mill, with a young girl in red seated in front and another figure peeking from the left."
      },
      {
        "q": "What artistic influences are blended in Amrita Sher-Gil's 'Haldi Grinders'?",
        "a": "She fused European Post-Impressionist/modernist flat colour planes (like Gauguin) with the rich colour harmony and rhythmic simplicity of Indian miniature and Ajanta art."
      },
      {
        "q": "Why are the women's faces largely hidden or simplified in 'Haldi Grinders'?",
        "a": "By veiling and simplifying the faces, Sher-Gil shifts focus from individual portraiture to the universal quiet dignity, labour, and rhythm of rural Indian women."
      },
      {
        "q": "Where is 'Haldi Grinders' currently housed?",
        "a": "It is housed in the National Gallery of Modern Art (NGMA), New Delhi."
      }
    ]
  },
  {
    "id": 21,
    "chapterId": 6,
    "title": "Mother Teresa",
    "artist": "M.F. Husain",
    "school": "Modern Indian Paintings",
    "subSchool": "Progressive Artists' Group (Modern Expressionism / Cubism)",
    "medium": "Oil and Acrylic on canvas",
    "period": "Circa 1979–1980 (Series painted 1979–1997)",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi (series across NGMA & private collections)",
    "image": "assets/images/21_mother_teresa.jpeg",
    "expectedFile": "assets/images/21_mother_teresa.jpeg",
    "theme": "Tribute to Saint Mother Teresa's boundless compassion, maternal care, and shelter for the poor, orphaned, and suffering.",
    "visualDescription": "Painted in Maqbool Fida Husain's bold, expressive modernist idiom, this painting from his celebrated 'Mother Teresa' series portrays her iconic, instantly recognizable white sari with blue stripes, deliberately leaving her face dark and featureless so she symbolizes universal motherhood rather than a single portrait. Sweeping, angular brushstrokes form the protective folds of her white sari as helpless children cling to her for shelter and comfort. Bold earthy reds, browns, and dark greens in the background contrast sharply with the radiant white drapery, while vivid expressive strokes convey warmth, urgency, and humanity.",
    "hinglishNote": "M.F. Husain ki famous 'Mother Teresa' series! Unhone jaan-boojh kar Mother Teresa ka chehra nahi banaya (faceless/dark void), sirf unki iconic white sari with blue border se pehchan dikhayi — taaki wo universal 'Maa' (motherhood) ka symbol lagein.",
    "characteristics": [
      "Iconic white sari with blue border immediately identifies Mother Teresa without needing facial features.",
      "Deliberately faceless dark silhouette representing universal motherhood and selfless service.",
      "Bold, vigorous modernist brushwork with cubist/expressionist flat geometric planes.",
      "Strong emotional warmth conveyed through protective folds cradling vulnerable children/figures.",
      "Signed boldly 'Husain' in his distinctive calligraphic style."
    ],
    "colourComposition": "High-contrast palette featuring luminous white drapery striped with cool sky-blue borders, set dramatically against warm terracotta reds, deep umber shadows, and rich emerald green.",
    "importance": "M.F. Husain (founding member of the Progressive Artists' Group) created the Mother Teresa series as an enduring humanist tribute to compassion, blending European modernism with deeply Indian emotional resonance.",
    "examFacts": [
      "Artist: M.F. Husain (Maqbool Fida Husain).",
      "Medium: Oil and Acrylic on canvas.",
      "Signature feature: Faceless figure in a white sari with blue stripes symbolizing universal motherhood.",
      "CBSE note: NCERT specifically discusses the horizontal triptych/panel composition at NGMA (1979–80) where the faceless Mother Teresa comforts a sick man and orphan; this uploaded image is another authentic painting from Husain's Mother Teresa series.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi (prescribed work)."
    ],
    "questions": [
      {
        "q": "Who painted 'Mother Teresa' and what medium was used?",
        "a": "It was painted by M.F. Husain (Maqbool Fida Husain) in oil and acrylic on canvas."
      },
      {
        "q": "Why did M.F. Husain leave Mother Teresa's face blank/dark in his paintings?",
        "a": "He intentionally left her face featureless so that she transcends an individual portrait and becomes a universal symbol of motherhood, compassion, and selfless love."
      },
      {
        "q": "How does the viewer immediately recognize Mother Teresa despite the absence of facial features?",
        "a": "Through the iconic flowing folds of her white sari edged with blue stripes, which became the global emblem of her Missionaries of Charity."
      },
      {
        "q": "Describe the brushwork and stylistic approach of M.F. Husain in this artwork.",
        "a": "Husain uses bold, energetic outlines, flat angular planes influenced by Cubism and Expressionism, and high-contrast colour blocks to convey intense human empathy."
      },
      {
        "q": "What humanist message does M.F. Husain convey through his 'Mother Teresa' series?",
        "a": "It celebrates unconditional care, shelter, and dignity for the poorest, orphaned, and suffering members of society."
      }
    ],
    "imageNotice": "IMAGE NOTE [Supplementary]: This is an authentic painting from M.F. Husain's Mother Teresa series, though NCERT reproduces the horizontal 1979–80 NGMA triptych composition."
  },
  {
    "id": 22,
    "chapterId": 7,
    "title": "Children",
    "artist": "Somnath Hore",
    "school": "Graphic Prints",
    "subSchool": "Modern Indian Printmaking (Intaglio / Etching with Aquatint)",
    "medium": "Etching with Aquatint on paper",
    "period": "1958 CE",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/22_children.jpg",
    "expectedFile": "assets/images/22_children.jpg",
    "theme": "Harrowing social protest against hunger, poverty, and the devastating human cost of the 1943 Bengal Famine.",
    "visualDescription": "Created by master printmaker Somnath Hore, this haunting monochrome etching-with-aquatint depicts five skeletal, severely malnourished figures—four emaciated children huddled tightly around a grief-stricken mother figure. Their oversized heads, huge hollow staring eyes, bloated bellies, and starkly protruding ribcages are carved with raw, jagged linear intensity. Their thin limbs cling together in a tight, claustrophobic vertical cluster against a textured, acidic dark-and-grey background, forcing the viewer to confront the unbearable reality of famine and human suffering.",
    "hinglishNote": "Somnath Hore (Bengal Famine ke eyewitness) ka heart-wrenching Etching with Aquatint print: 5 bhukhe-kamzor (skeletal) bachche aur maa, ubhri hui pasliyan (ribcages), badi-badi khali aankhein — poverty aur famine par teekha protest. (Note: ZIP mein Somnath Hore ka doosra woodcut print tha, 'Children' missing hai!)",
    "characteristics": [
      "Raw, expressive, distorted skeletal anatomy—protruding ribs, swollen bellies, and huge hollow eyes.",
      "Monochrome black-and-white tones with gritty acid-bitten aquatint textures.",
      "Tightly packed linear figures conveying vulnerability, fear, and silent endurance.",
      "Deeply rooted in Somnath Hore's first-hand memories of the 1943 Bengal Famine.",
      "No decorative beauty—art used directly as a conscience-awakening social statement."
    ],
    "colourComposition": "Stark monochromatic black, charcoal grey, and raw paper-white tones create harsh, unflinching contrast that intensifies the tragic mood.",
    "importance": "A landmark of socially conscious modern Indian printmaking, demonstrating how Somnath Hore transformed personal trauma from the Bengal Famine into powerful universal 'wounds' on paper.",
    "examFacts": [
      "Artist: Somnath Hore.",
      "Year: 1958 CE.",
      "Medium/Technique: Etching with Aquatint on paper (Graphic Print).",
      "Historical trigger: 1943 Bengal Famine and acute post-war poverty.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who created the graphic print 'Children', in which year, and using what technique?",
        "a": "It was created by Somnath Hore in 1958 CE using the etching with aquatint technique on paper."
      },
      {
        "q": "What historical tragedy deeply influenced Somnath Hore's 'Children'?",
        "a": "The devastating 1943 Bengal Famine, which Somnath Hore witnessed first-hand as a young artist."
      },
      {
        "q": "How are the human figures distorted in 'Children' to convey suffering?",
        "a": "The figures have skeletal bodies with sharply visible ribcages, thin stick-like limbs, swollen stomachs, oversized heads, and huge hollow staring eyes."
      },
      {
        "q": "Why is the monochrome etching-and-aquatint medium especially effective for this theme?",
        "a": "The stark black-and-white contrasts and raw, acid-etched textures evoke scars, hunger, and bleakness far more powerfully than bright colours would."
      },
      {
        "q": "Where is the print 'Children' preserved?",
        "a": "It is in the collection of the National Gallery of Modern Art (NGMA), New Delhi."
      }
    ],
    "imageNotice": "IMAGE AUDIT WARNING: This uploaded photo is a different Somnath Hore woodcut (peasants with megaphone & flag), NOT his 1958 etching-with-aquatint \"Children\" (5 skeletal famine-stricken figures). Replace assets/images/22_children.jpg with the exact NCERT reproduction."
  },
  {
    "id": 23,
    "chapterId": 7,
    "title": "Devi",
    "artist": "Jyoti Bhatt",
    "school": "Graphic Prints",
    "subSchool": "Baroda School (Modern Printmaking — Intaglio / Etching)",
    "medium": "Etching (Intaglio print on paper)",
    "period": "1970 CE",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/23_devi.jpeg",
    "expectedFile": "assets/images/23_devi.jpeg",
    "theme": "Modern printmaking synthesis of traditional Indian Tantric symbolism, Kundalini Shakti (divine feminine energy), and rural folk motifs.",
    "visualDescription": "Created by Baroda master printmaker Jyoti Bhatt, 'Devi' is a striking vertical etching blending traditional folk art with modern graphic design. At the top sits a stylized, frontal iconic face of the Goddess (Devi) with large hypnotic black-centred eyes, floral patterns on her cheeks, circular ear ornaments, and a single vivid crimson-red bindi glowing on her forehead. Flowing downward from her head is a continuous, intricately textured brown-ochre coiled serpent form symbolizing Kundalini energy. Enclosed inside the two central dark circular coils are finely etched folk figures (male and female/lovers), while two small tablet-like motifs flanking her head bear inscribed Devanagari and English words like 'Pseudo Tantrik Kundalini Devi' and 'Ram Ram'.",
    "hinglishNote": "Jyoti Bhatt ka iconic Etching print: Upar Devi ka stylized chehra aur bright red bindi, neeche saanp (Kundalini serpent) jaisi ghumavdaar brown coils, beech mein 2 black circles aur sides mein chhote-chhote Tantric/folk text pills!",
    "characteristics": [
      "Symmetrical, iconic frontal portrait of Devi crowned by a single glowing red bindi.",
      "Flowing coiled Kundalini serpent body rendered in deeply textured earthy brown intaglio lines.",
      "Two circular black medallions inside the coils housing miniature folk-style human figures.",
      "Playful integration of calligraphy/inscriptions ('Pseudo Tantrik Kundalini', 'Devi', 'Ram Ram') on flanking motifs.",
      "Brilliant fusion of Gujarat folk art, Tantric iconography, and contemporary Baroda printmaking."
    ],
    "colourComposition": "Clean white paper ground highlights crisp black etching lines, rich textured earthy-brown serpent coils, and a single dramatic accent of vermilion red in the forehead bindi.",
    "importance": "Demonstrates Jyoti Bhatt's pioneering role in the Baroda art movement, reviving indigenous Indian folk and Tantric visual vocabularies within cutting-edge modern printmaking.",
    "examFacts": [
      "Artist: Jyoti Bhatt (Padma Shri awardee, Baroda School).",
      "Year: 1970 CE.",
      "Medium/Technique: Etching (Intaglio print on paper).",
      "Key symbols: Devi's face with red bindi + coiled Kundalini serpent + folk floral motifs + inscriptions.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who created the graphic print 'Devi', in which year, and what is its medium?",
        "a": "It was created by Jyoti Bhatt in 1970 CE using the etching (intaglio) technique on paper."
      },
      {
        "q": "What traditional Indian concepts are symbolized in Jyoti Bhatt's 'Devi'?",
        "a": "It combines the worship of the Mother Goddess (Shakti/Devi), Tantric Kundalini serpent energy, and decorative rural folk motifs."
      },
      {
        "q": "Describe the visual features of the Goddess's face in 'Devi'.",
        "a": "She is shown frontally with large wide-open eyes, decorative floral motifs on her cheeks, circular earrings, and a bright red bindi at the centre of her forehead."
      },
      {
        "q": "What is depicted inside the coiled serpent-like lower section of 'Devi'?",
        "a": "Inside the deeply textured brown coils are two black circular medallions containing finely etched folk-style male and female figures, symbolizing cosmic union and fertility."
      },
      {
        "q": "How does Jyoti Bhatt use colour sparingly yet powerfully in 'Devi'?",
        "a": "Against a predominantly black, white, and earthy-brown etched print, he places a single vibrant red bindi on Devi's forehead that immediately anchors the viewer's gaze."
      }
    ]
  },
  {
    "id": 24,
    "chapterId": 7,
    "title": "Of Walls",
    "artist": "Anupam Sud",
    "school": "Graphic Prints",
    "subSchool": "Modern Indian Printmaking (Group 8 — Lithograph / Etching)",
    "medium": "Lithograph on paper (CBSE/NCERT syllabus) [Supplementary: museum records also cite Etching/Aquatint]",
    "period": "1982 CE",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/24_of_walls.jpeg",
    "expectedFile": "assets/images/24_of_walls.jpeg",
    "theme": "Poignant feminist commentary on widowhood, loneliness, social marginalization, and the silent emotional walls surrounding Indian women.",
    "visualDescription": "Created by celebrated printmaker Anupam Sud, 'Of Walls' is an intensely atmospheric monochrome print set against a weathered brick wall covered with faded white folk drawings (stick figures, triangular motifs, and decorative arches along the top). Seated alone on a stone pavement on the left is a woman wrapped in a coarse white sari pulled over her head; her face is completely swallowed in pitch-black shadow, symbolizing lost identity and silent grief. In the stark lower-right foreground, only the bare lower legs of a reclining male figure enter the frame, emphasizing emotional distance, abandonment, or the memory of a lost companion.",
    "hinglishNote": "Anupam Sud ka powerful monochrome print: Eenton ki deewar (brick wall) par folk drawings, left side mein safed saadi mein akeli baithi aurat jiska chehra bilkul kala (faceless void) hai, aur bottom-right mein kisi aadmi ke sirf pair dikh rahe hain — widowhood aur loneliness ka symbol!",
    "characteristics": [
      "Faceless, dark-void face of the seated woman symbolizing erased identity and societal invisibility.",
      "Textured brick wall decorated with faint traditional folk drawings contrasting past joy with present isolation.",
      "Cropped lower legs of a male figure in the foreground suggesting absence, detachment, or death.",
      "Masterful monochrome tonal range—crisp sunlit highlights on the white sari versus deep velvety blacks.",
      "Strong psychological tension and feminist social critique."
    ],
    "colourComposition": "Stark monochromatic blacks, smoky greys, and bright stark whites heighten the mood of solitude, mourning, and stark social reality.",
    "importance": "Anupam Sud (one of India's foremost women printmakers and member of Group 8) used 'Of Walls' to spotlight the unspoken psychological walls imposed on women and widows in traditional society.",
    "examFacts": [
      "Artist: Anupam Sud.",
      "Year: 1982 CE.",
      "Medium: Lithograph on paper (as prescribed in NCERT Class 12 textbook).",
      "Key visual cues: Seated hooded woman with pitch-black face + brick wall with folk art + cropped male legs at bottom-right.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who created 'Of Walls', in which year, and what is its prescribed medium?",
        "a": "It was created by Anupam Sud in 1982 CE as a lithograph on paper."
      },
      {
        "q": "What social and emotional themes are explored in 'Of Walls'?",
        "a": "It explores female loneliness, widowhood, social barriers ('walls'), loss of personal identity, and emotional isolation in a patriarchal society."
      },
      {
        "q": "Why is the seated woman's face depicted as a completely dark void?",
        "a": "The pitch-black faceless void symbolizes the erasure of a woman's individuality and voice when trapped by rigid social customs and grief."
      },
      {
        "q": "What is the significance of the folk drawings on the brick wall behind her?",
        "a": "The faint folk figures and celebratory motifs on the weathered wall evoke nostalgia for domestic happiness and social life from which she is now alienated."
      },
      {
        "q": "What do the cropped bare legs in the lower-right foreground signify?",
        "a": "They suggest either a lifeless/departed partner or an indifferent male presence, underscoring the stark emotional gap between the two figures."
      }
    ]
  },
  {
    "id": 25,
    "chapterId": 7,
    "title": "Man, Woman and Tree",
    "artist": "K. Laxma Goud",
    "school": "Graphic Prints",
    "subSchool": "Modern Indian Printmaking (Etching & Aquatint)",
    "medium": "Etching and Aquatint on paper",
    "period": "1980–1990 CE (Print series dated 1978–1980s; NCERT notes 1980–90)",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/25_man_woman_and_tree.jpeg",
    "expectedFile": "assets/images/25_man_woman_and_tree.jpeg",
    "theme": "Quiet rural intimacy and harmony between man, woman, and nature, rooted in the artist's memories of village life in Telangana/Andhra Pradesh.",
    "visualDescription": "Created by K. Laxma Goud, this finely detailed monochrome etching-and-aquatint portrays a rural peasant couple seated amidst dense forest shrubs and tall, slender-trunked trees. On the left, a village woman in profile—wearing a dotted sari, bangles, and her hair tied in a neat bun—looks intently and serenely toward a mustachioed rural man seated opposite her on the right. Their upper bodies emerge organically from lush, intricately etched bushes and foliage in the foreground, while four tall trees with delicate lacy canopies rise behind them, symbolically uniting human companionship with the vitality of nature.",
    "hinglishNote": "K. Laxma Goud (Telangana/Andhra ke gaon ki mitti se jude artist) ka super-detailed black-and-white Etching print: Jhadiyon aur lambe pedon ke beech ek rural aurat aur moochh wala aadmi aamne-saamne baith kar ek-doosre ko dekh rahe hain.",
    "characteristics": [
      "Extraordinarily fine linear hatching and textured aquatint tones in leaves, bark, and bushes.",
      "Authentic, unidealized portrayal of rural South Indian peasant faces (mustache, bun, dotted sari).",
      "Figures merge seamlessly into surrounding foliage, symbolizing unity between humans and nature.",
      "Four tall vertical tree trunks anchoring the upper half of the composition.",
      "Quiet, tender, unspoken emotional dialogue conveyed through direct eye contact."
    ],
    "colourComposition": "Delicate monochrome range of velvety blacks, silvery greys, and crisp white paper highlights creates rich atmospheric depth and tactile realism.",
    "importance": "K. Laxma Goud (Padma Shri awardee) brought rural Telangana life and draftsmanship mastery to the forefront of Indian graphic art, proving that village everyday life holds timeless poetic power.",
    "examFacts": [
      "Artist: K. Laxma Goud.",
      "Period: 1978 / 1980–1990 CE (NCERT notes 1980–90).",
      "Medium/Technique: Etching and Aquatint on paper.",
      "Key visual cue: Rural woman in dotted sari & mustachioed man looking at each other amidst finely etched bushes and tall trees.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who created the graphic print 'Man, Woman and Tree' and what technique did he use?",
        "a": "It was created by K. Laxma Goud using etching and aquatint on paper."
      },
      {
        "q": "What is the central theme of 'Man, Woman and Tree'?",
        "a": "It celebrates the quiet emotional bond between a rural couple and their deep, organic harmony with nature."
      },
      {
        "q": "How are the man and woman depicted in this print?",
        "a": "They are depicted realistically as rural villagers—the woman in profile wearing a dotted sari, bangles, and a hair bun, looking directly at the mustachioed man seated opposite her."
      },
      {
        "q": "How does K. Laxma Goud integrate nature into the human figures?",
        "a": "Dense, finely etched foliage wraps around the lower halves of both figures while tall trees rise behind them, visually merging the couple with the forest environment."
      },
      {
        "q": "Where is 'Man, Woman and Tree' housed?",
        "a": "It is in the collection of the National Gallery of Modern Art (NGMA), New Delhi."
      }
    ]
  },
  {
    "id": 26,
    "chapterId": 8,
    "title": "Triumph of Labour",
    "artist": "Debi Prasad Roy Chowdhury",
    "school": "Sculptures",
    "subSchool": "Modern Indian Academic / Monumental Realism",
    "medium": "Bronze and Cement (Bronze cast on stone/cement pedestal)",
    "period": "1954 CE (Installed at Marina Beach, Chennai in 1959; NGMA copy 1954)",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi (and Marina Beach, Chennai)",
    "image": "assets/images/26_triumph_of_labour.jpeg",
    "expectedFile": "assets/images/26_triumph_of_labour.jpeg",
    "theme": "Heroic tribute to the dignity of manual labour, teamwork, and collective human determination overcoming massive obstacles.",
    "visualDescription": "Sculpted by Debi Prasad Roy Chowdhury (inspired by Auguste Rodin's dynamic realism), this monumental bronze sculpture depicts four bare-bodied, muscular Indian labourers working together with intense physical strain to dislodge an enormous boulder using long wooden logs as levers. Dressed only in minimal loincloths and cloth head-wraps, every sinew, rib, and strained muscle across their backs and limbs is modelled with anatomical power. The diagonal thrust of their leaning bodies and poles creates tremendous forward energy, celebrating unity and perseverance.",
    "hinglishNote": "Debi Prasad Roy Chowdhury (D.P. Roy Chowdhury) ki iconic monumental bronze sculpture (Marina Beach Chennai & NGMA Delhi): 4 muscular mazdoor lakdi ke dandon (wooden poles) se milkar ek bhaari chattan (rock) ko khiska rahe hain — 'Unity is Strength' aur dignity of labour ka best symbol!",
    "characteristics": [
      "Four anatomically realistic, muscular male figures straining in unified diagonal motion.",
      "Powerful Rodin-inspired expressive surface modelling showing tense muscles and veins.",
      "Dynamic open-air silhouette that looks monumental against the sky.",
      "Strong diagonal lines of wooden levers creating kinetic tension and rhythm.",
      "Celebrates ordinary working-class Indians as heroic nation-builders."
    ],
    "colourComposition": "Dark patinated bronze surface catches natural sunlight along strained muscles and ridges, creating dramatic natural light-and-shadow contrast against the open sky.",
    "importance": "One of post-Independence India's most famous public monuments, symbolizing the collective hard work of Indian labourers in building the modern nation.",
    "examFacts": [
      "Sculptor: Debi Prasad Roy Chowdhury (D.P. Roy Chowdhury).",
      "Year: 1954 CE (Marina Beach installation 1959).",
      "Medium: Bronze and Cement.",
      "Number of figures: 4 labourers moving a massive rock with wooden poles.",
      "Collection: NGMA, New Delhi (and Marina Beach, Chennai)."
    ],
    "questions": [
      {
        "q": "Who sculpted 'Triumph of Labour' and what medium was used?",
        "a": "It was sculpted by Debi Prasad Roy Chowdhury in bronze and cement (1954 CE)."
      },
      {
        "q": "What action is depicted in 'Triumph of Labour'?",
        "a": "Four muscular Indian labourers are shown straining together with wooden poles as levers to move a massive, immovable rock."
      },
      {
        "q": "What message does 'Triumph of Labour' convey to the viewer?",
        "a": "It glorifies the dignity of manual labour, teamwork, unity, and the triumph of collective human effort over seemingly impossible obstacles."
      },
      {
        "q": "Which famous European sculptor's expressive realism influenced D.P. Roy Chowdhury's style?",
        "a": "The French master Auguste Rodin, visible in the energetic anatomical modelling and dramatic play of light on bronze surfaces."
      },
      {
        "q": "Name the two famous locations where 'Triumph of Labour' can be seen.",
        "a": "At the National Gallery of Modern Art (NGMA), New Delhi, and at Marina Beach, Chennai."
      }
    ]
  },
  {
    "id": 27,
    "chapterId": 8,
    "title": "Santhal Family",
    "artist": "Ramkinkar Baij",
    "school": "Sculptures",
    "subSchool": "Santiniketan Modernism (Outdoor Monumental Sculpture)",
    "medium": "Cement and Concrete (with laterite pebbles/gravel on metal armature)",
    "period": "1938 CE",
    "collection": "Kala Bhavana, Visva-Bharati University, Santiniketan, West Bengal",
    "image": "assets/images/27_santhal_family.jpeg",
    "expectedFile": "assets/images/27_santhal_family.jpeg",
    "theme": "Celebration of the resilience, vitality, and everyday dignity of a migrating tribal Santhal family in rural Bengal.",
    "visualDescription": "Created in 1938 by Ramkinkar Baij—widely regarded as the father of modern Indian sculpture—'Santhal Family' is an iconic outdoor monumental sculpture (approx. 427 cm tall) standing amidst the trees of Santiniketan. Crafted from rough-textured cement, concrete, and local laterite pebbles, it depicts a tribal Santhal man striding forward carrying a balanced bamboo pole (bahangi) across his shoulder—one basket holding household belongings and the other cradling a small child. Beside him walks his wife carrying a load on her head and a child at her hip, while a lively family dog trots energetically beneath their legs. The rugged, raw surface texture fuses organically with the surrounding earth and foliage.",
    "hinglishNote": "Ramkinkar Baij (Father of Modern Indian Sculpture) ki 1938 Santiniketan masterpiece! Cement & concrete se bani open-air sculpture: Ek Santhal aadmi kandhe par kaanwar (pole + baskets, jismein bachcha baitha hai) lekar chal raha hai, saath mein patni aur neeche ek kutta (dog) chal raha hai.",
    "characteristics": [
      "Considered the first truly modern public/outdoor sculpture in India (1938).",
      "Unconventional, affordable local materials: cement, concrete, and red laterite gravel instead of costly marble or bronze.",
      "Rough, organic, expressionist surface texture harmonizing with the outdoor Santiniketan landscape.",
      "Forward-striding diagonal momentum conveying migration, hope, and tribal resilience.",
      "Includes four living subjects: Santhal father, mother, children (in basket/side), and family dog."
    ],
    "colourComposition": "Natural earthy grey-and-rusty-laterite concrete tones weather naturally outdoors, blending the sculpture seamlessly into the red soil and green trees of Santiniketan.",
    "importance": "A revolutionary milestone in modern Indian art history: Ramkinkar Baij elevated ordinary tribal peasants to monumental heroic stature while breaking away from academic British sculpture conventions.",
    "examFacts": [
      "Sculptor: Ramkinkar Baij (Kala Bhavana, Santiniketan).",
      "Year: 1938 CE.",
      "Medium: Cement and Concrete (with laterite pebbles).",
      "Location/Collection: Kala Bhavana campus, Visva-Bharati, Santiniketan.",
      "Key visual cues: Outdoor rugged concrete sculpture, man with shoulder-pole baskets carrying a child, woman beside him, dog underneath."
    ],
    "questions": [
      {
        "q": "Who sculpted 'Santhal Family', in which year, and where is it located?",
        "a": "It was sculpted by Ramkinkar Baij in 1938 CE and stands outdoors at Kala Bhavana, Visva-Bharati University, Santiniketan."
      },
      {
        "q": "What unconventional medium did Ramkinkar Baij use for 'Santhal Family'?",
        "a": "He used cement, concrete, and local laterite pebbles over a metal armature—choosing rugged, accessible materials instead of traditional bronze or marble."
      },
      {
        "q": "Describe the figures depicted in 'Santhal Family'.",
        "a": "A striding Santhal man carries a shoulder-pole with two suspended baskets (one holding a child and the other belongings), his wife walks alongside with a load on her head, and a dog trots faithfully beneath them."
      },
      {
        "q": "Why is 'Santhal Family' considered a turning point in modern Indian sculpture?",
        "a": "It broke away from colonial academic portraiture by immortalizing ordinary tribal people on a monumental outdoor scale using raw modernist expressionism."
      },
      {
        "q": "How does the rough surface texture contribute to the impact of the sculpture?",
        "a": "The gritty, weathered concrete-and-laterite texture mirrors the tough, earthy, resilient life of the Santhal people and integrates the sculpture naturally into its outdoor setting."
      }
    ]
  },
  {
    "id": 28,
    "chapterId": 8,
    "title": "Cries Unheard",
    "artist": "Amarnath Sehgal",
    "school": "Sculptures",
    "subSchool": "Modern Indian Expressionism / Abstraction",
    "medium": "Bronze",
    "period": "1958 CE",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/28_cries_unheard.jpeg",
    "expectedFile": "assets/images/28_cries_unheard.jpeg",
    "theme": "Heart-wrenching humanist protest against social injustice, poverty, exploitation, and the ignored suffering of the oppressed.",
    "visualDescription": "Created in 1958 by modernist sculptor Amarnath Sehgal, 'Cries Unheard' is an intensely expressive bronze sculpture depicting three drastically elongated, gaunt figures—a man, a woman, and a small child—standing together on a flat rectangular base. Their stick-thin arms shoot desperately upward into the air and their hollow, gaping mouths tilt skyward in silent, agonizing screams for help that go unheard by an indifferent world. Echoing modern European expressionist elongation (comparable to Alberto Giacometti), the stark simplified forms strip away all ornament to focus purely on raw human anguish and despair.",
    "hinglishNote": "Amarnath Sehgal ki 1958 Bronze sculpture (President's Award winner): 3 patle-lambe (elongated) figures — aadmi, aurat aur bachcha — dono haath upar uthaye aur muh khole aasmaan ki taraf chilla rahe hain, par unki cheekh koi nahi sunta ('Cries Unheard').",
    "characteristics": [
      "Dramatically elongated, emaciated bronze forms (man, woman, and child) expressing extreme anguish.",
      "Upstretched arms and wide-open, hollow screaming mouths directed toward the sky.",
      "Fusion of expressionism, abstraction, and figurative sculpture.",
      "Stark rhythmic verticality with negative spaces between thin limbs amplifying vulnerability.",
      "Won the President of India's Golden Plaque Award (1958)."
    ],
    "colourComposition": "Dark, sombre patinated bronze intensifies the grim, haunting mood of devastation and urgent humanist appeal.",
    "importance": "A landmark of post-Independence Indian modernist sculpture, giving visual voice to millions of destitute and displaced families whose cries for justice go unheard.",
    "examFacts": [
      "Sculptor: Amarnath Sehgal.",
      "Year: 1958 CE (won the President's Award in 1958).",
      "Medium: Bronze.",
      "Figures: 3 elongated figures (man, woman, and child) with raised arms and screaming mouths.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who created the sculpture 'Cries Unheard', in which year, and in what medium?",
        "a": "It was created by Amarnath Sehgal in 1958 CE in bronze."
      },
      {
        "q": "What is the central theme and emotional message of 'Cries Unheard'?",
        "a": "It is a powerful humanist protest against poverty, exploitation, and social indifference, portraying a suffering family whose desperate cries for help go unanswered."
      },
      {
        "q": "How do the bodily proportions and gestures convey despair in 'Cries Unheard'?",
        "a": "The three figures (man, woman, and child) are starkly elongated and thin, with arms flung skyward and hollow mouths wide open in silent agony."
      },
      {
        "q": "What modernist sculptural style is reflected in 'Cries Unheard'?",
        "a": "It combines figurative expressionism with modernist abstraction and dramatic elongation (often compared to Alberto Giacometti's expressive style)."
      },
      {
        "q": "Which prestigious honour did 'Cries Unheard' receive, and where is it housed?",
        "a": "It won the President of India's Award in 1958 and is housed at the National Gallery of Modern Art (NGMA), New Delhi."
      }
    ]
  },
  {
    "id": 29,
    "chapterId": 8,
    "title": "Ganesha",
    "artist": "P.V. Janakiram",
    "school": "Sculptures",
    "subSchool": "Madras Art Movement (Repoussé Metal Sheet Sculpture)",
    "medium": "Oxidised Copper, Tin, and Copper Wires (Metal sheet repoussé & welding)",
    "period": "1970 CE",
    "collection": "National Gallery of Modern Art (NGMA), New Delhi",
    "image": "assets/images/29_ganesha.jpeg",
    "expectedFile": "assets/images/29_ganesha.jpeg",
    "theme": "Contemporary reinterpretation of traditional South Indian temple iconography depicting Lord Ganesha playing the veena / holding traditional attributes in hammered metal sheet.",
    "visualDescription": "Created by P.V. Janakiram, a leading pioneer of the Madras Art Movement, this distinctive frontal sculpture of Lord Ganesha is crafted from beaten, oxidised copper sheets accented with tin and intricately welded copper wires (repoussé technique). Standing upright like a traditional South Indian temple icon (kavacha/metal repoussé), Ganesha features a tall geometric crown framed by a simple circular wire halo, stylized swirling fan-like ears, a boldly curving trunk, and six/multiple arms holding traditional symbols (such as a veena/musical motif, conch, noose, and sweet/modak). Rather than solid cast volume, the sculpture uses linear wire patterns, rhythmic curves, and hammered metal sheets to blend ancient Chola/temple heritage with sleek modern abstraction.",
    "hinglishNote": "P.V. Janakiram (Madras Art Movement) ki 1970 Oxidised Copper sculpture: Beaten metal sheet + copper wires (repoussé technique) se bane frontal Lord Ganesha, upar gol wire halo, swirling ears aur geometric decorative patterns!",
    "characteristics": [
      "Unique repoussé technique: hammered and welded oxidised copper sheets combined with linear copper wire detailing.",
      "Frontally oriented, icon-like silhouette inspired by South Indian temple metal coverings (kavachas) and folk art.",
      "Stylized, rhythmic geometric curves for the crown, swirling ears, trunk, and ornaments.",
      "Open circular metal halo framing the triangular pointed crown.",
      "Brilliant bridge between traditional Indian iconography and modern sculptural craft."
    ],
    "colourComposition": "Deep, lustrous dark-grey/black oxidised copper tones with subtle metallic highlights and a warm copper-toned circular wire halo.",
    "importance": "P.V. Janakiram revolutionized modern South Indian sculpture by pioneering beaten sheet-metal and wire-welding techniques that honoured indigenous temple craft without copying Western casting.",
    "examFacts": [
      "Sculptor: P.V. Janakiram (Madras Art Movement).",
      "Year: 1970 CE.",
      "Medium/Technique: Oxidised copper, tin, and copper wires (repoussé / hammered sheet-metal).",
      "Key visual cue: Frontal dark metallic Ganesha made of beaten sheets & wire coils with a thin wire halo.",
      "Collection: National Gallery of Modern Art (NGMA), New Delhi."
    ],
    "questions": [
      {
        "q": "Who created the sculpture 'Ganesha', in which year, and what materials were used?",
        "a": "It was created by P.V. Janakiram in 1970 CE using oxidised copper sheets, tin, and copper wires."
      },
      {
        "q": "What is the repoussé technique used by P.V. Janakiram in 'Ganesha'?",
        "a": "Repoussé is a metalworking technique in which malleable metal sheets (like copper) are hammered and shaped from the reverse side to create raised relief forms, here enhanced with welded wire lines."
      },
      {
        "q": "How does 'Ganesha' combine traditional Indian art with modern sculpture?",
        "a": "It retains the frontal iconic stance and symbolic attributes of traditional South Indian temple metal icons (kavachas) while simplifying the form into sleek, rhythmic, contemporary geometric shapes."
      },
      {
        "q": "Describe the visual details of Ganesha's head, ears, and ornamentation in this sculpture.",
        "a": "Ganesha wears a geometric pointed crown encircled by a slender wire halo, has stylized swirling ears, a boldly curved trunk, and decorative wire rings and patterns across his torso and lower garment."
      },
      {
        "q": "Which regional modern art movement is P.V. Janakiram associated with, and where is 'Ganesha' housed?",
        "a": "He is a prominent figure of the Madras Art Movement, and 'Ganesha' is housed at the National Gallery of Modern Art (NGMA), New Delhi."
      }
    ]
  }
];

const NATIONAL_FLAG = {
  "title": "Evolution of the Indian National Flag (Tiranga)",
  "subtitle": "Prescribed CBSE Class 12 Painting (049) Theory Topic — Unit 3 (Bengal School & Freedom Movement)",
  "image": "assets/images/indian_national_flag_evolution.jpeg",
  "expectedFile": "assets/images/indian_national_flag_evolution.jpeg",
  "adoptedDate": "22 July 1947 (by the Constituent Assembly of India)",
  "ratio": "3 : 2 (Length to Width)",
  "overview": "The Indian National Flag evolved through key stages during the Indian Freedom Struggle before taking its final constitutional form on 22 July 1947. CBSE Class 12 Painting specifically emphasizes the three major milestone flags (1906, 1921, and 1947) and the symbolic meaning of its colours and the Ashoka Chakra.",
  "hinglishNote": "Exam mein 3 main stages zaroor yaad rakhna: (1) 1906 Calcutta Flag (Green-Yellow-Red, 8 lotuses, Vande Mataram, Sun & Crescent), (2) 1921 Pingali Venkayya / Gandhi Flag (White-Green-Red with Charkha), aur (3) 1947 Final Tiranga (Saffron-White-Green with 24-spoked Navy Blue Ashoka Chakra, Ratio 3:2)!",
  "stages": [
    {
      "year": "1906 — First National Flag (Calcutta Flag)",
      "details": "Hoisted on 7 August 1906 at Parsee Bagan Square (Green Park), Calcutta during the Swadeshi / Anti-Partition movement. Composed of three horizontal stripes: Green (top) with 8 white blooming lotuses (representing 8 provinces), Yellow (middle) with 'Vande Mataram' in dark blue Devanagari script, and Red (bottom) with a white Sun on the right and a white Crescent & Star on the left."
    },
    {
      "year": "1907 — Madam Bhikaiji Cama's Flag (Berlin Committee Flag) [Supplementary]",
      "details": "Hoisted by Madam Bhikaiji Cama in Stuttgart, Germany (1907). Similar tricolour design with saffron/orange on top (with stars/lotuses), yellow in the middle ('Vande Mataram'), and green at the bottom (sun and crescent)."
    },
    {
      "year": "1917 — Home Rule Movement Flag [Supplementary]",
      "details": "Used by Dr. Annie Besant and Bal Gangadhar Tilak. Featured 5 red and 4 green alternating horizontal stripes, 7 white stars in the Saptarishi (Ursa Major) constellation, a crescent and star, and the Union Jack in the top-left canton."
    },
    {
      "year": "1921 — Middle Stage Flag (Pingali Venkayya / Bezwada Session)",
      "details": "Designed by Pingali Venkayya and presented to Mahatma Gandhi at the AICC session in Bezwada (Vijayawada). Initially had Red (Hindus) and Green (Muslims); on Gandhi's suggestion, a White stripe (for remaining communities & peace) and a blue Spinning Wheel (Charkha — symbol of self-reliance and progress) were added across the stripes."
    },
    {
      "year": "1931 — Swaraj Flag (Karachi Congress Resolution) [Supplementary]",
      "details": "Adopted in 1931 as the official flag of the Indian National Congress: Saffron at top, White in the middle with a dark blue Charkha, and Green at the bottom—explicitly given secular, non-communal symbolic meanings."
    },
    {
      "year": "1947 — Present National Flag (Adopted 22 July 1947)",
      "details": "Adopted by the Constituent Assembly on 22 July 1947. Retains the 1931 Saffron-White-Green tricolour (ratio 3:2), replacing the Charkha with the 24-spoked Navy Blue Ashoka Chakra (Dharma Chakra) taken from the Sarnath Lion Capital of Emperor Ashoka."
    }
  ],
  "symbolism": [
    {
      "part": "Indian Saffron (Kesaria) — Top Band",
      "meaning": "Strength, courage, sacrifice, and selfless renunciation."
    },
    {
      "part": "White — Middle Band",
      "meaning": "Truth, peace, purity, and honesty."
    },
    {
      "part": "India Green — Bottom Band",
      "meaning": "Fertility, growth, auspiciousness, and prosperity of the land."
    },
    {
      "part": "Ashoka Chakra (Navy Blue, 24 Spokes)",
      "meaning": "Taken from the Sarnath Lion Capital; represents Dharma (righteousness), continuous progress ('motion is life'), and the 24 hours of the day."
    }
  ],
  "questions": [
    {
      "q": "When was the present Indian National Flag adopted and what is its standard length-to-width ratio?",
      "a": "It was adopted by the Constituent Assembly on 22 July 1947, and its standard ratio of length to width is 3:2."
    },
    {
      "q": "Describe the first Indian National Flag hoisted in 1906.",
      "a": "Hoisted on 7 August 1906 at Parsee Bagan Square, Calcutta, it had three horizontal bands: green at top (8 white lotuses), yellow in the middle ('Vande Mataram' in Devanagari), and red at the bottom (white sun and crescent moon)."
    },
    {
      "q": "What changes were made in the 1921 flag designed by Pingali Venkayya?",
      "a": "Initially featuring red and green stripes, Mahatma Gandhi suggested adding a white stripe for peace and other communities, along with a spinning wheel (Charkha) symbolizing self-reliance and economic progress."
    },
    {
      "q": "What do the three colours and the Ashoka Chakra of the 1947 National Flag symbolize?",
      "a": "Saffron stands for courage and sacrifice; White for truth and peace; Green for growth and prosperity; and the 24-spoked Navy Blue Ashoka Chakra symbolizes Dharma, righteousness, and continuous progress."
    },
    {
      "q": "From which ancient monument was the Ashoka Chakra adopted, and how many spokes does it have?",
      "a": "It was adopted from the abacus of the Sarnath Lion Capital of Emperor Ashoka (3rd century BCE) and has 24 evenly spaced navy-blue spokes."
    }
  ]
};

const MCQ_QUESTIONS = [
  {
    "q": "Who painted the famous Mewar Ragamala painting 'Maru-Ragini'?",
    "options": [
      "Nihal Chand",
      "Sahibdin",
      "Dana",
      "Guman"
    ],
    "answer": 1,
    "exp": "Sahibdin was the master painter of the Mewar sub-school who painted 'Maru-Ragini'.",
    "chapterId": 1
  },
  {
    "q": "How many female polo players are depicted in Dana's Jodhpur painting 'Chaugan Players'?",
    "options": [
      "Four",
      "Five",
      "Six",
      "Eight"
    ],
    "answer": 2,
    "exp": "'Chaugan Players' (Jodhpur) shows 6 royal ladies on horseback—two princesses above and four companions below.",
    "chapterId": 1
  },
  {
    "q": "Which sub-school of Rajasthani painting is associated with Nuruddin's 'Krishna on Swing'?",
    "options": [
      "Bikaner",
      "Jaipur",
      "Kishangarh",
      "Mewar"
    ],
    "answer": 0,
    "exp": "Nuruddin painted 'Krishna on Swing' (1683 CE) in the Bikaner sub-school.",
    "chapterId": 1
  },
  {
    "q": "Which painting is popularly celebrated as the 'Mona Lisa of India'?",
    "options": [
      "Radhika",
      "Radha (Bani-Thani)",
      "Mother and Child",
      "Devi"
    ],
    "answer": 1,
    "exp": "Nihal Chand's 'Radha (Bani-Thani)' from the Kishangarh school is famously called the 'Indian Mona Lisa'.",
    "chapterId": 1
  },
  {
    "q": "How many figures are shown in Guman's continuous narrative painting 'Bharat Meets Rama at Chitrakuta'?",
    "options": [
      "24",
      "36",
      "49",
      "64"
    ],
    "answer": 2,
    "exp": "Guman depicted 49 figures in continuous narration from the Ayodhya Kanda of the Ramayana.",
    "chapterId": 1
  },
  {
    "q": "'Krishna with Gopis' (1730 CE) by Manku belongs to which Pahari sub-school?",
    "options": [
      "Kangra",
      "Guler",
      "Basohli",
      "Chamba"
    ],
    "answer": 2,
    "exp": "Manku's 1730 Gita Govinda series belongs to the bold, fiery-orange Basohli sub-school.",
    "chapterId": 2
  },
  {
    "q": "Which literary text inspired Nainsukh's Kangra painting 'Nand, Yashoda and Krishna with Kinsmen Going to Vrindavana'?",
    "options": [
      "Ramayana",
      "Bhagavata Purana",
      "Meghaduta",
      "Rasikapriya"
    ],
    "answer": 1,
    "exp": "The migration from Gokul to Vrindavana is narrated in the Bhagavata Purana.",
    "chapterId": 2
  },
  {
    "q": "Under which Mughal emperor's reign did Miskin paint 'Krishna Lifting Mount Govardhan'?",
    "options": [
      "Babur",
      "Akbar",
      "Jahangir",
      "Shah Jahan"
    ],
    "answer": 1,
    "exp": "Miskin painted it during Emperor Akbar's reign (c. 1585–1590 CE) for the Persian Harivamsha.",
    "chapterId": 3
  },
  {
    "q": "Which Mughal painter was honoured by Emperor Jahangir with the title 'Nadir-ul-Asr' (Wonder of the Age)?",
    "options": [
      "Miskin",
      "Haji Madni",
      "Ustad Mansoor",
      "Ustad Faquirullah Khan"
    ],
    "answer": 2,
    "exp": "Ustad Mansoor, famous for 'Falcon on a Bird-Rest', received the title 'Nadir-ul-Asr' from Jahangir.",
    "chapterId": 3
  },
  {
    "q": "Who painted 'Kabir and Raidas' during Shah Jahan's reign?",
    "options": [
      "Ustad Faquirullah Khan",
      "Ustad Mansoor",
      "Miskin",
      "Nuruddin"
    ],
    "answer": 0,
    "exp": "Ustad Faquirullah Khan painted the serene, earthy miniature 'Kabir and Raidas' around 1640 CE.",
    "chapterId": 3
  },
  {
    "q": "Haji Madni's 'Marriage Procession of Dara Shukoh' belongs to which Mughal phase?",
    "options": [
      "Akbar Period",
      "Jahangir Period",
      "Provincial Mughal (Awadh/Oudh)",
      "Humayun Period"
    ],
    "answer": 2,
    "exp": "Painted around 1740–1750 CE, it is a masterpiece of the Provincial Mughal (Awadh/Oudh) style.",
    "chapterId": 3
  },
  {
    "q": "'Hazrat Nizamuddin Auliya and Amir Khusro' belongs to which Deccan sub-school?",
    "options": [
      "Bijapur",
      "Ahmednagar",
      "Hyderabad",
      "Golconda"
    ],
    "answer": 2,
    "exp": "It belongs to the Hyderabad sub-school of the Deccan School (c. 1750–1770 CE).",
    "chapterId": 4
  },
  {
    "q": "Which distinctive element appears at the bottom foreground of Golconda's 'Chand Bibi Playing Polo'?",
    "options": [
      "A white hunting dog",
      "A lotus pond with white waterbirds",
      "A thatched hermitage hut",
      "A caravan of elephants"
    ],
    "answer": 1,
    "exp": "Golconda's 'Chand Bibi Playing Polo' has a silvery lotus pond with pink lotuses and white wading birds at the bottom.",
    "chapterId": 4
  },
  {
    "q": "Who painted 'Journey's End' (1913 CE) using the wash and tempera technique?",
    "options": [
      "Nandalal Bose",
      "Abanindranath Tagore",
      "M.A.R. Chughtai",
      "Ram Gopal Vijaivargiya"
    ],
    "answer": 1,
    "exp": "Abanindranath Tagore, pioneer of the Bengal School, painted 'Journey's End' in 1913.",
    "chapterId": 5
  },
  {
    "q": "Which colour scheme characterizes Nandalal Bose's 'Shiv and Sati' (1908)?",
    "options": [
      "Bright neon primaries",
      "Monochromatic warm brown/sepia wash",
      "Deep cobalt blue and silver",
      "Pure black ink line art"
    ],
    "answer": 1,
    "exp": "Nandalal Bose used monochromatic sepia and warm brown washes to evoke solemn grief.",
    "chapterId": 5
  },
  {
    "q": "Which Bengal School artwork features a glowing standing brass oil lamp with curling smoke beside the central figure?",
    "options": [
      "Meghdoot",
      "Journey's End",
      "Radhika",
      "Shiv and Sati"
    ],
    "answer": 2,
    "exp": "M.A.R. Chughtai's 'Radhika' features an ornate standing oil lamp illuminating her shy, graceful figure.",
    "chapterId": 5
  },
  {
    "q": "Ram Gopal Vijaivargiya's 'Meghdoot' is based on a Sanskrit poem by:",
    "options": [
      "Jayadeva",
      "Keshavadasa",
      "Kalidasa",
      "Valmiki"
    ],
    "answer": 2,
    "exp": "It is inspired by Kalidasa's classic Sanskrit poem 'Meghaduta' (The Cloud Messenger).",
    "chapterId": 5
  },
  {
    "q": "What medium did Raja Ravi Varma use in 'Rama Vanquishing the Pride of the Ocean'?",
    "options": [
      "Water colour wash",
      "Tempera on cloth",
      "Oil on canvas",
      "Etching on paper"
    ],
    "answer": 2,
    "exp": "Raja Ravi Varma was a pioneer of European academic oil painting on canvas in India.",
    "chapterId": 6
  },
  {
    "q": "Which rural folk art tradition directly inspired Jamini Roy's 'Mother and Child'?",
    "options": [
      "Warli painting",
      "Kalighat Patua folk art",
      "Madhubani painting",
      "Gond art"
    ],
    "answer": 1,
    "exp": "Jamini Roy drew his bold outlines, flat colours, and sweeping almond eyes from Bengal's Kalighat Patua tradition.",
    "chapterId": 6
  },
  {
    "q": "In which year did Amrita Sher-Gil paint 'Haldi Grinders'?",
    "options": [
      "1913",
      "1930",
      "1940",
      "1958"
    ],
    "answer": 2,
    "exp": "Amrita Sher-Gil painted 'Haldi Grinders' in oil on canvas in 1940 CE.",
    "chapterId": 6
  },
  {
    "q": "Why did M.F. Husain leave Mother Teresa's face blank/dark in his 'Mother Teresa' paintings?",
    "options": [
      "The painting was unfinished",
      "To represent universal motherhood beyond an individual portrait",
      "Because of oil paint damage",
      "To imitate Mughal borders"
    ],
    "answer": 1,
    "exp": "Leaving her face blank transforms her into a universal symbol of selfless motherhood and compassion.",
    "chapterId": 6
  },
  {
    "q": "Which historical tragedy inspired Somnath Hore's etching-with-aquatint print 'Children' (1958)?",
    "options": [
      "World War I",
      "The 1943 Bengal Famine",
      "The 1857 Revolt",
      "The Quit India Movement"
    ],
    "answer": 1,
    "exp": "Somnath Hore witnessed the 1943 Bengal Famine first-hand, inspiring his raw skeletal print 'Children'.",
    "chapterId": 7
  },
  {
    "q": "Which symbolic motif forms the coiled body beneath the Goddess's face in Jyoti Bhatt's etching 'Devi'?",
    "options": [
      "A lotus vine",
      "A coiled Kundalini serpent",
      "A banyan tree",
      "A peacock tail"
    ],
    "answer": 1,
    "exp": "The deeply textured brown coiled serpent symbolizes Tantric Kundalini Shakti.",
    "chapterId": 7
  },
  {
    "q": "Who created the poignant monochrome print 'Of Walls' (1982) depicting a hooded faceless woman?",
    "options": [
      "Amrita Sher-Gil",
      "Anupam Sud",
      "Jyoti Bhatt",
      "K. Laxma Goud"
    ],
    "answer": 1,
    "exp": "Anupam Sud created 'Of Walls' (1982), addressing widowhood, loneliness, and social barriers.",
    "chapterId": 7
  },
  {
    "q": "What is the medium of K. Laxma Goud's 'Man, Woman and Tree'?",
    "options": [
      "Oil on canvas",
      "Bronze",
      "Etching and Aquatint on paper",
      "Woodcut"
    ],
    "answer": 2,
    "exp": "K. Laxma Goud created 'Man, Woman and Tree' using etching and aquatint on paper.",
    "chapterId": 7
  },
  {
    "q": "Who sculpted the monumental bronze work 'Triumph of Labour' (1954)?",
    "options": [
      "Ramkinkar Baij",
      "Debi Prasad Roy Chowdhury",
      "Amarnath Sehgal",
      "P.V. Janakiram"
    ],
    "answer": 1,
    "exp": "Debi Prasad Roy Chowdhury sculpted 'Triumph of Labour', celebrating the unity of four labourers moving a rock.",
    "chapterId": 8
  },
  {
    "q": "Where is Ramkinkar Baij's outdoor cement-and-concrete sculpture 'Santhal Family' (1938) located?",
    "options": [
      "Marina Beach, Chennai",
      "Kala Bhavana, Santiniketan",
      "National Museum, New Delhi",
      "Sri Chitra Art Gallery, Kerala"
    ],
    "answer": 1,
    "exp": "'Santhal Family' stands outdoors on the Kala Bhavana campus of Visva-Bharati University, Santiniketan.",
    "chapterId": 8
  },
  {
    "q": "Which sculptor created the expressive elongated bronze sculpture 'Cries Unheard' (1958)?",
    "options": [
      "P.V. Janakiram",
      "Amarnath Sehgal",
      "Somnath Hore",
      "D.P. Roy Chowdhury"
    ],
    "answer": 1,
    "exp": "Amarnath Sehgal created 'Cries Unheard' (1958), winning the President of India's Award.",
    "chapterId": 8
  },
  {
    "q": "What distinctive materials did P.V. Janakiram use to create his 1970 sculpture 'Ganesha'?",
    "options": [
      "Marble and granite",
      "Cement and laterite",
      "Oxidised copper sheets, tin, and copper wires",
      "Terracotta clay"
    ],
    "answer": 2,
    "exp": "Janakiram pioneered hammered repoussé oxidised copper sheets with tin and copper wire detailing.",
    "chapterId": 8
  },
  {
    "q": "On which date did the Constituent Assembly adopt the present Indian National Flag (Tiranga)?",
    "options": [
      "15 August 1947",
      "26 January 1950",
      "22 July 1947",
      "7 August 1906"
    ],
    "answer": 2,
    "exp": "The Constituent Assembly officially adopted the present Indian National Flag on 22 July 1947 (ratio 3:2).",
    "chapterId": 5
  },
  {
    "chapterId": 1,
    "q": "Which Rajasthani sub-school is famous for elongated faces, arched eyebrows, and lotus-petal eyes?",
    "options": [
      "Mewar",
      "Kishangarh",
      "Jodhpur",
      "Bikaner"
    ],
    "answer": 1,
    "exp": "Kishangarh style (exemplified by Nihal Chand's Radha Bani-Thani) is renowned for its lyrical elongated facial ideal."
  },
  {
    "chapterId": 1,
    "q": "Which literary text is the source for Nuruddin's 'Krishna on Swing'?",
    "options": [
      "Gita Govinda",
      "Rasikapriya",
      "Harivamsha",
      "Meghaduta"
    ],
    "answer": 1,
    "exp": "Nuruddin's 1683 Bikaner painting illustrates Keshavadasa's 'Rasikapriya'."
  },
  {
    "chapterId": 2,
    "q": "Which Pahari sub-school is known for fiery flat orange backgrounds, wide red borders, and intense expressive eyes?",
    "options": [
      "Kangra",
      "Basohli",
      "Guler",
      "Garhwal"
    ],
    "answer": 1,
    "exp": "Basohli (seen in Manku's 'Krishna with Gopis') is famous for its bold flat orange backgrounds and red borders."
  },
  {
    "chapterId": 3,
    "q": "Which Mughal painting illustrates a Hindu epic translated into Persian under Emperor Akbar?",
    "options": [
      "Falcon on a Bird-Rest",
      "Krishna Lifting Mount Govardhan",
      "Kabir and Raidas",
      "Marriage Procession of Dara Shukoh"
    ],
    "answer": 1,
    "exp": "Miskin's 'Krishna Lifting Mount Govardhan' was painted for Akbar's Persian translation of the Harivamsha."
  },
  {
    "chapterId": 3,
    "q": "In 'Marriage Procession of Dara Shukoh', how is Emperor Shah Jahan visually distinguished?",
    "options": [
      "He walks on foot",
      "He has a glowing green-and-gold halo behind his head",
      "He sits on an elephant",
      "He carries a white flag"
    ],
    "answer": 1,
    "exp": "Emperor Shah Jahan rides directly behind Dara Shukoh with a luminous green-gold halo around his head."
  },
  {
    "chapterId": 4,
    "q": "In 'Hazrat Nizamuddin Auliya and Amir Khusro', what is Amir Khusro doing?",
    "options": [
      "Weaving on a loom",
      "Playing a stringed musical instrument",
      "Writing a manuscript",
      "Riding a white horse"
    ],
    "answer": 1,
    "exp": "Amir Khusro kneels respectfully in a floral yellow robe playing a stringed instrument for his Sufi master."
  },
  {
    "chapterId": 5,
    "q": "Who is regarded as the pioneer and father of the Bengal School of Painting?",
    "options": [
      "Raja Ravi Varma",
      "Abanindranath Tagore",
      "Jamini Roy",
      "M.F. Husain"
    ],
    "answer": 1,
    "exp": "Abanindranath Tagore led the Bengal School revival and developed the iconic wash technique."
  },
  {
    "chapterId": 5,
    "q": "What is the standard length-to-width ratio of the Indian National Flag?",
    "options": [
      "4 : 3",
      "3 : 2",
      "2 : 1",
      "5 : 3"
    ],
    "answer": 1,
    "exp": "The Indian National Flag has a prescribed length-to-width ratio of 3:2."
  },
  {
    "chapterId": 5,
    "q": "How many spokes are there in the Navy Blue Ashoka Chakra on the Indian National Flag?",
    "options": [
      "12",
      "18",
      "24",
      "32"
    ],
    "answer": 2,
    "exp": "The Ashoka Chakra has 24 spokes representing Dharma and the 24 hours of continuous progress."
  },
  {
    "chapterId": 6,
    "q": "Which modern Indian artist painted 'Haldi Grinders' (1940) combining Post-Impressionism with Indian rural dignity?",
    "options": [
      "Anupam Sud",
      "Amrita Sher-Gil",
      "Jamini Roy",
      "Nandalal Bose"
    ],
    "answer": 1,
    "exp": "Amrita Sher-Gil painted 'Haldi Grinders' in oil on canvas in 1940."
  },
  {
    "chapterId": 6,
    "q": "Which museum houses Raja Ravi Varma's 'Rama Vanquishing the Pride of the Ocean'?",
    "options": [
      "National Museum, New Delhi",
      "Sri Chitra Art Gallery, Thiruvananthapuram",
      "Kala Bhavana, Santiniketan",
      "NGMA, Mumbai"
    ],
    "answer": 1,
    "exp": "It is preserved in the Sri Chitra Art Gallery, Thiruvananthapuram, Kerala."
  },
  {
    "chapterId": 7,
    "q": "Which printmaker from Baroda fused Tantric Kundalini symbolism and folk art in the etching 'Devi' (1970)?",
    "options": [
      "Somnath Hore",
      "Jyoti Bhatt",
      "Anupam Sud",
      "K. Laxma Goud"
    ],
    "answer": 1,
    "exp": "Jyoti Bhatt created 'Devi' (1970) using etching/intaglio with a single vivid red bindi."
  },
  {
    "chapterId": 7,
    "q": "What theme is central to Anupam Sud's monochrome lithograph 'Of Walls' (1982)?",
    "options": [
      "Royal polo matches",
      "Female loneliness, widowhood, and social barriers",
      "Mythological battles",
      "Wildlife naturalism"
    ],
    "answer": 1,
    "exp": "Anupam Sud's 'Of Walls' depicts a hooded faceless woman against a folk-drawn brick wall symbolizing isolation and social walls."
  },
  {
    "chapterId": 8,
    "q": "Who is widely regarded as the father of modern Indian sculpture and created 'Santhal Family' (1938)?",
    "options": [
      "Debi Prasad Roy Chowdhury",
      "Ramkinkar Baij",
      "Amarnath Sehgal",
      "P.V. Janakiram"
    ],
    "answer": 1,
    "exp": "Ramkinkar Baij sculpted 'Santhal Family' outdoors at Santiniketan using cement, concrete, and laterite pebbles."
  },
  {
    "chapterId": 8,
    "q": "Which sculpting technique did P.V. Janakiram use for 'Ganesha' (1970)?",
    "options": [
      "Marble carving",
      "Repoussé hammered oxidised copper sheets & wire welding",
      "Wood carving",
      "Terracotta moulding"
    ],
    "answer": 1,
    "exp": "P.V. Janakiram pioneered beaten metal-sheet repoussé with oxidised copper, tin, and welded copper wires."
  }
];

const CHAPTER_PYQS = [
  {
    "chapterId": 1,
    "chapterTitle": "Chapter 1: Rajasthani School of Painting",
    "weightageNote": "CBSE Board-Style Practice Focus: Usually 1–2 MCQs (1M), 1–2 Short Answers (2M), and 1 Long Answer (6M) from Origin/Development, Main Features, or Compositional Appreciation of Mewar/Kishangarh/Jaipur/Bikaner/Jodhpur paintings.",
    "questions": [
      {
        "id": "pyq-1-1",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Which sub-school of Rajasthani Miniature Painting is renowned for elongated faces, sharp pointed noses, arched eyebrows, and lotus-petal shaped eyes?",
        "a": "Kishangarh sub-school (exemplified by Nihal Chand's famous painting 'Radha (Bani-Thani)').",
        "tip": "Always write the exact sub-school name 'Kishangarh' and mention 'Nihal Chand' if asked for the master artist."
      },
      {
        "id": "pyq-1-2",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Name the artist and sub-school of the Rajasthani painting 'Bharat Meets Rama at Chitrakuta'.",
        "a": "Artist: Guman | Sub-school: Jaipur (Rajasthani School of Miniature Painting).",
        "tip": "Remember: Guman = Jaipur = 49 figures in continuous narration."
      },
      {
        "id": "pyq-1-3",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How has the artist Sahibdin created a sense of desert landscape and rhythmic movement in 'Maru-Ragini'?",
        "a": "Sahibdin used a bright, flat yellow background topped by a deep dark-blue sky band to evoke the scorching Thar desert. Rhythmic forward movement is created through the diagonal striding posture of the decorated camel carrying Dhola and Maru, the marching royal attendants carrying sticks and swords, and the swiftly running white hunting dog in the lower-left foreground.",
        "tip": "For 2-mark answers (~100 words), cover both: (1) desert colour symbolism, and (2) movement through figures/camel/dog."
      },
      {
        "id": "pyq-1-4",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "Explain the technique of 'Continuous Narration' with reference to any Rajasthani painting from your syllabus.",
        "a": "Continuous narration depicts multiple sequential episodes of a story within a single pictorial frame by repeating the main characters. In Guman's Jaipur painting 'Bharat Meets Rama at Chitrakuta', 49 figures illustrate the entire emotional reunion simultaneously—Bharat prostrating before Rama, Rama embracing his widowed mothers, sages counselling the brothers, and the royal retinue departing. Similarly, Nuruddin's 'Krishna on Swing' (Bikaner) uses two horizontal panels to show two sequential moments.",
        "tip": "Mentioning both 'Bharat Meets Rama at Chitrakuta' (49 figures) and 'Krishna on Swing' (two panels) secures full 2/2 marks."
      },
      {
        "id": "pyq-1-5",
        "marks": 6,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (6 Marks)",
        "q": "Discuss the origin, development, and main stylistic characteristics of the Rajasthani School of Miniature Painting. Appreciate any one prescribed painting from this school on the basis of Title, Artist, Sub-School, Medium, Subject-Matter, and Compositional Arrangement.",
        "a": "Origin & Development: The Rajasthani School flourished between the 16th and 19th centuries CE in the Rajput courts of Rajasthan (Mewar, Marwar/Jodhpur, Bikaner, Kishangarh, Bundi, Jaipur). Rooted in indigenous Western Indian Jain manuscript art and energized by the Bhakti movement (Vaishnavism, Gita Govinda, Rasikapriya, Ragamala, Ramayana), it later absorbed refined linework and shading from Mughal ateliers.\n\nMain Characteristics: (1) Bold primary colours (red, yellow, blue, green) with symbolic emotional meaning; (2) Profile faces (ek-chashm) with expressive lotus/fish-shaped eyes; (3) Devotional and romantic themes (Krishna-Radha, Nayak-Nayika, Barahmasa, Ragamala); (4) Stylized nature (decorative trees, swirling clouds, lotus ponds); (5) Ornate costumes and Devanagari inscriptions.\n\nAppreciation — Radha (Bani-Thani): Artist: Nihal Chand | Sub-school: Kishangarh | Medium: Water colour on paper (Tempera) | Subject: Idealized lyrical portrait of Radha modelled on poetess Bani-Thani under patron Raja Sawant Singh. Composition: Elongated profile face, receding forehead, sharp pointed nose and chin, thin arched eyebrows, lotus-petal eyes tinted pink, wavy lock of hair on cheek, transparent gold-bordered odhani held delicately in left hand, two pink lotus buds in right hand, set against a deep indigo-blue backdrop.",
        "tip": "CBSE 6-Mark Golden Format: Always use headings -> (1) Origin & Development, (2) 5 Main Features, (3) Artwork Appreciation with Title, Artist, Sub-school, Medium, Subject, Composition & Colours."
      }
    ]
  },
  {
    "chapterId": 2,
    "chapterTitle": "Chapter 2: Pahari School of Painting",
    "weightageNote": "CBSE Board-Style Practice Focus: High-frequency 2-Mark contrast between Basohli and Kangra styles, plus 6-Mark long question on Origin/Development & appreciation of 'Krishna with Gopis' or 'Nand, Yashoda and Krishna Going to Vrindavana'.",
    "questions": [
      {
        "id": "pyq-2-1",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Which literary work inspired Manku's 1730 CE Basohli miniature 'Krishna with Gopis'?",
        "a": "Jayadeva's Sanskrit devotional poem 'Gita Govinda'.",
        "tip": "Remember: Basohli 'Krishna with Gopis' -> Manku -> Gita Govinda (1730 CE)."
      },
      {
        "id": "pyq-2-2",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Name the artist and sub-school of 'Nand, Yashoda and Krishna with Kinsmen Going to Vrindavana'.",
        "a": "Artist: Nainsukh | Sub-school: Kangra (Pahari School of Miniature Painting).",
        "tip": "Follow the exact CBSE syllabus attribution: Nainsukh, Kangra."
      },
      {
        "id": "pyq-2-3",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "Differentiate between the Basohli and Kangra sub-schools of Pahari Miniature Painting with reference to the prescribed artworks.",
        "a": "Basohli (e.g., Manku's 'Krishna with Gopis') is bold, vigorous, and folk-rooted—characterized by fiery flat burnt-orange backgrounds, thick red borders, large passionate eyes, and stylized geometric trees. In contrast, Kangra (e.g., Nainsukh's 'Nand, Yashoda and Krishna Going to Vrindavana') is lyrical, soft, and naturalistic—featuring delicate rhythmic lines, soothing pastel/earthy palettes, realistic Himalayan landscapes, and tender human expressions.",
        "tip": "Writing a direct point-by-point contrast (Colours, Lines, Nature, Mood) guarantees full 2 marks."
      },
      {
        "id": "pyq-2-4",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "Describe the human values and rural life depicted in 'Nand, Yashoda and Krishna with Kinsmen Going to Vrindavana'.",
        "a": "The painting illustrates the Bhagavata Purana episode of the cowherd community migrating from Gokul to Vrindavana for Krishna's safety. It reflects collective family unity, mutual care, and simple rural harmony: Nanda and Yashoda travel in wooden bullock carts with young Krishna and Balarama, while villagers walk together herding cattle and carrying earthen pots, spinning wheels, and household bundles.",
        "tip": "CBSE loves 'human values' questions—always highlight unity, protection of children, and community harmony."
      },
      {
        "id": "pyq-2-5",
        "marks": 6,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (6 Marks)",
        "q": "Write an essay on the origin, development, and salient features of the Pahari School of Miniature Painting. Critically appreciate 'Krishna with Gopis' by Manku.",
        "a": "Origin & Development: The Pahari School flourished between the 17th and 19th centuries CE in the Himalayan foothills (Jammu, Himachal Pradesh, Uttarakhand)—major centres being Basohli, Guler, Kangra, Chamba, and Garhwal. After Mughal patronage declined, skilled artists migrated to hill courts, blending Mughal technical delicacy with deep Rajput Vaishnava devotion.\n\nSalient Features: (1) Deep lyrical celebration of Krishna-Radha bhakti (Gita Govinda, Bhagavata Purana); (2) Poetic treatment of Himalayan hills, rivers, trees, and seasons; (3) Delicate feminine grace and emotional expressiveness; (4) Evolution from bold Basohli primaries to soft Kangra pastels; (5) Fine rhythmic lines and intricate ornamentation.\n\nAppreciation — Krishna with Gopis: Artist: Manku (Manaku) | Sub-school: Basohli (1730 CE) | Medium: Water colour on paper (Tempera) | Collection: National Museum, New Delhi. Subject: Divine love between Krishna and Gopis from Gita Govinda. Composition: Blue-complexioned Krishna wearing a yellow pitambara and peacock crown stands centrally amidst five adoring Gopis in colourful ghaghras and cholis. A glowing burnt-orange flat background, thick red border, stylized varied green trees, and the dark wavy Yamuna river with white ripples below create unmistakable Basohli energy.",
        "tip": "Include the museum collection ('National Museum, New Delhi') and '1730 CE' for extra polish."
      }
    ]
  },
  {
    "chapterId": 3,
    "chapterTitle": "Chapter 3: Mughal School of Painting",
    "weightageNote": "CBSE Board-Style Practice Focus: Very high weightage! Expect 1M MCQs on Emperors/Titles (Nadir-ul-Asr), 2M on Akbar's secularism or Jahangir's naturalism, and 6M on Golden Period / Evolution of Mughal Art.",
    "questions": [
      {
        "id": "pyq-3-1",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Which Mughal painter was honoured by Emperor Jahangir with the title 'Nadir-ul-Asr' (Wonder of the Age), and which prescribed painting did he create?",
        "a": "Ustad Mansoor — he painted 'Falcon on a Bird-Rest' (c. 1618–1620 CE).",
        "tip": "One of the most repeated 1-mark questions in CBSE Board history!"
      },
      {
        "id": "pyq-3-2",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "During which emperor's reign was 'Kabir and Raidas' painted, and who was its artist?",
        "a": "Shah Jahan's reign (c. 1640 CE), painted by Ustad Faquirullah Khan.",
        "tip": "Do not confuse with Akbar or Jahangir—Kabir & Raidas = Shah Jahan (Dara Shukoh's influence) = Ustad Faquirullah Khan."
      },
      {
        "id": "pyq-3-3",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How does Miskin's 'Krishna Lifting Mount Govardhan' reflect Emperor Akbar's policy of religious harmony (Sulh-i-Kul)?",
        "a": "Although a Mughal Muslim ruler, Emperor Akbar deeply respected Indian culture and commissioned his royal atelier to translate and illustrate Hindu scriptures like the Harivamsha, Razmnama (Mahabharata), and Ramayana. Miskin's masterpiece depicts Lord Krishna with utmost reverence—standing centrally in larger scale with a yellow pitambara, sheltering Braj villagers beneath Persian-styled swirling rocks—proving Akbar's secular patronage.",
        "tip": "Mention 'Harivamsha' and 'Persian-Indian stylistic fusion' to get full marks."
      },
      {
        "id": "pyq-3-4",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "Describe how Haji Madni handles the nocturnal atmosphere and vast crowd in 'Marriage Procession of Dara Shukoh'.",
        "a": "Haji Madni creates a dazzling night wedding scene by contrasting a dark starry sky with bursting golden fireworks, tall illuminated poles, and attendants carrying glowing candle-lanterns and torches. Despite depicting dozens of nobles, horsemen, elephants with kettledrums, and the welcoming bride's party, every figure has distinct attire and facial expression, with Prince Dara Shukoh (in pearl sehra) and Emperor Shah Jahan (with a glowing green-gold halo) clearly highlighted at the centre.",
        "tip": "Always specify 'Provincial Mughal (Awadh/Oudh), c. 1740–1750 CE' when writing about Haji Madni."
      },
      {
        "id": "pyq-3-5",
        "marks": 6,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (6 Marks)",
        "q": "Trace the origin, evolution, and main characteristics of the Mughal School of Miniature Painting from Akbar to Provincial Mughal times. Appreciate 'Falcon on a Bird-Rest' OR 'Kabir and Raidas'.",
        "a": "Origin & Evolution: Born from the fusion of Persian Safavid miniature elegance (brought by Humayun's Persian masters Mir Sayyid Ali and Abdus Samad) and indigenous Indian naturalism. Under Akbar (1556–1605), royal karkhanas produced dynamic illustrated manuscripts (Hamzanama, Harivamsha, Akbarnama). Under Jahangir (1605–1627)—the Golden Age—focus shifted to scientific bird/animal studies (Ustad Mansoor) and refined portraiture. Under Shah Jahan (1628–1658), art became opulent and lyrical with ornate golden borders, though spiritual themes like 'Kabir and Raidas' also thrived. After Aurangzeb's austerity, artists moved to Provincial Mughal centres like Awadh (Haji Madni).\n\nMain Characteristics: (1) Naturalistic portraiture and realistic anatomy; (2) Fine calligraphy and ornate floral/gold borders (hashiya); (3) Realistic depiction of birds, animals, and court splendour; (4) Three-dimensional perspective and delicate shading; (5) Crowded yet well-organized historical scenes.\n\nAppreciation — Kabir and Raidas: Artist: Ustad Faquirullah Khan | Period: Shah Jahan (c. 1640 CE) | Medium: Water colour on paper (Tempera) | Collection: National Museum, New Delhi. Composition: Saint Kabir weaves cloth on a ground-stretched handloom outside a modest mud hut while Saint Raidas sits opposite on a woven mat holding a rosary. The muted monochromatic brown-and-ochre palette avoids courtly pomp and radiates humility, spiritual brotherhood, and quiet Indian rural dignity, framed within a delicate Mughal floral border.",
        "tip": "Structure chronologically: Humayun -> Akbar -> Jahangir (Golden Age) -> Shah Jahan -> Provincial Mughal."
      }
    ]
  },
  {
    "chapterId": 4,
    "chapterTitle": "Chapter 4: Deccan School of Painting",
    "weightageNote": "CBSE Board-Style Practice Focus: Classic 2-Mark comparison ('Chand Bibi Playing Polo' vs Jodhpur 'Chaugan Players'), plus 2M/6M on Hyderabad & Golconda Deccan School aesthetics.",
    "questions": [
      {
        "id": "pyq-4-1",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Identify the sub-school of the Deccan painting 'Hazrat Nizamuddin Auliya and Amir Khusro'.",
        "a": "Hyderabad sub-school (Deccan School of Painting, c. 1750–1770 CE; Artist: Unknown).",
        "tip": "Remember both Deccan prescribed artworks have Artist = Unknown (Hyderabad = Nizamuddin Auliya; Golconda = Chand Bibi)."
      },
      {
        "id": "pyq-4-2",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How is 'Chand Bibi Playing Polo (Chaugan)' (Golconda) different in composition from Dana's 'Chaugan Players' (Jodhpur)?",
        "a": "In Golconda's 'Chand Bibi Playing Polo', four royal women ride four differently coloured horses (white, yellow, black, brown) on an undulating green hillside, directed by a standing female referee in purple below. The foreground features a silvery lotus pond with pink lotuses and white wading birds, and the high horizon displays rocky Deccan hills, forts, and palaces. In contrast, Jodhpur's 'Chaugan Players' has six riders on a flat pistachio-green ground with no referee, lotus pond, or fort horizon.",
        "tip": "This comparison is a favourite CBSE Board question—memorize the 4 exact differences!"
      },
      {
        "id": "pyq-4-3",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "Describe the spiritual atmosphere and visual symbolism in 'Hazrat Nizamuddin Auliya and Amir Khusro'.",
        "a": "Seated on a yellow woven mat on a peaceful terrace, the white-bearded Sufi saint Hazrat Nizamuddin Auliya wears a simple green robe and Sufi cap with a radiant golden rayed halo behind his head signifying spiritual enlightenment. Opposite him, his disciple Amir Khusro kneels in a floral yellow robe playing a stringed instrument as devotional musical offering. Between them rest a red-bound holy book, a brass lamp/incense holder, and an offering tray, backed by blooming red flowers against a tranquil blue sky.",
        "tip": "Highlight the Guru-Shishya / Pir-Murid devotion and the golden rayed halo."
      },
      {
        "id": "pyq-4-4",
        "marks": 6,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (6 Marks)",
        "q": "Explain the origin, development, and unique characteristics of the Deccan School of Miniature Painting. Appreciate 'Chand Bibi Playing Polo (Chaugan)' in detail.",
        "a": "Origin & Development: The Deccan School flourished from the 16th to 19th centuries CE in the southern sultanates of Bijapur, Ahmednagar, Golconda, and later Hyderabad. It evolved independently from Mughal art by synthesizing Persian, Turkish, Vijayanagara/South Indian, and later Mughal elements.\n\nMain Characteristics: (1) Jewel-like, rich, luminous colour harmonies (deep lapis blues, lush greens, gold, rich reds); (2) Tall, graceful, elongated human figures with ornate floral Deccani textiles; (3) Dreamy, poetic, high-horizon landscapes with rocky hills, forts, and domed palaces; (4) Decorative foregrounds featuring lotus ponds and birds; (5) Themes celebrating Sufi mysticism, royal leisure, and courageous queens.\n\nAppreciation — Chand Bibi Playing Polo (Chaugan): Artist: Unknown | Sub-school: Golconda (c. 1750 CE) | Medium: Water colour on paper (Tempera) | Collection: National Museum, New Delhi. Depicts Queen Chand Bibi and three companions playing polo on white, yellow, black, and brown horses converging on a white ball, with a purple-clad referee below, a lotus-and-heron pond in the foreground, and a rocky fort horizon under a blue moonlit sky.",
        "tip": "Mention the 4 main Deccan centres: Bijapur, Ahmednagar, Golconda, and Hyderabad."
      }
    ]
  },
  {
    "chapterId": 5,
    "chapterTitle": "Chapter 5: Bengal School & Indian National Flag",
    "weightageNote": "CBSE Board-Style Practice Focus: Guaranteed questions every year! Includes Bengal School Wash Technique, Contribution of Artists to Freedom Movement, Evolution of Indian National Flag (1906, 1921, 1947), and appreciation of 'Journey's End', 'Shiv and Sati', 'Radhika', or 'Meghdoot'.",
    "questions": [
      {
        "id": "pyq-5-1",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "On which date was the present Indian National Flag adopted by the Constituent Assembly, and what is its standard length-to-width ratio?",
        "a": "Adopted on 22 July 1947; standard length-to-width ratio is 3 : 2.",
        "tip": "Never confuse 22 July 1947 (flag adoption) with 15 August 1947 (Independence Day)."
      },
      {
        "id": "pyq-5-2",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Who painted 'Journey's End' (1913) and what distinctive technique did he pioneer?",
        "a": "Abanindranath Tagore — he pioneered the Japanese-influenced Water colour Wash and Tempera technique of the Bengal School.",
        "tip": "Abanindranath Tagore = Father of Bengal School + Wash Technique."
      },
      {
        "id": "pyq-5-3",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "Explain the symbolic meaning of the three colour bands and the Ashoka Chakra in the Indian National Flag.",
        "a": "Indian Saffron (top) symbolizes courage, strength, and selfless sacrifice. White (middle) stands for truth, peace, and purity. India Green (bottom) represents fertility, growth, and auspiciousness. The 24-spoked Navy Blue Ashoka Chakra at the centre (taken from the Sarnath Lion Capital) symbolizes Dharma (righteousness), continuous progress ('motion is life'), and the 24 hours of the day.",
        "tip": "Always state the exact count: '24 spokes' and 'Navy Blue' (not black) and 'Sarnath Lion Capital'."
      },
      {
        "id": "pyq-5-4",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How does Abanindranath Tagore evoke deep human pathos in 'Journey's End'?",
        "a": "Through the poignant image of an overloaded desert camel collapsing onto the sands at twilight. Its folded forelegs, strained hind legs, stretched neck, half-closed eyes, and slightly open mouth express silent pain and lifelong exhaustion. The misty crimson-orange sunset wash merging into dark earthy browns turns the camel into a universal allegory of human toil and the end of life's journey.",
        "tip": "Use the keywords: 'wash technique', 'pathos', 'allegory of lifelong toil', and 'crimson sunset'."
      },
      {
        "id": "pyq-5-5",
        "marks": 6,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (6 Marks)",
        "q": "Describe the origin, nationalist spirit, and main features of the Bengal School of Painting. Also trace the three major stages in the evolution of the Indian National Flag (1906, 1921, 1947).",
        "a": "Bengal School Origin & Features: Emerged in early 20th-century Calcutta under E.B. Havell and Abanindranath Tagore as a Swadeshi cultural revival against colonial British academic art. Drawing inspiration from Ajanta murals, Rajput/Mughal miniatures, and Japanese wash technique, artists like Nandalal Bose, M.A.R. Chughtai, and Ram Gopal Vijaivargiya created misty, poetic, deeply Indian artworks filled with linear rhythm, soft atmospheric washes, and literary/mythological themes.\n\nEvolution of Indian National Flag:\n1. First Stage (1906 — Calcutta Flag): Hoisted 7 Aug 1906 at Parsee Bagan Square, Calcutta. Three horizontal bands—Green (8 white lotuses), Yellow ('Vande Mataram' in Devanagari), Red (white Sun and Crescent).\n2. Middle Stage (1921 — Pingali Venkayya / Gandhi Flag): Designed by Pingali Venkayya at Bezwada. Featured White (peace/other communities), Green, and Red bands with a blue Charkha (spinning wheel) across them symbolizing self-reliance.\n3. Final Stage (1947 — Present Tiranga): Adopted 22 July 1947 (ratio 3:2). Saffron (courage/sacrifice), White (truth/peace), Green (growth/prosperity), with the Charkha replaced by the 24-spoked Navy Blue Ashoka Chakra from Sarnath.",
        "tip": "This 6-mark question is a CBSE classic—writing the 3 flag stages with exact years (1906, 1921, 1947) and details guarantees 6/6."
      }
    ]
  },
  {
    "chapterId": 6,
    "chapterTitle": "Chapter 6: Modern Indian Paintings",
    "weightageNote": "CBSE Board-Style Practice Focus: Focuses on Modern Trends in Indian Art — Raja Ravi Varma (Academic Oil), Jamini Roy (Folk Revival), Amrita Sher-Gil (Rural Post-Impressionism), and M.F. Husain (Faceless Universal Mother Teresa).",
    "questions": [
      {
        "id": "pyq-6-1",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Which Bengal rural folk tradition inspired Jamini Roy's 'Mother and Child'?",
        "a": "Kalighat Patua (Patachitra) folk art of rural Bengal.",
        "tip": "Jamini Roy = Kalighat Patua folk art + bold black outlines + flat colours + huge almond eyes."
      },
      {
        "id": "pyq-6-2",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Why did M.F. Husain leave Mother Teresa's face blank/dark in his 'Mother Teresa' painting?",
        "a": "To elevate her beyond an individual portrait into a universal symbol of selfless motherhood, compassion, and care for suffering humanity.",
        "tip": "Keywords: 'universal motherhood', 'iconic white sari with blue border'."
      },
      {
        "id": "pyq-6-3",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How did Raja Ravi Varma fuse European academic oil technique with Indian mythology in 'Rama Vanquishing the Pride of the Ocean'?",
        "a": "Raja Ravi Varma used European oil-on-canvas realism—accurate human anatomy, dramatic chiaroscuro (light and shadow), perspective, and churning white-foamed ocean waves—to depict the Valmiki Ramayana scene where an angered Lord Rama draws his bow on coastal rocks while Ocean God Varuna and his consorts rise pleadingly from the sea.",
        "tip": "Mention 'Oil on canvas' and 'Sri Chitra Art Gallery, Thiruvananthapuram'."
      },
      {
        "id": "pyq-6-4",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "Describe the compositional framing and rural dignity captured in Amrita Sher-Gil's 'Haldi Grinders' (1940).",
        "a": "Two dark-green vertical tree trunks frame the courtyard like a stage curtain, drawing focus to two veiled rural women in vivid green, red, and ivory-white saris turning a stone chakki together to grind turmeric, with a young girl seated in front. By simplifying forms into bold flat colour planes and keeping faces veiled, Sher-Gil honours the quiet collective dignity of Indian village women.",
        "tip": "Mention '1940', 'Oil on canvas', 'NGMA New Delhi', and 'Post-Impressionist flat colour planes'."
      },
      {
        "id": "pyq-6-5",
        "marks": 6,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (6 Marks)",
        "q": "Evaluate the modern trends in Indian painting during the 20th century by comparing the artistic styles of any two prescribed Modern Indian painters (Raja Ravi Varma, Jamini Roy, Amrita Sher-Gil, M.F. Husain).",
        "a": "Modern Indian painting evolved through bold experimentation—moving from colonial academic realism toward indigenous folk roots and expressive modernism.\n\n1. Jamini Roy ('Mother and Child', Tempera, NGMA): Rejected Western oil illusionism and turned to Bengal's Kalighat Patua folk scrolls. Used sweeping bold black outlines, flat unshaded earthy pigments (indigo blue, ochre, terracotta, white dots), and large stylized almond-shaped eyes. The sweeping curved sari border wraps around mother and child as a warm emblem of maternal love.\n\n2. M.F. Husain ('Mother Teresa', Oil & Acrylic on canvas, NGMA): Founding member of the Progressive Artists' Group who blended Cubist/Expressionist flat planes with Indian emotional humanism. His faceless Mother Teresa, instantly recognized by her white sari with blue stripes, shelters orphans and the sick—symbolizing universal compassion.\n\nTogether, these masters proved that modern Indian art could be simultaneously global in form and deeply Indian in soul.",
        "tip": "You can substitute Amrita Sher-Gil or Raja Ravi Varma depending on which two you remember best—just include Medium, Style, Visual Analysis & Collection for both."
      }
    ]
  },
  {
    "chapterId": 7,
    "chapterTitle": "Chapter 7: Graphic Prints",
    "weightageNote": "CBSE Board-Style Practice Focus: Very scoring chapter! Expect 1M MCQs on Printmaking Mediums (Etching/Aquatint/Lithograph), 2M on Social Themes ('Children', 'Of Walls'), and 6M on Contemporary Indian Graphic Prints.",
    "questions": [
      {
        "id": "pyq-7-1",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Match the prescribed Graphic Prints with their artists: (a) Children, (b) Devi, (c) Of Walls, (d) Man, Woman and Tree.",
        "a": "(a) Children — Somnath Hore | (b) Devi — Jyoti Bhatt | (c) Of Walls — Anupam Sud | (d) Man, Woman and Tree — K. Laxma Goud.",
        "tip": "All 4 prescribed Graphic Prints are housed at NGMA, New Delhi!"
      },
      {
        "id": "pyq-7-2",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How does Somnath Hore's 'Children' (1958) act as a powerful protest against the 1943 Bengal Famine?",
        "a": "Using stark monochrome etching with aquatint, Somnath Hore depicts five skeletal, severely malnourished figures (four children clinging to a mother) with sharply protruding ribcages, bloated bellies, stick-thin limbs, and huge hollow staring eyes. Stripping away all decorative beauty, the raw acid-bitten textures mirror real 'wounds' of hunger and social neglect.",
        "tip": "Keywords: '1943 Bengal Famine', 'Etching with Aquatint (1958)', 'skeletal anatomy / protruding ribs'."
      },
      {
        "id": "pyq-7-3",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "Explain the feminist and psychological symbolism in Anupam Sud's 'Of Walls' (1982).",
        "a": "In this stark monochrome lithograph, a woman wrapped in a white sari sits alone against a weathered brick wall covered with faint folk drawings of past domestic joy. Her face is a completely black void, symbolizing the erasure of a widow's identity and voice by social barriers ('walls'). The cropped bare male legs in the lower-right foreground heighten the mood of abandonment, distance, or loss.",
        "tip": "Mention: 'Lithograph (1982)', 'faceless black void', 'brick wall with folk drawings', and 'cropped male legs'."
      },
      {
        "id": "pyq-7-4",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How does Jyoti Bhatt blend folk art, Tantric symbolism, and modern printmaking in 'Devi' (1970)?",
        "a": "Jyoti Bhatt combines a frontal folk-style face of Goddess Devi (adorned with cheek flowers and a single vivid crimson bindi) with a deeply textured brown coiled Kundalini serpent body below. Inside two dark circular coils sit finely etched folk figures symbolizing cosmic union, flanked by calligraphic inscriptions—fusing Gujarat folk heritage with Baroda intaglio printmaking.",
        "tip": "Don't forget the single bright red bindi contrast on an otherwise monochrome/brown etched print!"
      },
      {
        "id": "pyq-7-5",
        "marks": 6,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (6 Marks)",
        "q": "Discuss the development of contemporary Indian Graphic Printmaking and critically appreciate any two prescribed Graphic Prints from your syllabus.",
        "a": "Contemporary Indian printmaking gained momentum in the mid-20th century through art centres like Santiniketan, Baroda, and Delhi's Group 8, enabling artists to use intaglio (etching, aquatint) and lithography for bold social critique and indigenous symbolism.\n\n1. 'Man, Woman and Tree' by K. Laxma Goud (Etching & Aquatint, 1980–90, NGMA): Celebrates rural Telangana intimacy and harmony with nature. A village woman in a dotted sari and a mustachioed man gaze quietly at each other as their lower bodies merge organically into finely hatched bushes beneath four tall, lacy-canopied trees.\n\n2. 'Of Walls' by Anupam Sud (Lithograph, 1982, NGMA): Addresses female isolation and widowhood. A hooded woman with a pitch-black faceless void sits beside a brick wall etched with faded folk motifs, contrasted with cropped bare legs in the foreground.\n\nBoth works demonstrate masterful control over monochrome tonal textures and deeply empathetic Indian storytelling.",
        "tip": "Always state the exact printmaking medium for each print (Etching & Aquatint vs Lithograph)."
      }
    ]
  },
  {
    "chapterId": 8,
    "chapterTitle": "Chapter 8: Modern Indian Sculptures",
    "weightageNote": "CBSE Board-Style Practice Focus: Expect 1M MCQs on Materials (Bronze / Cement-Concrete / Oxidised Copper), 2M on Dignity of Labour ('Triumph of Labour') or 'Cries Unheard', and 6M on Modern Indian Sculpture.",
    "questions": [
      {
        "id": "pyq-8-1",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "Which sculptor created 'Santhal Family' (1938), what medium did he use, and where is it located?",
        "a": "Ramkinkar Baij | Medium: Cement and Concrete (with laterite pebbles) | Location: Kala Bhavana, Visva-Bharati University, Santiniketan.",
        "tip": "Remember: Santhal Family is the ONLY prescribed sculpture in Santiniketan (all other 3 are at NGMA, New Delhi)."
      },
      {
        "id": "pyq-8-2",
        "marks": 1,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (1 Mark)",
        "q": "What unique materials and technique did P.V. Janakiram use for his 1970 sculpture 'Ganesha'?",
        "a": "Oxidised copper sheets, tin, and welded copper wires using the hammered repoussé sheet-metal technique.",
        "tip": "Keywords: 'Madras Art Movement', 'Oxidised copper & wires', 'Repoussé technique'."
      },
      {
        "id": "pyq-8-3",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How does Debi Prasad Roy Chowdhury glorify the dignity of manual labour in 'Triumph of Labour' (1954)?",
        "a": "Sculpted in bronze and cement with Rodin-inspired anatomical realism, four bare-bodied, muscular Indian labourers strain together using long wooden poles as levers to move a massive rock. Their unified diagonal thrust, tense sinews, and collective grit elevate ordinary working-class Indians into heroic nation-builders, proving that unity overcomes impossible obstacles.",
        "tip": "Mention both locations: NGMA New Delhi & Marina Beach, Chennai."
      },
      {
        "id": "pyq-8-4",
        "marks": 2,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (2 Marks)",
        "q": "How do form and gesture express human anguish in Amarnath Sehgal's 'Cries Unheard' (1958)?",
        "a": "Amarnath Sehgal casts three drastically elongated, emaciated bronze figures—a man, woman, and child—standing on a flat base. Their stick-thin arms shoot skyward and their hollow mouths gape open in silent screams for justice. Echoing modernist expressionism, the stripped-down gaunt silhouettes create an unforgettable plea against poverty and social indifference.",
        "tip": "Mention: '1958', 'Bronze', 'President of India Award', and '3 figures (man, woman, child)'."
      },
      {
        "id": "pyq-8-5",
        "marks": 6,
        "tag": "CBSE BOARD-STYLE PRACTICE QUESTION (6 Marks)",
        "q": "Trace the journey of Modern Indian Sculpture from academic monumental realism to indigenous experimentation by appreciating any two prescribed sculptures from your syllabus.",
        "a": "Modern Indian sculpture broke away from colonial portrait busts to celebrate Indian workers, tribal vitality, humanist protest, and temple craft.\n\n1. 'Santhal Family' by Ramkinkar Baij (1938, Cement & Concrete with laterite pebbles, Kala Bhavana, Santiniketan): Widely hailed as India's first truly modern outdoor sculpture. Using rugged, affordable local concrete instead of marble or bronze, Baij depicts a striding tribal Santhal man carrying a balanced shoulder-pole (with a child in one basket and belongings in the other), his wife beside him, and a family dog trotting underneath. Its rough earthy texture blends organically with nature.\n\n2. 'Ganesha' by P.V. Janakiram (1970, Oxidised Copper, Tin & Copper Wires, NGMA New Delhi): A pioneer of the Madras Art Movement, Janakiram adapted traditional South Indian temple metal repoussé (kavacha) into sleek contemporary sculpture. His frontal Ganesha features a geometric crown encircled by a wire halo, swirling ears, curving trunk, and welded linear wire patterns.\n\nBoth works showcase bold material innovation rooted deeply in Indian cultural identity.",
        "tip": "Contrasting two totally different mediums (e.g., Concrete outdoor 'Santhal Family' vs Metal Repoussé 'Ganesha', or Bronze 'Triumph of Labour' vs 'Cries Unheard') impresses CBSE examiners."
      }
    ]
  }
];
