/* ==========================================================================
   YOUR CONTENT — edit this file to make the portfolio yours.
   You never need to touch the HTML/CSS to update text, projects or links.
   ========================================================================== */

const SITE = {
  name: "Mahesh Patil",
  role: "Graphic Designer & Motion Graphic Designer · 11+ yrs",
  // Handwritten script line under the name in the intro.
  heroScript: "Graphic & Motion",
  tagline: "I build brand systems, campaigns, presentations and motion that stay consistent from the first sketch to the final frame.",
  location: "Hyderabad, India",
  email: "hello@maheshpatil.com",
  // WhatsApp number with country code, digits only. Empty = no button.
  whatsapp: "919986566224",
  // Contact form: Web3Forms public access key (messages go to the owner's inbox). Empty = no form.
  formKey: "57b3d10a-0194-41f7-871b-e9173fa20a7d",
  availability: "Open to full-time roles",

  // true = show the "+ Add" placeholder boxes in More Work on the normal link (while work is in progress).
  // Set to false before sharing the site, so empty slots are hidden.
  showPlaceholders: false,

  // Your résumé/CV PDF in assets/. Leave empty ("") to hide the "Download résumé" button.
  resume: "assets/Mahesh-Patil-Resume.pdf?v=20261218b",

  // A PDF version of your portfolio (many companies in India ask for one). Leave "" to hide the button.
  portfolioPdf: "",

  // Companies you've worked for — shown as a strip under the intro.
  brands: ["Genpact", "NetScore Technologies", "Coolpad", "Vivo", "Avantel", "AGX Retail"],
  // Logos for the strip (shown in white). h = height in px, to balance visual weight.
  brandLogos: {
    "Genpact": { src: "assets/images/brands/genpact.svg", h: 36 },
    "NetScore Technologies": { src: "assets/images/brands/netscore.svg", h: 36 },
    "Coolpad": { src: "assets/images/brands/coolpad.svg", h: 20 },
    "Vivo": { src: "assets/images/brands/vivo.svg", h: 17 },
    "Avantel": { src: "assets/images/brands/avantel.svg", h: 24 },
    "AGX Retail": { src: "assets/images/brands/agx-retail.svg", h: 23 },
  },

  // SHOWREEL (60–90 s, strongest shot first). Leave showreel "" to hide the button and section.
  showreel: "",            // YouTube / Vimeo link, or "assets/videos/showreel.mp4"
  showreelLoop: "",        // optional short muted loop (5–10 s mp4, under 3 MB) shown in the section
  showreelPoster: "",      // optional still image for the section
  // What you did in each part of the reel: { time: "0:04", project: "Chai Theory — launch animation", role: "Concept, motion design" }
  showreelBreakdown: [],

  about: [
    "I'm Mahesh Patil, a Graphic Designer and Motion Graphic Designer with 11+ years of experience in branding, motion graphics, video editing and visual storytelling. I create impactful digital and print design using Adobe Creative Suite and AI-powered creative workflows, and have led teams and creative projects for global brands across technology, retail and consumer industries.",
    "I care about clean design, strong storytelling and brand consistency across digital, print and motion. I work closely with marketing, business and IT teams, and use AI tools like ChatGPT, Claude and Google Gemini to explore concepts faster without compromising craft.",
    "I'm looking for my next full-time role as a lead or senior designer, where I can shape a brand's visual voice and help a creative team do its best work.",
  ],

  // About layout: words highlighted in the first paragraph, and labels for the next paragraphs (shown as cards).
  aboutHighlights: ["Graphic Designer and Motion Graphic Designer", "11+ years"],
  aboutLabels: ["How I work", "What I'm looking for"],

  // Highlights. Leave empty [] to hide.
  stats: [
    { value: "11+", label: "Years experience" },
    { value: "6", label: "Companies" },
    { value: "3", label: "Awards" },
  ],

  // Tools, grouped (owner's list, Dec 2026). Same list on the resume.
  toolGroups: [
    { label: "Adobe", items: ["Photoshop", "Illustrator", "Premiere Pro", "After Effects", "InDesign"] },
    { label: "Microsoft", items: ["Word", "Excel", "PowerPoint"] },
    { label: "AI tools", items: ["ChatGPT", "Claude", "Google Gemini", "Google Flow", "Google Vids", "Higgsfield", "ElevenLabs"] },
  ],
  // Tool logos (Simple Icons, CC0 SVGs; trademarks belong to their owners). Tools without one show a 2-letter tile.
  toolIcons: {
    "Photoshop": "assets/images/tools/photoshop.svg",
    "Illustrator": "assets/images/tools/illustrator.svg",
    "InDesign": "assets/images/tools/indesign.svg",
    "Premiere Pro": "assets/images/tools/premiere-pro.svg",
    "After Effects": "assets/images/tools/after-effects.svg",
    "Word": "assets/images/tools/word.svg",
    "Excel": "assets/images/tools/excel.svg",
    "PowerPoint": "assets/images/tools/powerpoint.svg",
    "ChatGPT": "assets/images/tools/chatgpt.svg",
    "Claude": "assets/images/tools/claude.svg",
    "Google Gemini": "assets/images/tools/gemini.svg",
    "ElevenLabs": "assets/images/tools/elevenlabs.svg",
  },

  services: [
    { icon: "✦", title: "Branding & Visual Identity", text: "Brand materials, campaigns, retail and in-store branding, print and social creatives — always on-guideline." },
    { icon: "◎", title: "Motion Graphics", text: "Logo animations, kinetic typography, animated explainers and social motion posts, built around clear visual storytelling." },
    { icon: "▦", title: "Presentations & Digital Design", text: "Executive PowerPoint decks, infographics, banners and user-friendly digital forms." },
    { icon: "★", title: "Creative Leadership", text: "Leading designers and video editors, managing workflows and partnering with marketing, business and IT teams." },
  ],

  // Work history, newest first.
  experience: [
    {
      role: "Lead Consultant (Graphic Designer)",
      company: "Genpact India Pvt. Ltd.",
      dates: "Jul 2023 – Present",
      location: "Hyderabad",
      points: [
        "Create visually engaging PowerPoint presentations, infographics and marketing creatives.",
        "Develop graphics, banners and digital assets aligned with brand guidelines.",
        "Design and enhance digital forms in line with design standards.",
        "Collaborate with business, IT and project teams to deliver creative solutions.",
        "Use AI tools (ChatGPT, Claude, Google Gemini) for concept generation and creative workflows.",
        "Maintain design documentation and quality across all visual deliverables.",
      ],
    },
    {
      role: "Sr. Graphic Designer",
      company: "NetScore Technologies",
      dates: "Sep 2021 – Jun 2023",
      location: "Hyderabad",
      points: [
        "Created presentations, marketing creatives and branding materials for global stakeholders.",
        "Designed motion graphics, videos and digital assets using Adobe Creative Suite.",
        "Worked with the Marketing Director (USA) on visual content and campaigns.",
        "Maintained brand consistency across digital, print and social media.",
        "Used AI and creative tools to improve design quality and streamline workflows.",
      ],
    },
    {
      role: "Graphic Designer & Video Editor (Team Lead)",
      company: "Avantel Limited & Wiki Kids",
      dates: "Jan 2021 – Sep 2021",
      location: "Hyderabad",
      points: [
        "Led a team of designers and video editors to deliver creative projects on time.",
        "Created branding materials, presentations, videos and marketing creatives.",
        "Worked with stakeholders to understand requirements and deliver effective design solutions.",
        "Ensured high-quality output and brand consistency; managed workflows, assets and documentation.",
      ],
    },
    {
      role: "Client Service Executive",
      company: "AGX Retail Pvt. Ltd. & Nachiketha",
      dates: "Aug 2018 – Oct 2020",
      location: "Bangalore",
      points: [
        "Created branding materials, marketing creatives and print designs for retail clients.",
        "Designed brochures, flyers, social media posts and promotional materials.",
        "Worked with clients and internal teams to understand requirements and deliver creative solutions.",
        "Coordinated with vendors, printers and agencies for timely execution.",
        "Managed estimates, cost sheets and artwork in Photoshop, Illustrator and CorelDRAW.",
      ],
    },
    {
      role: "Branding Manager",
      company: "Coolpad India",
      dates: "Nov 2016 – Jul 2018",
      location: "Bangalore",
      points: [
        "Developed branding materials, marketing creatives and promotional campaigns for digital and print.",
        "Created motion graphics, videos and visual content using Adobe Creative Suite.",
        "Worked with cross-functional teams on engaging, brand-consistent designs.",
        "Designed brochures, advertisements, social media creatives and other marketing assets.",
        "Ensured adherence to brand guidelines while driving creative innovation.",
      ],
    },
    {
      role: "Branding Executive",
      company: "Vivo Smartphone India",
      dates: "Dec 2014 – Jun 2016",
      location: "Bangalore",
      points: [
        "Created branding materials, marketing creatives and retail branding assets for digital and print.",
        "Designed brochures, posters, banners, in-store branding and promotional materials.",
        "Worked with sales teams, vendors and agencies for seamless branding execution.",
        "Developed visual concepts and graphics aligned with brand guidelines and marketing goals.",
        "Managed end-to-end execution of branding campaigns with consistent design quality.",
      ],
    },
  ],

  achievements: [
    "2 Bronze Awards at Genpact",
    "HiPo (High Potential) Award at NetScore Technologies",
    "Promoted to Team Lead at Avantel",
    "Promoted to Account Manager at AGX",
  ],

  education: [
    { title: "B.Com", place: "GITAM (Gandhi Institute of Technology and Management)" },
    { title: "Diploma in Animation", place: "Arena Animation" },
  ],

  certifications: ["Adobe Photoshop Certified"],

  languages: ["English (Proficient)", "Hindi (Native)", "Kannada (Native)", "Telugu (Intermediate)"],

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mahesh-patil-14380896" },
    // Add more, e.g. { label: "Instagram", url: "https://www.instagram.com/your-handle" },
  ],
};

/* --------------------------------------------------------------------------
   CASE STUDIES — big projects with their own page (project.html?p=<slug>)
   concept: true   → shows a "Concept project" badge + a note that the brand is fictional
   draft:   true   → hidden on the live site; preview with  index.html?preview
   inProgress: true → public, with an "In progress" badge
   thumbAi: true    → the card cover is AI-generated (adds an "AI concept" tag)
   scriptLabel      → short handwritten word shown next to the title
   sections: each has heading, text (string or list of paragraphs), optional
             list (bullets), images (path or { src, caption, ai: "ChatGPT" }), layout: "grid"
             for 2 columns, and videos (YouTube / Vimeo links)
   -------------------------------------------------------------------------- */
const CASE_STUDIES = [
  {
    slug: "suryana-renewables",
    scriptLabel: "Presentations",   // handwritten word next to the title
    title: "Suryana Renewables",
    concept: true,
    draft: false,
    inProgress: true,
    summary: "A presentation and infographic system for a solar company's annual results.",
    categories: ["graphic", "motion"],
    thumb: "assets/images/concepts/suryana-renewables/ai/boardroom-deck.webp",
    thumbAi: true,
    hero: { src: "assets/images/concepts/suryana-renewables/deck/slide-01.webp", ai: "Claude", tag: "Made with AI", alt: "Cover slide: Suryana FY2026 Results, our strongest year yet, over a solar park at sunrise", caption: "Investor deck cover" },
    colors: ["#0F1B2D", "#FF8A1F"],
    preview: "",
    role: "Presentation design, data visualisation, layout, motion",
    year: "2026",
    tools: ["PowerPoint", "Illustrator", "InDesign", "After Effects"],
    deliverables: ["16-layout PowerPoint template", "15-slide investor deck", "Before/after makeover", "6 infographics", "Annual report spreads", "40s motion summary video"],
    outcome: "In progress — a 16-layout template any employee can use, and a 15-slide results story that reads from the titles alone.",
    decisions: [
      { title: "Action titles", text: "Every title states the takeaway." },
      { title: "One highlight", text: "Only the key number is orange." },
      { title: "Editable charts", text: "Native PowerPoint charts teams can update." },
    ],
    sections: [
      {
        heading: "The brief",
        text: ["Make dense results decks clear in minutes, with one reusable system."],
      },
      {
        heading: "Before / after",
        text: ["Nine bullets and a 3D chart become one clear message."],
        layout: "grid",
        images: [
          { src: "assets/images/concepts/suryana-renewables/deck/slide-16.webp", ai: "Claude", tag: "Made with AI", alt: "Before: a cluttered default slide with nine bullet points and a rainbow 3D chart", caption: "Before" },
          { src: "assets/images/concepts/suryana-renewables/deck/slide-04.webp", ai: "Claude", tag: "Made with AI", alt: "After: rooftop revenue chart with a +75% callout", caption: "After" },
        ],
      },
      {
        heading: "The deck",
        layout: "grid",
        images: [
          { src: "assets/images/concepts/suryana-renewables/deck/slide-02.webp", ai: "Claude", tag: "Made with AI", alt: "KPI cards: revenue, capacity, EBITDA margin, customers", caption: "At a glance" },
          { src: "assets/images/concepts/suryana-renewables/deck/slide-03.webp", ai: "Claude", tag: "Made with AI", alt: "Five-year revenue bar chart with FY26 highlighted", caption: "Revenue" },
          { src: "assets/images/concepts/suryana-renewables/deck/slide-05.webp", ai: "Claude", tag: "Made with AI", alt: "EBITDA margin line chart from 21% to 27%", caption: "Margins" },
          { src: "assets/images/concepts/suryana-renewables/deck/slide-07.webp", ai: "Claude", tag: "Made with AI", alt: "Horizontal bar chart of capacity by state with the top two highlighted", caption: "Footprint" },
          { src: "assets/images/concepts/suryana-renewables/deck/slide-09.webp", ai: "Claude", tag: "Made with AI", alt: "Dark slide with 1.74 million tonnes of CO2 avoided", caption: "Impact" },
          { src: "assets/images/concepts/suryana-renewables/deck/slide-11.webp", ai: "Claude", tag: "Made with AI", alt: "Five-step 90-day rooftop project timeline", caption: "Process" },
          { src: "assets/images/concepts/suryana-renewables/deck/slide-13.webp", ai: "Claude", tag: "Made with AI", alt: "FY2027 roadmap in four quarterly cards", caption: "Roadmap" },
          { src: "assets/images/concepts/suryana-renewables/deck/slide-15.webp", ai: "Claude", tag: "Made with AI", alt: "Closing slide: Power that rises every day", caption: "Closing" },
        ],
      },
      {
        heading: "Mood & infographics",
        layout: "grid",
        images: [
          { src: "assets/images/concepts/suryana-renewables/ai/solar-park-sunrise.webp", ai: "ChatGPT", alt: "Aerial view of a solar park in Rajasthan at sunrise", caption: "Photography mood" },
          { src: "assets/images/concepts/suryana-renewables/ai/infographic-india.webp", ai: "ChatGPT", alt: "Infographic concept with an India map, bar chart and donut chart", caption: "Infographic style" },
        ],
      },
      {
        heading: "Coming next",
        list: ["Template guide", "Infographics", "Annual report spreads", "40s motion video"],
      },
    ],
  },
  {
    slug: "kiro-one",
    scriptLabel: "Product launch",   // handwritten word next to the title
    title: "Kiro One",
    concept: true,
    draft: false,
    inProgress: true,
    summary: "A 360° electric-scooter launch: posters, in-store kit, social and motion.",
    categories: ["graphic", "motion"],
    thumb: "assets/images/concepts/kiro-one/ai/key-visual-v2.webp",
    thumbPosition: "right center",
    thumbAi: true,
    hero: { src: "assets/images/concepts/kiro-one/ai/showroom-kit-v2.webp", ai: "ChatGPT", alt: "Concept of a Kiro One showroom with standee, ceiling danglers, display platform and fascia signage",
            caption: "In-store kit" },
    colors: ["#0B0F14", "#FF8A00"],
    preview: "",
    role: "Launch campaign, retail & in-store branding, print, social, motion graphics",
    year: "2026",
    tools: ["Photoshop", "Illustrator", "After Effects", "Premiere Pro"],
    deliverables: ["Launch key visual", "Posters & flyers", "In-store kit: standee, dangler, shelf strip, signage", "Social posts & teasers", "30s motion launch video"],
    outcome: "In progress — a 360° launch kit: one key visual carried across posters, in-store branding, social and a motion launch video.",
    decisions: [
      { title: "One key visual", text: "The same image from standee to Instagram." },
      { title: "Shop-floor ready", text: "Readable from 3 metres." },
      { title: "Specs as type", text: "Big numbers drive the layouts." },
    ],
    sections: [
      {
        heading: "The brief",
        text: ["Launch a city e-scooter in showrooms, on the street, on social and on video at once."],
      },
      {
        heading: "Visual direction",
        layout: "grid",
        images: [
          { src: "assets/images/concepts/kiro-one/ai/key-visual-v2.webp", ai: "ChatGPT", alt: "Mango-orange electric scooter on a wet night-city street", caption: "Key visual" },
          { src: "assets/images/concepts/kiro-one/ai/poster-series-v2.webp", ai: "ChatGPT", alt: "Three poster layouts with the scooter and blank headline and spec areas", caption: "Poster series" },
        ],
      },
      {
        heading: "Launch film",
        text: ["Every feature, one film. Storyboard, edit, typography and sound direction by me."],
        videos: ["https://youtu.be/6AP5FiuG2Ng"],
      },
      {
        heading: "Topical posts",
        text: ["One idea per occasion, one fixed frame."],
        layout: "grid",
        images: [
          { src: "assets/images/concepts/kiro-one/ai/social-republic-day-v2.webp", ai: "ChatGPT", tagPos: "tr", alt: "Republic Day post: the orange scooter on a wet road at sunset, with India Gate and the flag behind and DAY in tricolour", caption: "Republic Day" },
          { src: "assets/images/concepts/kiro-one/ai/social-environment-day-v2.webp", ai: "ChatGPT", tagPos: "tr", alt: "World Environment Day post: a hand holds a charging plug whose cable grows into a plant, with an orange scooter behind", caption: "Environment Day" },
          { src: "assets/images/concepts/kiro-one/ai/social-diwali-v2.webp", ai: "ChatGPT", tagPos: "tr", alt: "Diwali post: a winding row of diyas lights the road for a rider at night, with the line Light up the road home", caption: "Diwali" },
          { src: "assets/images/concepts/kiro-one/ai/social-launch.webp", ai: "ChatGPT", tagPos: "tr", alt: "Launch post: the scooter riding out of a large zero on an orange background", caption: "Launch" },
          { src: "assets/images/concepts/kiro-one/ai/social-ride-it-home-v4.webp", ai: "ChatGPT", tagPos: "tr", alt: "Pop-out post: the scooter rides out of a phone screen, with the lines Book it on your phone and Ride it home", caption: "Ride it home" },
          { src: "assets/images/concepts/kiro-one/ai/social-city-quieter-v2.webp", ai: "ChatGPT", tagPos: "tr", alt: "Launch post: the orange scooter in a sunset city street, with the line The city just got quieter and a bar with 0 emissions, launching 2026 and 120 km range", caption: "City launch" },
        ],
      },
      {
        heading: "Print & in-store",
        text: ["The same look from poster to shop floor."],
        layout: "grid",
        images: [
          { src: "assets/images/concepts/kiro-one/ai/work-launch-poster.webp", ai: "ChatGPT", tagPos: "tr", alt: "Launch poster: the orange scooter with the line The city just got quieter and three specs", caption: "Launch poster" },
          { src: "assets/images/concepts/kiro-one/ai/work-test-ride-flyer.webp", ai: "ChatGPT", tagPos: "tr", alt: "Test ride week flyer on an orange background", caption: "Flyer" },
          { src: "assets/images/concepts/kiro-one/ai/work-showroom.webp", ai: "ChatGPT", tagPos: "tr", alt: "Showroom with fascia sign, standee and hanging danglers", caption: "Showroom" },
          { src: "assets/images/concepts/kiro-one/ai/work-instore-kit.webp", ai: "ChatGPT", tagPos: "tr", alt: "In-store kit: standee, dangler, shelf strip, counter card and floor sticker", caption: "In-store kit" },
        ],
      },
      {
        heading: "Coming next",
        list: ["Rebuilt versions by hand", "30s launch video"],
      },
    ],
  },
  {
    slug: "kesar-lane",
    scriptLabel: "Festive campaign",   // handwritten word next to the title
    title: "Kesar Lane",
    concept: true,
    draft: false,
    inProgress: true,
    summary: "A Diwali gifting campaign for a home-fragrance brand: social, print and motion.",
    categories: ["graphic", "motion"],
    thumb: "assets/images/concepts/kesar-lane/campaign/card-cover.webp",
    thumbAi: true,
    colors: ["#2A1430", "#E8A33D"],
    preview: "",
    role: "Logo, social design, layout & type",
    year: "2026",
    tools: ["Illustrator", "Photoshop", "AI image tools"],
    deliverables: ["Key visual", "9-post grid", "8-slide carousel", "6 stories", "Festive flyer & poster", "Pop-up stall dangler", "3 motion reels", "9 ad variants", "WhatsApp & email creatives"],
    outcome: "In progress — a 4-week Diwali campaign: 9-post grid, carousel, 6 stories, 3 motion reels and 9 ad variants from one key visual.",
    decisions: [
      { title: "Memories, not sales", text: "Each post links a scent to a memory." },
      { title: "Calm, dark grid", text: "Plum and candlelight stand out in a loud feed." },
      { title: "WhatsApp too", text: "Where small Indian brands actually sell." },
    ],
    sections: [
      {
        heading: "Brand & social",
        text: ["Logo, layout and type by me."],
        layout: "grid",
        images: [
          { src: "assets/images/concepts/kesar-lane/campaign/logo.webp", alt: "Kesar Lane logo: a diya flame rising from lotus leaves above a gold serif wordmark on deep plum", caption: "Logo" },
          { src: "assets/images/concepts/kesar-lane/campaign/post-memory-v2.webp", alt: "Instagram post: Scent of a memory, a hand lights a red glass candle with the Kesar Lane label on a wooden table, with old books, jasmine and a brass diya", caption: "Scent of a memory" },
          { src: "assets/images/concepts/kesar-lane/campaign/post-gifts-v2.webp", alt: "Instagram post: Gifts that glow, two hands hold a plum gift box with a gold ribbon, with lit diyas and marigolds around", caption: "Gifts that glow" },
          { src: "assets/images/concepts/kesar-lane/campaign/post-calm.webp", alt: "Instagram post: Find your moment of calm, a lit candle with the Kesar Lane label on a dark plum background", caption: "Moment of calm" },
        ],
      },
      {
        heading: "Mood images",
        layout: "grid",
        images: [
          { src: "assets/images/concepts/kesar-lane/ai/key-visual.webp", ai: "ChatGPT", alt: "Candle in a glass jar with a brass lid, surrounded by lit clay diyas and marigolds on deep plum fabric", caption: "Key visual" },
          { src: "assets/images/concepts/kesar-lane/ai/gift-box.webp", ai: "ChatGPT", alt: "Open plum gift box with a candle, incense sticks, a brass lotus diya and a blank card", caption: "Gift box" },
        ],
      },
      {
        heading: "The brief",
        text: ["Help a small fragrance brand stand out during Diwali gifting season."],
      },
      {
        heading: "Coming next",
        list: ["Story / WhatsApp status", "Packaging & gift tag", "Bag & thank-you card", "Brand guidelines"],
      },
    ],
  },
  {
    slug: "chai-theory",
    scriptLabel: "Brand launch",   // handwritten word next to the title
    title: "Chai Theory",
    concept: true,
    draft: true,   // set aside Nov 2026 to focus on 3 case studies
    inProgress: true,   // shows an "In progress" badge; remove when the project is finished
    summary: "A 360° launch for a modern Indian chai brand: identity, packaging, campaign and motion.",
    categories: ["graphic", "motion"],
    thumb: "assets/images/concepts/chai-theory/ai/packaging-range.webp",
    thumbAi: true,
    hero: { src: "assets/images/concepts/chai-theory/ai/packaging-range.webp", ai: "ChatGPT", alt: "Five Chai Theory tea boxes in turmeric, red, green, saffron and clay with line-art spices",
            caption: "Packaging direction — AI-generated concept (ChatGPT). Final packaging design in progress by Mahesh Patil." },
    preview: "",   // optional 2–4 s muted mp4 loop (under 2 MB) that plays on hover over the card
    role: "Creative direction, brand identity, packaging, campaign, motion graphics",
    year: "2026",
    tools: ["Illustrator", "Photoshop", "After Effects", "ChatGPT", "Midjourney"],
    deliverables: ["Brand identity & guidelines", "Packaging range", "Launch deck", "Social campaign", "20s animated launch ad", "Logo animation"],
    // Result, shown near the top. For concept work, describe what was delivered.
    outcome: "In progress — a complete, launch-ready brand system: identity, 5-blend packaging range, launch deck, social campaign, 20-second animated launch ad and logo animation.",
    // The 2–3 choices that shaped the work, and why.
    decisions: [
      { title: "θ as the symbol", text: "Theta, the symbol for theory, drawn as a cutting-chai glass — clever, ownable and still readable at 16 px." },
      { title: "Numbered \"Theory\" system", text: "Every blend is a numbered theory (No. 1–5), giving packs, posts and ads one repeatable structure." },
      { title: "Debate over claims", text: "No \"best chai\" claim: the campaign asks \"What's your theory?\" and turns India's chai debates into engagement." },
    ],
    sections: [
      {
        heading: "The brief",
        text: [
          "Create a brand for small-batch, whole-spice chai that feels modern and design-led, yet still tastes like home — for urban Indians aged 22–38 who love chai but no longer have time to make it the slow way.",
          "The goal: one brand system that works across packaging, retail, social, presentation, film and motion.",
        ],
      },
      {
        heading: "The insight",
        text: [
          "Everyone thinks their chai is the right chai. Ginger first or milk first, boil once or twice — every family has its own theory.",
          "So instead of claiming to be \"the best\", Chai Theory invites people into the debate: every blend is a numbered theory, and the campaign asks \"What's your theory?\"",
        ],
      },
      {
        heading: "Logo exploration",
        text: [
          "Three routes explored with quick vector studies and AI-assisted ideation: the θ cup (theta, the symbol for theory, as a cutting-chai glass), the kulhad, and steam that asks a question.",
          "Shortlist: the cutting-chai glass inside a serif θ, and the θ bar breaking out of the glass. The final mark is being designed and refined by hand in Illustrator.",
        ],
        layout: "grid",
        images: [
          { src: "assets/images/concepts/chai-theory/process/logo-exploration-r1.webp", ai: "Claude", caption: "Round 1 — quick vector studies of three routes, generated with AI assistance (Claude) as a starting point" },
          { src: "assets/images/concepts/chai-theory/process/logo-ai-exploration-chatgpt.webp", ai: "ChatGPT", caption: "AI ideation (ChatGPT), used for exploration only" },
        ],
      },
      {
        heading: "Visual direction",
        text: [
          "AI-generated mood images set the direction before the final design: a five-colour packaging range with single-line spice illustrations, warm product photography, and how the brand could live in a real space.",
          "Next, these are rebuilt by hand: real die-lines, the final logo and type on every pack, and original illustrations.",
        ],
        layout: "grid",
        images: [
          { src: "assets/images/concepts/chai-theory/ai/chai-pour.webp", ai: "ChatGPT", alt: "Masala chai poured into a cutting-chai glass with whole spices on terracotta",
            caption: "Product photography mood — AI-generated (ChatGPT)." },
          { src: "assets/images/concepts/chai-theory/ai/office-kiosk.webp", ai: "ChatGPT", alt: "Concept of a Chai Theory kiosk in an office lobby",
            caption: "Retail kiosk mood — AI-generated (ChatGPT). People shown are AI-generated, not real customers." },
        ],
      },
      {
        heading: "Coming next",
        text: ["This case study is being built in public. Next up:"],
        list: [
          "Final logo, lockups and brand guidelines",
          "Packaging range for five blends",
          "Launch deck and social campaign",
          "20-second animated launch ad and logo animation",
        ],
      },
    ],
  },
  {
    slug: "thoda",
    scriptLabel: "Explainer",   // handwritten word next to the title
    title: "Thoda",
    concept: true,
    draft: true,   // set aside Nov 2026 to focus on 3 case studies
    inProgress: true,
    summary: "Launch kit for a savings app that rounds up UPI payments: brand identity, a coin character and a 45-second animated explainer.",
    categories: ["motion", "graphic"],
    thumb: "assets/images/concepts/thoda/ai/app-screens.webp",
    thumbAi: true,
    hero: { src: "assets/images/concepts/thoda/ai/app-screens.webp", ai: "ChatGPT", alt: "Three Thoda app screens: home with savings total, goals with progress rings, and a success screen",
            caption: "App mockup direction — AI-generated concept (ChatGPT). Simple app mockups for the explainer are being designed by Mahesh Patil." },
    colors: ["#13132B", "#1ED3A4"],
    preview: "",
    role: "Brand identity, character design, 2D motion graphics",
    year: "2026",
    tools: ["Illustrator", "Photoshop", "After Effects"],
    deliverables: ["Logo & app icon", "Character \"Sikka\"", "45s animated explainer", "Storyboard & style frames", "App mockups for the film", "Animated social posts"],
    outcome: "In progress — a complete launch kit: brand, the Sikka character and a 45-second animated explainer.",
    decisions: [
      { title: "A character for money", text: "Sikka, a friendly coin, makes saving feel playful instead of serious or scary." },
      { title: "One ordinary day", text: "The explainer follows one person's day of small payments, so the product explains itself through a story." },
      { title: "Bouncy but quick", text: "One set of motion rules for the app, the film and social, so everything feels like the same brand." },
    ],
    sections: [
      { heading: "The brief", text: [
        "Young Indian earners pay for everything by UPI and want to save, but never have enough left at month-end. Thoda rounds up each payment and saves the spare change automatically.",
      ] },
      { heading: "The insight", text: [
        "Nobody misses ₹3. Saving fails when it feels like a sacrifice; Thoda makes it invisible — the change from a chai.",
      ] },
      {
        heading: "Visual direction",
        text: [
          "AI-generated concepts explore the two things that make Thoda feel friendly: Sikka, the coin character who saves your change, and a bright, flat illustration style for the explainer's everyday Indian moments.",
          "Next, Sikka is redrawn by hand as a simple, rig-ready character for After Effects, and the explainer frames are illustrated in the final style.",
        ],
        layout: "grid",
        images: [
          { src: "assets/images/concepts/thoda/ai/sikka-character-sheet.webp", ai: "ChatGPT", alt: "Sikka the coin mascot in five poses: neutral, waving, cheering, sleeping and surprised",
            caption: "Character exploration: Sikka in five poses — AI-generated (ChatGPT)." },
          { src: "assets/images/concepts/thoda/ai/chai-stall-moment.webp", ai: "ChatGPT", alt: "Illustration of a young woman paying at a chai stall while a coin flies into a savings jar",
            caption: "Explainer style frame: the round-up moment — AI-generated (ChatGPT)." },
        ],
      },
      {
        heading: "Coming next",
        text: ["This case study is being built in public. Next up:"],
        list: [
          "Logo, app icon and the Sikka character sheet",
          "Simple app mockups used inside the explainer",
          "Storyboard, style frames and the 45-second animated explainer",
          "Animated social posts and short motion loops",
        ],
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   MORE WORK — smaller projects shown in the grid (opens in a viewer)
   category: "graphic" | "video" | "motion"  — or a list, e.g. ["motion", "video"]
   thumb / thumbPosition, gallery (images), videos (embed links), link, colors
   Leave the list empty [] to hide the section.
   -------------------------------------------------------------------------- */
const PROJECTS = [];

/* --------------------------------------------------------------------------
   MORE WORK, BY CATEGORY — shown on the home page under "More Work".
   items: your real work. Each item: { src: "assets/images/work/<file>.webp", brand: "Vivo", title: "In-store standee" }
          motion items can use { video: "https://youtu.be/…", brand: "…", title: "…" }
   placeholders: reminders of what to add. Shown when SITE.showPlaceholders is true (or with ?preview).
          With showPlaceholders false, a category with no items is hidden.
   frame: "instagram" shows items inside an Instagram post frame.
   -------------------------------------------------------------------------- */
const CATEGORIES = [
  {
    id: "presentations", title: "Presentation", script: "Design", ratio: "16 / 9",
    note: "Corporate decks, infographics and report pages. Suryana is a concept brand.",
    items: [
      { src: "assets/images/concepts/suryana-renewables/ai/work-deck-cover.webp", brand: "Suryana", title: "Deck cover", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/suryana-renewables/ai/work-deck-revenue.webp", brand: "Suryana", title: "Data slide", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/suryana-renewables/ai/work-deck-process.webp", brand: "Suryana", title: "Process infographic", ai: "ChatGPT", tag: "Made with AI" },
    ],
    placeholders: [],
  },
  {
    id: "social", title: "Social", script: "Media", ratio: "1 / 1", frame: "instagram",
    note: "Posts, carousels and stories for brands. Kesar Lane, Kiro One and Suryana are concept brands.",
    items: [
      { src: "assets/images/concepts/kesar-lane/campaign/post-memory-v2.webp", brand: "Kesar Lane", title: "Scent of a memory" },
      { src: "assets/images/concepts/kesar-lane/campaign/post-gifts-v2.webp", brand: "Kesar Lane", title: "Gifts that glow" },
      { src: "assets/images/concepts/kesar-lane/campaign/post-calm.webp", brand: "Kesar Lane", title: "Moment of calm" },
      { src: "assets/images/concepts/kesar-lane/ai/social-three-scents.webp", brand: "Kesar Lane", title: "3 scents. 3 moods.", ai: "ChatGPT", tag: "Made with AI" },
      // Kiro One topical posts: complete layouts from ChatGPT, shown as placeholders until the owner's rebuilt versions arrive (then drop ai/tag)
      { src: "assets/images/concepts/kiro-one/ai/social-republic-day-v2.webp", brand: "Kiro One", title: "Republic Day", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kiro-one/ai/social-environment-day-v2.webp", brand: "Kiro One", title: "Environment Day", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kiro-one/ai/social-diwali-v2.webp", brand: "Kiro One", title: "Diwali", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kiro-one/ai/social-launch.webp", brand: "Kiro One", title: "Launch", ai: "ChatGPT", tag: "Made with AI" },
      // Pop-out posts: complete ChatGPT layouts, placeholders until the owner's rebuilt versions arrive
      { src: "assets/images/concepts/kiro-one/ai/social-ride-it-home-v4.webp", brand: "Kiro One", title: "Ride it home", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kiro-one/ai/social-city-quieter-v2.webp", brand: "Kiro One", title: "The city just got quieter", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kesar-lane/ai/social-gifts-popout-v3.webp", brand: "Kesar Lane", title: "Gifts out of the box", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/suryana-renewables/ai/social-off-the-chart.webp", brand: "Suryana", title: "Off the chart", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kesar-lane/ai/social-offer-v3.webp", brand: "Kesar Lane", title: "Diwali sale", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kesar-lane/ai/social-carousel-cover.webp", brand: "Kesar Lane", title: "Carousel cover", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kiro-one/ai/social-story.webp", brand: "Kiro One", title: "Story", fit: "contain", bg: "#0B0F14", ai: "ChatGPT", tag: "Made with AI" },
    ],
    placeholders: [],
  },
  {
    id: "stories", title: "Stories", script: "& Status", ratio: "9 / 16",
    note: "Instagram stories and WhatsApp status. Kiro One is a concept brand.",
    items: [
      { src: "assets/images/concepts/kiro-one/ai/story-120km.webp", brand: "Kiro One", title: "120 km on one charge", ai: "AI tools", tag: "Made with AI" },
    ],
    placeholders: [],
  },
  {
    id: "print", title: "Print", script: "Media", ratio: "3 / 4",
    note: "Posters, flyers, brochures and standees. Concept brands.",
    items: [
      { src: "assets/images/concepts/kiro-one/ai/work-launch-poster.webp", brand: "Kiro One", title: "Launch poster", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kiro-one/ai/work-test-ride-flyer.webp", brand: "Kiro One", title: "Test ride flyer", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/suryana-renewables/ai/work-annual-report.webp", brand: "Suryana", title: "Annual report", fit: "contain", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kesar-lane/ai/work-standee.webp", brand: "Kesar Lane", title: "Roll-up standee", fit: "contain", bg: "#b9b1ab", ai: "ChatGPT", tag: "Made with AI" },
    ],
    placeholders: [],
  },
  {
    id: "retail", title: "Retail", script: "Branding", ratio: "4 / 3",
    note: "In-store branding: danglers, standees, signage and POSM. Concept brands.",
    items: [
      { src: "assets/images/concepts/kiro-one/ai/work-showroom.webp", brand: "Kiro One", title: "Showroom branding", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kiro-one/ai/work-instore-kit.webp", brand: "Kiro One", title: "In-store kit", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kiro-one/ai/work-dangler-shelf-strip.webp", brand: "Kiro One", title: "Dangler and shelf strip", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/kesar-lane/ai/work-shop-signage.webp", brand: "Kesar Lane", title: "Shop signage", ai: "ChatGPT", tag: "Made with AI" },
    ],
    placeholders: [
      "Vivo / Coolpad in-store branding photo",
    ],
  },
  {
    id: "logos", title: "Logo", script: "Folio", ratio: "1 / 1",
    note: "Logos and identities, with the idea behind each.",
    items: [
      { src: "assets/images/concepts/kesar-lane/campaign/logo.webp", brand: "Kesar Lane", title: "A diya flame on lotus leaves" },
      { src: "assets/images/concepts/kiro-one/ai/work-logo.webp", brand: "Kiro One", title: "Wordmark with a wheel O", ai: "ChatGPT", tag: "Made with AI" },
      { src: "assets/images/concepts/suryana-renewables/ai/work-logo.webp", brand: "Suryana", title: "A rising sun in stripes", ai: "ChatGPT", tag: "Made with AI" },
    ],
    placeholders: [],
  },
  {
    id: "motion", title: "Motion", script: "Graphics", ratio: "16 / 9",
    note: "Logo reveals, data animation and social promos.",
    items: [
      { video: "https://youtu.be/6AP5FiuG2Ng", brand: "Kiro One", title: "Launch film (1:34)", wide: true },
      { video: "assets/videos/kiro-one-logo-reveal.mp4", poster: "assets/videos/kiro-one-logo-reveal.webp", brand: "Kiro One", title: "Logo reveal", ai: "Claude", tag: "Made with AI" },
      { video: "assets/videos/suryana-results-opener.mp4", poster: "assets/videos/suryana-results-opener.webp", brand: "Suryana", title: "Results opener", ai: "Claude", tag: "Made with AI" },
      { video: "assets/videos/kesar-lane-post-promo.mp4", poster: "assets/videos/kesar-lane-post-promo.webp", brand: "Kesar Lane", title: "Post promo", ai: "Claude", tag: "Made with AI" },
    ],
    placeholders: [],
  },
];

// Copy used only by the v2 preview page (/v2/). Everything else on v2 comes from SITE and CASE_STUDIES above.
const V2 = {
  heroTitle: ["Design that stays", "on brand,", "everywhere."],   // last line is shown in saffron
  heroPoints: ["Branding & campaigns", "Presentations & infographics", "Motion graphics", "Social, print & retail"],
  servicesIntro: "11+ years of in-house design for technology, retail and consumer brands.",
  photoCard: { title: "One designer from the first sketch to the final frame", text: "Print, social, presentations and motion, all in one consistent look." },
  process: [
    { title: "Brief", text: "I start with the goal, the audience, the brand rules and the deadline, and agree what a good result looks like before designing anything.", get: "A clear, agreed brief", tiles: ["Who is it for?", "What must it say?", "Brand rules", "Where will it run?", "Deadline", "What success looks like"] },
    { title: "Ideas", text: "Quick sketches, references and two or three routes, so we pick a direction together early.", get: "2–3 routes to choose from", tiles: ["Sketches", "Mood references", "Route A", "Route B", "Type & colour", "Feedback"] },
    { title: "Design", text: "The chosen route becomes one system: key visual, layouts, social, print and presentation formats.", get: "A complete, consistent set", tiles: ["Key visual", "Social posts", "Posters & print", "Presentation slides", "Infographics", "Brand check"] },
    { title: "Motion & delivery", text: "Motion versions where they help, then print-ready and web-ready files, named and organised for the team.", get: "Final files, ready to use", tiles: ["Motion cut", "Print-ready PDFs", "Web exports", "Source files", "Handover", "Updates"] },
  ],
  faq: [
    { q: "Are you open to new roles?", a: "Yes. I'm open to full-time Graphic Designer and Motion Graphic Designer roles, based in Hyderabad." },
    { q: "Are the case studies real clients?", a: "Suryana, Kiro One and Kesar Lane are concept brands I created to show my process. The companies in \"Worked with\" are where I have worked." },
    { q: "Which tools do you use?", a: "Photoshop, Illustrator, InDesign, Premiere Pro and After Effects, plus PowerPoint for presentations and AI tools like ChatGPT, Claude and Google Gemini for concepting." },
    { q: "Do you use AI in your work?", a: "For ideas and early concepts, yes. Some concept-brand visuals on this site were created with AI tools, and that is marked in the footer." },
  ],
};
