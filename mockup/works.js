/* Screen-Wise works list.
   One entry per work. Adding a work = adding an entry here; the home grid and
   the work page (work.html?id=...) are built from this list.

   Fields:
     id        short name used in the link: work.html?id=<id>
     title     may include <em> for film titles
     makers    list of names; names with a "person" key link to their profile
     year      year of release or publication
     strand    "research" | "students" | "friends"   (used by the filter)
     form      e.g. "Video essay", "Essay film", "Videographic dissertation"
     level     optional, for student work (e.g. "Year 4 · SCQF 10")
     venue     where it was published, optional
     duration  optional, e.g. "19 min"
     thumb     image in thumbs/, optional (a designed card is shown without one)
     video     { kind: "vimeo" | "panopto" | "link", src }
     abstract  list of paragraphs
     keywords  list
     cite      citation text, optional
     links     list of { label, href }, optional
*/

window.SCREEN_WISE_WORKS = [
  {
    id: "waking-examined-after-lives",
    title: "<em>Waking/Examined-After/Lives</em>: Later-Links and (Re)Rendering the Rem[AI]ns of Film-Philosophy",
    shortTitle: "<em>Waking/Examined-After/Lives</em>",
    makers: [{ name: "David H. Fleming", person: "david-fleming" }],
    year: 2026,
    strand: "research",
    form: "Essay film",
    venue: "<em>[in]Transition</em> 13:1",
    duration: "19 min",
    thumb: "thumbs/1107062436.jpg",
    video: { kind: "vimeo", src: "https://player.vimeo.com/video/1107062436?badge=0&autopause=0&dnt=1" },
    abstract: [
      "Hyphenating a global corpus of films featuring real philosophers, “Waking/Examined-After/Life” film-philosophically (de)monstrates how media determine philosophy's condition. Symptomatically situating itself within an intensifying turn in the AI imaging revolution, its ‘fractalactic’ media archaeology of the present perceptively uncovers recursive entanglements of image, technology, and philosophical expression.",
      "This work represents a convergence of critical and creative research into AI ethics, the treatment of global philosophers on film, film and death projects, and experimental media archaeology through video essaying means. It was first produced for and presented at the <em>Film-Philosophy</em> conference in Malta in 2025, and thereafter published in <em>[in]Transition</em> in 2026."
    ],
    keywords: ["Film-Philosophy", "Philosophers on Film", "Death and Rebirth", "Media Archaeology", "Digital Monstration", "Philosophy of Technology", "Fractalactic"],
    cite: "Fleming, D. Hamilton (2026) <em>Waking/Examined-After/Lives: Later-Links and (Re)Rendering the Rem[AI]ns of Film-Philosophy</em>. <em>[in]Transition</em> 13:1.",
    links: [
      { label: "Read in [in]Transition", href: "https://doi.org/10.16995/intransition.24775" },
      { label: "Film-Philosophy conference 2025", href: "https://www.um.edu.mt/events/filmphilosophyconf2025/" }
    ]
  },
  {
    id: "neo-morph-ai-us",
    title: "<em>Neo-Morph{AI/us}</em>: Keanu Reeves* Dreams (of Plasmatic Filmosophy)",
    shortTitle: "<em>Neo-Morph{AI/us}</em>",
    makers: [{ name: "David H. Fleming", person: "david-fleming" }],
    year: 2026,
    strand: "research",
    form: "Video essay",
    venue: "Under consideration at <em>Screenworks</em>",
    video: { kind: "vimeo", src: "https://player.vimeo.com/video/1181203980?h=9007b3aa28&badge=0&autopause=0&dnt=1" },
    abstract: [
      "Based on a real dream ‘starring’ the movie star Keanu Reeves that went on to structure an actual university lesson, this gonzo film-philosophy essay materially thinks through the ethics of AI filmmaking and the complex entanglements of minds and media, cognition and celebrity culture."
    ],
    keywords: ["Dream Media", "Film Philosophy", "Keanu Reeves", "AI filmmaking", "Media Ecologies and the Unconscious", "Celebrity Studies", "Philosophers on Film"]
  },
  {
    id: "danse-macabre",
    title: "<em>Danse Macabre</em>: Of the Dying and Death of Philosophers on Film…",
    shortTitle: "<em>Danse Macabre</em>",
    makers: [{ name: "David H. Fleming", person: "david-fleming" }],
    year: 2025,
    strand: "research",
    form: "Screenwork",
    venue: "<em>Screenworks</em> 16:19",
    duration: "24 min",
    thumb: "thumbs/1107052508.jpg",
    video: { kind: "vimeo", src: "https://player.vimeo.com/video/1107052508?badge=0&autopause=0&dnt=1" },
    abstract: [
      "<em>Danse Macabre</em> is a screenwork that invites viewers to interrogate how philosophy’s oral origins and traditions have become remixed and remediated by ever new forms of media and techne. While there are countless books and articles that work to describe and define the qualities and operations of film-philosophy, <em>Danse Macabre</em> creatively deploys the video essay form to reflexively fabricate an illustrative case in point.",
      "The stylistic form exposes how different technologies and artefactual forms have always served as vanishing or withdrawn mediators, qua the material (pre)conditions of philosophising, while allowing video essaying to (media archaeologically) surface as a meta example of screen-philosophy in action. As such, to intercept the mathematical set theory ontologically repurposed by Alain Badiou—the philosopher who incidentally kicks-off this video essay—we might recognise <em>Danse Macabre</em> as a work that demonstrates belonging to its own category or set {of philosophical films that do or perform philosophy}. A feature that also makes it the first work, to my knowledge, to employ a large corpus of films about/featuring real philosophers to make its film-philosophy point. A formal stylistic method I call fractalactic film-philosophy.",
      "Published in <em>Screenworks</em> (September 2025), first screened at the Film-Philosophy conference in Espinho, Portugal, in 2024."
    ],
    keywords: ["Film-Philosophy", "Philosophers on film", "Death & Philosophy", "Dying", "Slavoj Žižek", "Confucius", "Ludwig Wittgenstein", "Jacques Derrida"],
    cite: "Fleming, D. Hamilton (2025) <em>Danse Macabre: of the Dying and Death of Philosophers in Film…</em> <em>Screenworks</em> 16:19 (September).",
    links: [{ label: "Read in Screenworks", href: "https://www.screenworks.org.uk/archive/volume-16-1/danse-macabre" }]
  },
  {
    id: "novum-body-horror",
    title: "The Novum in 2020–2025 Body Horror Films",
    makers: [{ name: "Anfisa Ihnatova" }],
    year: 2026,
    strand: "students",
    form: "Videographic dissertation",
    level: "Year 4 · SCQF 10",
    duration: "32 min",
    video: { kind: "panopto", src: "https://stirling.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=922f110a-8b48-421d-b1e7-b4c700d0e692&autoplay=false&offerviewer=true&showtitle=false&showbrand=false&captions=false&interactivity=all" },
    abstract: [
      "Feminist film theory continues to address gendered oppression both in society and on screen. While the concepts of the novum and cognitive estrangement are well established within science fiction studies, their application beyond this genre remains limited. This project identifies a research gap in the use of body horror as a form capable of producing estrangement through embodied transformation, and in its potential to contribute to the development of the female gaze.",
      "The aim of this dissertation is to examine how contemporary body horror films (2020–2025) mobilise the novum through visual metaphor in order to construct a female gaze that exposes and resists structures of women’s oppression. The methodology combines film and cultural theory, drawing on the works of de Beauvoir, Metz, Williams, Suvin, hooks, and Soloway, applied through video editing to a cross-cultural corpus of five films: <em>Bad Hair</em> (2020), <em>Huesera: The Bone Woman</em> (2022), <em>Tiger Stripes</em> (2023), <em>The Substance</em> (2024) and <em>Companion</em> (2025).",
      "Shortlisted for the Dee Amy-Chinn Prize and winner of the Best Dissertation award, 2026."
    ],
    keywords: ["Body horror", "Female gaze", "Novum", "Feminist film theory", "Videographic research"],
    reflection: {
      heading: "Student testimonial",
      intro: "After graduating, Anfisa wrote to the Film &amp; Media staff about making the film:",
      quote: "My dissertation was shortlisted for the Dee Amy-Chinn Prize and won the Best Dissertation award, and I genuinely believe that it happened only because of your guidance, feedback, and the way you encouraged me to approach the research. Your support made a huge difference to my academic journey. Thank you for inspiring me through all the fascinating modules you taught. After taking your Film Philosophy module, I really found myself diving much deeper into film theory, and it completely changed the way I think about cinema. It has genuinely shaped my interests."
    },
    feedback: [
      ["Introduction", "This is a very strong and engaging introduction that immediately draws the viewer in. The use of videographic techniques (like replaying and reworking a key scene) works really well to set up your core ideas around femininity, violence, and the gaze. The combination of film material and critical references creates a layered and thoughtful opening that feels both creative and academically grounded. You also do a great job of clearly outlining the structure of your project and the five films you\u2019ll be analysing. The central idea of women as \u201cother\u201d is communicated clearly and provides a strong thread running through the work. Overall, this is a well-structured and original introduction that sets up the project effectively."],
      ["Literature review", "This is an excellent literature review that shows a deep and confident engagement with key theories and debates. You clearly understand the material and are able to explain and use it in a way that supports your argument throughout the project. The use of references is consistent and helps to support and strengthen your arguments throughout. This section weaves these ideas together in a really productive manner, demonstrating your ability to build a strong conceptual framework that underpins the video essay. The connections between concepts feel purposeful and well thought through, helping to create a clear and compelling narrative. Overall, this is a very strong and well-executed section."],
      ["Methodology", "Your use of the video essay format is a real strength of this project. It\u2019s clear that you\u2019ve thought carefully about how form and content work together, and the result is a cohesive and high-quality piece. The way you combine theory, film analysis, and visual storytelling shows a strong understanding of videographic research methods. There\u2019s also a clear sense of \u201cmaterial thinking\u201d here\u2014your ideas are not just explained but explored through the audiovisual form itself. Overall, this is a very strong methodological approach that adds real depth to your work."],
      ["Findings", "The analysis across your five chosen films is consistently strong, thoughtful, and engaging. You\u2019ve selected a really effective range of texts, and you handle them with both depth and balance. Each film contributes something meaningful to your overall argument about body horror, femininity, and resistance. Each case study is handled with care and insight. For example, your reading of <em>Bad Hair</em> as engaging with racism, beauty standards, and bodily control is particularly strong, while your discussion of <em>Huesera</em> brings out complex ideas around reproduction, identity, and social norms. The way <em>Tiger Stripes</em> and <em>The Substance</em> act as bookends is also very effective, especially in how they explore different cultural contexts of womanhood, the body, and the gaze. <em>The Companion</em> adds another interesting dimension by framing the female body as commodified and denied subjectivity.</p><p>There are some areas where the analysis could go even further; for instance, engaging more with embodied or phenomenological approaches (such as the work of Vivian Sobchack or Jennifer Barker) could deepen the discussion of physical and sensory experience. Similarly, the brief shift toward dream theory in the conclusion feels slightly less grounded compared to the rest of the work. However, these are relatively minor points within what is overall a very strong and insightful analysis. Well done!"],
      ["Conclusion", "The conclusion is strong and brings the project together in a clear and thoughtful way. Returning to the opening ideas helps give the work a sense of cohesion, and you show a good understanding of what your findings mean in a broader context. There\u2019s a reflective quality here that works well, especially in how you think about what these films do and how they operate within the world."],
      ["Reference list", "Your reference list shows strong engagement with a wide range of relevant sources, reflecting both the breadth and depth of your research. The formatting is appropriate and consistent. There is perhaps room to include more phenomenological perspectives to further support some of your analytical directions, but overall the range and quality of sources used is very good."]
    ]
  },
  {
    id: "spinning-the-web",
    title: "“Every creak, every groan, every tap in the wall, you'll think of me”: Spinning the Web of Trans*-Horror Metaphors in <em>Cobweb</em> (2023)",
    shortTitle: "Spinning the Web of Trans*-Horror Metaphors in <em>Cobweb</em>",
    makers: [{ name: "Darren Elliott-Smith", person: "darren-elliott-smith" }],
    year: 2024,
    strand: "research",
    form: "Video essay",
    venue: "<em>Monstrum</em>, December 2024",
    thumb: "../images/darren-cobweb.png",
    video: { kind: "link", src: "https://www.monstrum-society.ca/journal--revue.html" },
    abstract: [
      "As the Queer Horror Film and TV sub-genre matures, its focus turning to sub-cultural fears and anxieties within LGBTQIA+ communities, the hope that a more enlightened approach to queer fears might be more inclusive in their representations and metaphors also grows.",
      "The recent release <em>Cobweb</em> (Samuel Bodin, 2023) arguably does exactly this. Bodin’s film is a competently directed hidden monster/haunted house fusion that is academically literate in its approach to Horror/Gothic allegories. However, despite its attempts at symbolically materialising the trauma and anguish of the oppressed young trans* body—via its central protagonist Peter (Woody Norman)—its frequently on-the-nose metaphors of gendered-doubling run the risk of offering up a paint-by-numbers approach to LGBTQ-adjacent Horror that fails to capture the nuances of queer and trans* existence."
    ],
    keywords: ["Queer horror", "Trans identities", "Trans monsters", "Trans Otherness"]
  },
  {
    id: "queer-wolves",
    title: "<em>Queer Wolves and Wolf-Girlz and Were-Bears – Oh My!</em>",
    makers: [{ name: "Darren Elliott-Smith", person: "darren-elliott-smith" }],
    strand: "research",
    form: "Video essay (excerpt)",
    duration: "9 min",
    thumb: "thumbs/809086950.jpg",
    video: { kind: "vimeo", src: "https://player.vimeo.com/video/809086950?badge=0&autopause=0&dnt=1" },
    abstract: [
      "This video essay examines how the werewolf figure in queer horror film and television allows for both a celebration of shared Otherness and a complex negotiation of associated shame. The work argues that the presence of the werewolf in this subgenre facilitates a paradoxical celebration of repressed homosexuality alongside a disavowal of problematic gender tropes."
    ],
    keywords: ["Queer horror", "Queer sexualities", "Queer monsters", "Werewolf", "Repressed homosexuality"]
  },
  {
    id: "anno-trains",
    title: "Trains in the Work of Hideaki Anno",
    makers: [{ name: "River Seager", person: "river-seager" }],
    strand: "research",
    form: "Video essay",
    venue: "<em>[in]Transition</em>",
    video: { kind: "link", src: "https://intransition.openlibhums.org/article/id/17342/" },
    abstract: [
      "This video essay explores recurring imagery of trains in the work of Hideaki Anno. By linking together disparate audio and sound effects from Anno’s TV and cinema, it attempts to explore Anno’s coiled, labyrinthine train space, and chart its phantom contours. It begins by analysing train carriages as a site of mental unrest in <em>Neon Genesis Evangelion</em> (1996). It then contextualizes Anno’s train fixation within film and Japanese history more broadly. In its conclusion, it looks at Anno’s live-action works, before ending on a scene from episode four of Evangelion which uses a train station for a moment of stasis and reconciliation."
    ],
    keywords: ["Japanese cinema", "Hideaki Anno", "Trains", "Modernism"]
  },
  {
    id: "flow-job",
    title: "<em>FLOW/JOB</em>: A Video Essay on the Pornographic Facial Portraiture of Joey Stefano",
    shortTitle: "<em>FLOW/JOB</em>",
    makers: [{ name: "Darren Elliott-Smith", person: "darren-elliott-smith" }],
    year: 2017,
    strand: "research",
    form: "Video essay",
    venue: "<em>[in]Transition</em> 4.4",
    duration: "18 min",
    thumb: "thumbs/221432840.jpg",
    video: { kind: "vimeo", src: "https://player.vimeo.com/video/221432840?h=4cc540da38&dnt=1" },
    abstract: ["A video essay considering the facial portraiture of Joey Stefano films and concepts of active/passive sexual binaries."],
    keywords: ["Porn Studies", "Queer Identities", "Masculinity/Femininity", "Gender Studies"],
    links: [{ label: "Read in [in]Transition", href: "http://mediacommons.org/intransition/2018/01/1" }]
  },
  {
    id: "memento-film-philosophy",
    title: "<em>Memento</em> as Film-Philosophy",
    makers: [{ name: "Year 3 student" }],
    year: 2023,
    strand: "students",
    form: "Video essay",
    level: "Year 3 · SCQF 9",
    video: { kind: "panopto", src: "https://stirling.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=bf2b3a03-c076-4027-be4a-afa50108bd33&autoplay=false&offerviewer=true&showtitle=false&showbrand=false&captions=false&interactivity=all" },
    abstract: ["A short-form coursework video essay (5–7 minutes) from the Global Film Philosophy module, 2022/23."],
    keywords: ["Film-Philosophy", "Memory", "Christopher Nolan"]
  },
  {
    id: "jurassic-park-film-philosophy",
    title: "Evolution of Film Philosophy: <em>Jurassic Park</em>",
    makers: [{ name: "Year 3 student" }],
    year: 2022,
    strand: "students",
    form: "Video essay",
    level: "Year 3 \u00b7 SCQF 9",
    video: { kind: "panopto", src: "https://stirling.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=65b88514-47d0-4e1d-a303-adf9014bdcc3&autoplay=false&offerviewer=true&showtitle=false&showbrand=false&captions=false&interactivity=all" },
    abstract: ["A short-form coursework video essay (5\u20137 minutes) from the Global Film Philosophy module, 2021/22."],
    keywords: ["Film-Philosophy", "Evolution", "Steven Spielberg"]
  },
  {
    id: "children-of-men-film-philosophy",
    title: "Film Philosophy in <em>Children of Men</em>",
    makers: [{ name: "Year 3 student" }],
    year: 2021,
    strand: "students",
    form: "Video essay",
    level: "Year 3 \u00b7 SCQF 9",
    video: { kind: "panopto", src: "https://stirling.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=b4c8522c-cc25-4ae9-a9a8-ad9a012111a0&autoplay=false&offerviewer=true&showtitle=false&showbrand=false&captions=false&interactivity=all" },
    abstract: ["A past coursework example from the Global Film Philosophy module (FMSU9GP), 2020/21."],
    keywords: ["Film-Philosophy", "Alfonso Cuar\u00f3n", "Dystopia"],
    reflection: {
      heading: "How it was made",
      intro: "After marking, the essayist was asked about their production process, and how it compared to writing an essay:",
      quote: "I must admit that for me, the video-essay probably took me longer to complete [than] the writing [of an essay]! See, the script/written transcript took me 3 days to complete with research included. The voiceover took me a day, with a lot of outtakes! I had to re-record several times and take myself off and come back throughout. Sourcing all clips took me an evening, roughly, and editing took me a couple of days on and off. All in all I would say to leave just over a week for the entire process. The most consuming part would be finding clips to use within your video essay and not repeating scenes!"
    }
  },
  {
    id: "mark-cousins-40-years",
    title: "Mark Cousins on 40 Years of Film at Stirling",
    makers: [{ name: "Mark Cousins" }],
    strand: "friends",
    form: "Film",
    video: { kind: "panopto", src: "https://stirling.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=869da5de-446f-4533-a990-b4c70109a0cd&autoplay=false&offerviewer=true&showtitle=false&showbrand=false&captions=false&interactivity=all" },
    abstract: [
      "As the first university in Scotland to offer the emerging discipline of Film Studies, the University of Stirling has produced almost 50 years' worth of screen-wise graduates who have gone on to make a huge impact on local and international screens and media industries. The influential director and author Mark Cousins made this film to celebrate Film Studies turning 40 at Stirling."
    ],
    keywords: ["Film Studies", "University of Stirling", "Alumni"]
  }
];
