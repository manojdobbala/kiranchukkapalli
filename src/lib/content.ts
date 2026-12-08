export const person = {
  name: "Kiran Chukkapalli",
  role: "Artist and humanitarian",
  summary:
    "He founded Think Peace and the Refugee Aid Project, and he is the creative force behind Stateless.",
};

export const socials = [
  {
    name: "X",
    href: "https://x.com/chukkapalli17",
    label: "X, @chukkapalli17",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/chukkapalli17/",
    label: "Instagram, @chukkapalli17",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/chukkapalli17/",
    label: "Facebook, chukkapalli17",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/kiran-chukkapalli-58852822a",
    label: "LinkedIn, Kiran Chukkapalli",
  },
  {
    name: "YouTube",
    href: "https://youtu.be/RRz_2ZkWfDs",
    label: "YouTube, a conversation with Kiran",
  },
] as const;

export const nav = [
  { href: "/story", label: "Story" },
  { href: "/works", label: "Works" },
  { href: "/book", label: "Book" },
  { href: "/media", label: "Media" },
] as const;

export const works = [
  {
    href: "/think-peace",
    kicker: "Villages",
    title: "Think Peace",
    text: "Tribal and rural development with 230 villages, built with communities rather than for them.",
    place: "Araku, Andhra Pradesh",
    src: "/images/school.jpg",
    alt: "Kiran Chukkapalli seated with students and teachers at a school in Kothavalasa, Araku valley",
    caption: "A school in Araku valley.",
    width: 1280,
    height: 720,
    position: "center",
  },
  {
    href: "/refugee-aid",
    kicker: "Camps",
    title: "Refugee Aid Project",
    text: "383,000 people across 92 locations. What Kiran calls India’s silent refugee crisis.",
    place: "Across India",
    src: "/images/journey.jpg",
    alt: "Kiran Chukkapalli on a loaded Royal Enfield on a dry hillside",
    caption: "On the road. Photograph published by Yo! Vizag.",
    width: 1000,
    height: 572,
    position: "center",
  },
  {
    href: "/stateless",
    kicker: "Art",
    title: "Stateless",
    text: "Photography, textiles and objects that give people from the past a place in contemporary life.",
    place: "Exhibitions worldwide",
    src: "/images/quilt.jpg",
    alt: "A historical kantha quilt covered in embroidered animals, flowers and circular motifs",
    caption: "Stand-in · a kantha quilt",
    width: 1024,
    height: 662,
    position: "center",
  },
  {
    href: "/yoga",
    kicker: "Practice",
    title: "Yoga",
    text: "A Himalayan tradition that steadies the work. His teaching reaches across several countries.",
    place: "Himalayan tradition",
    src: "/images/yoga.jpg",
    alt: "Kiran Chukkapalli in an orange shirt, seated in a wide split on a rock above green hills",
    caption: "Practice, above the hills.",
    width: 495,
    height: 404,
    position: "center",
    ratio: "5 / 4",
  },
  {
    href: "/book",
    kicker: "18 December 2026",
    title: "The book",
    text: "Bullet and My People: The Last Chance, drawn from the road and the people he met on it.",
    place: "BluOne Ink",
    src: "/images/cover.jpg",
    alt: "Cover of Bullet and My People: The Last Chance, a rider on a Royal Enfield heading toward a temple",
    caption: "Bullet and My People: The Last Chance",
    width: 558,
    height: 900,
    position: "center 42%",
  },
] as const;

export const scale = [
  { value: "2012", label: "First village work, in Odisha" },
  { value: "230", label: "Tribal villages adopted by Think Peace" },
  { value: "13,000 km", label: "Ridden alone to India’s refugee camps, 2020" },
  { value: "92", label: "Locations the Refugee Aid Project works across" },
] as const;

export const chapters = [
  {
    n: "01",
    title: "Roots",
    when: "Andhra Pradesh",
    text: "His grandfather served as a police officer, while his father was involved in social and political causes. Serving people in need was part of his upbringing. His mother first enrolled him in a Himalayan ashram and later encouraged him to join a defence academy. He eventually dropped out, travelled across India and continued his journey of self-discovery, training as a yogi in the Himalayan tradition, a practice that continues to ground and guide his work.",
  },
  {
    n: "02",
    title: "The villages",
    when: "2009 onward",
    text: "In 2009 he set out on a motorcycle to explore India, spending two years seeking deeper connections with tribal communities. In 2012 he began in Gemelput, a remote hamlet in Odisha with no roads, electricity, clean water, school or healthcare. After three years of building trust, volunteers joined him, and Think Peace was born. What began in one hamlet grew to serve 230 villages through initiatives in electricity, education, healthcare, sports and hygiene.",
  },
  {
    n: "03",
    title: "Light for women and children",
    when: "2015",
    text: "Think Peace started the Clean Light Initiative, a national campaign putting hand-held solar lights into the hands of women and children, with a goal of one million lights.",
  },
  {
    n: "04",
    title: "The road",
    when: "November 2020",
    text: "After three years of research among refugees in Delhi and West Bengal, he left Kanyakumari alone on a Bullet. Over 100 days and more than 13,000 km he crossed 18 states and stayed in temples, ashrams and refugee camps, living with Hindu, Sikh and Buddhist families who had fled Pakistan, Bangladesh, Sri Lanka and elsewhere. He has said the refugees taught him to smile through pain.",
  },
  {
    n: "05",
    title: "Refugee Aid Project",
    when: "After the ride",
    text: "The ride became the foundation of the Refugee Aid Project, now working across 92 locations to advance dignity, freedom, equality and peace for displaced communities. Through multiple socio-economic initiatives, it has served over 383,000 people. In Jaisalmer, when refugee homes were bulldozed, he stood alongside the families to rebuild their lives and homes.",
  },
  {
    n: "06",
    title: "Art and Stateless",
    when: "2020s",
    text: "Photographs, long visual panels and textile works carried the camps’ stories to audiences in Sydney, Melbourne, London, New York, Mumbai and, in January 2026, Capitol Hill in Washington, DC. He founded Stateless, an art practice that gives people from the past a place in contemporary life.",
  },
  {
    n: "07",
    title: "The book",
    when: "December 2026",
    text: "He has written Bullet and My People: The Last Chance, a story drawn from the road and the people he met on it.",
  },
] as const;

export const thinkPeacePrograms = [
  { name: "Arogyam", detail: "Village healthcare" },
  { name: "Aksharalaya", detail: "Education" },
  { name: "TRIG", detail: "Rural power" },
  { name: "Samruddhi", detail: "Livelihoods with the community" },
  { name: "Tribal Sports Club", detail: "Sport in the villages" },
  { name: "Clean Light Initiative", detail: "Hand-held solar lights, begun in 2015, with a goal of one million" },
] as const;

export const refugeePrograms = [
  "Adopt a Family",
  "Cycle to School",
  "Embroidery Project",
  "Water Project",
  "Solar Street Lights",
  "Healthcare",
  "Bharat Refugee Yatra",
] as const;

export const refugeeStats = [
  { value: "383,000+", label: "People served" },
  { value: "92", label: "Locations" },
  { value: "15", label: "Campaigns" },
  { value: "10", label: "Partner countries" },
] as const;

export const artworks = [
  {
    title: "Goddess Quilt",
    text: "A textile honouring the resilience of women who rebuilt their lives after persecution.",
    src: "/images/quilt.jpg",
    alt: "A historical kantha quilt covered in embroidered animals, flowers and circular motifs",
    caption: "Stand-in · a historical kantha, until a photograph of the Goddess Quilt.",
    width: 1024,
    height: 662,
    position: "center",
  },
  {
    title: "Absence series",
    text: "On loss and silencing: homes left behind and traditions disrupted.",
    src: "/images/gallery.jpg",
    alt: "A dim gallery corridor lined with large works on the walls",
    caption: "Stand-in · an exhibition room, until a photograph of the series.",
    width: 1600,
    height: 1067,
    position: "center",
  },
  {
    title: "Seven Decades",
    text: "Exhibition and documentary screening, Capitol Hill, Washington, DC, January 2026.",
    src: "/images/capitol.jpg",
    alt: "The United States Capitol dome lit at night",
    caption: "Stand-in · the Capitol at night. Photograph by peakfocus.agency.",
    width: 1600,
    height: 1066,
    position: "center 30%",
  },
  {
    title: "A Silent Refugee Crisis",
    text: "Photo exhibition and talk, Strathfield Library, Sydney.",
    src: "/images/stitch.jpg",
    alt: "Close view of a yellow chain-stitched flower on white cloth",
    caption: "Stand-in · chain stitch, until a photograph from Sydney. Photograph by RubyGoes.",
    width: 1024,
    height: 768,
    position: "center",
  },
] as const;

export const cities = [
  "Sydney",
  "Melbourne",
  "London",
  "New York",
  "Mumbai",
  "Washington, DC",
  "New Delhi, 2027",
] as const;

export const book = {
  title: "Bullet and My People: The Last Chance",
  date: "18 December 2026",
  author: "Kiran Chukkapalli",
  synopsis:
    "Three families in Sindh who have never met are drawn toward the same crossroads. A father refuses to give up his eleven-year-old daughter, Heera. A young man who has lost four brothers clings to a dream of India as refuge. Then Kiran rides into the story himself, and it becomes a personal journey through courage, friendship and what it means to belong.",
  themes: ["Courage", "Displacement", "Identity", "Belonging", "Friendship"],
  specs: [
    ["Launch", "18 December 2026"],
    ["Publisher", "BluOne Ink"],
    ["Format", "Paperback, 379 pages"],
    ["Price", "₹699"],
    ["ISBN", "978-93-6547-028-4"],
  ],
  href: "https://www.bluone.ink/books/bullet-and-my-people-9789365470284",
  site: "https://www.bulletandmypeople.com/",
} as const;

export const quotes = [
  {
    text: "The refugees taught him to smile through pain, and he no longer fears what life brings.",
    source: "Paraphrased from an interview with Yo! Vizag, 2021",
  },
  {
    text: "We call it the silent refugee crisis.",
    source: "On Capitol Hill, January 2026",
  },
  {
    text: "Helping refugees live with dignity is a responsibility every one of us shares.",
    source: "Paraphrased from the same Yo! Vizag interview",
  },
] as const;

export const ahead = [
  {
    when: "18 December 2026",
    title: "Book launch",
    text: "Bullet and My People: The Last Chance is published.",
  },
  {
    when: "17 Feb to 5 Mar 2027",
    title: "Delhi biennale",
    text: "Kiran’s work is exhibited at the Indira Gandhi National Centre for the Arts, New Delhi.",
  },
  {
    when: "2027 onward",
    title: "Beyond India",
    text: "The book and exhibition travel abroad. Cities and dates to be added.",
  },
] as const;

export const press = [
  {
    source: "The Sentinel, Jan 2026",
    title: "Art and film display on Capitol Hill",
    detail: "The Seven Decades exhibition in Washington, DC.",
    href: "https://www.sentinelassam.com/more-news/international/art-film-display-on-capitol-hill-spotlight-hindu-refugee-crisis-in-pakistan",
  },
  {
    source: "ANI, May 2024",
    title: "Exploring India’s Future, London",
    detail: "Kiran gave the keynote at this FISI UK event.",
    href: "https://aninews.in/news/world/europe/fisi-uk-hosts-event-titled-exploring-indias-future-in-london20240510074131/",
  },
  {
    source: "Organiser, Mar 2024",
    title: "CAA will make a great difference for persecuted refugees",
    detail: "A conversation with editor Prafulla Ketkar.",
    href: "https://organiser.org/2024/03/19/228284/bharat/caa-will-make-a-great-difference-for-persecuted-refugees-kiran-chukkapalli/",
  },
  {
    source: "MyInd, Jun 2023",
    title: "Rehabilitation of Hindu refugees",
    detail: "An interview on the camps, the yatra and what he calls the silent crisis.",
    href: "https://myind.net/Home/viewArticle/myind-interview-with-kiran-chukkapalli-on-rehabilitation-of-hindu-refugees",
  },
  {
    source: "Telangana Today, 2021",
    title: "Hyderabad youth’s quest for basic human rights for refugees",
    detail: "The ride across India.",
    href: "https://telanganatoday.com/hyderabad-youths-quest-for-basic-human-rights-for-refugees",
  },
  {
    source: "Yo! Vizag, 2021",
    title: "Meet Kiran Chukkapalli",
    detail: "Interview on his upbringing, the road and his plans.",
    href: "https://www.yovizag.com/kiran-chukkapalli-bettering-lives-of-refugees-in-india/",
  },
  {
    source: "Hindu Council of Australia",
    title: "A Silent Refugee Crisis",
    detail: "Photo exhibition and talk in Sydney.",
    href: "https://hinducouncil.com.au/5987-2/",
  },
  {
    source: "Enterprising Bharat",
    title: "Featured speaker",
    detail: "As founder of Stateless, Refugee Aid Project and Think Peace.",
    href: "https://www.enterprisingbharat.org/",
  },
] as const;

export const talks = [
  {
    kind: "Podcast",
    title: "Rebuilding communities",
    channel: "Vichaar Manthan",
    length: "1 hr 11 min",
    href: "https://www.youtube.com/watch?v=8deum_9ZcbM",
    thumb: "/images/talks/8deum_9ZcbM.jpg",
  },
  {
    kind: "Podcast",
    title: "Podcast UNITY, episode 4",
    channel: "GHRTV World News",
    length: "30 min",
    href: "https://www.youtube.com/watch?v=FqSLmsPC7hQ",
    thumb: "/images/talks/FqSLmsPC7hQ.jpg",
  },
  {
    kind: "Podcast",
    title: "A Telugu podcast",
    channel: "Akshay Pabba",
    length: "1 hr 1 min",
    href: "https://www.youtube.com/watch?v=S3aPvfviCqw",
    thumb: "",
  },
  {
    kind: "Interview",
    title: "An exclusive conversation",
    channel: "Kanth'Risa",
    length: "1 hr 21 min",
    href: "https://www.youtube.com/watch?v=RwFi-62lNwA",
    thumb: "/images/talks/RwFi-62lNwA.jpg",
  },
  {
    kind: "Interview",
    title: "An exclusive interview",
    channel: "99TV Telugu",
    length: "1 hr 13 min",
    href: "https://www.youtube.com/watch?v=0QnzPHt6ugo",
    thumb: "/images/talks/0QnzPHt6ugo.jpg",
  },
  {
    kind: "Interview",
    title: "A long conversation",
    channel: "Sudheer Talks",
    length: "51 min",
    href: "https://www.youtube.com/watch?v=RRz_2ZkWfDs",
    thumb: "/images/talks/RRz_2ZkWfDs.jpg",
  },
  {
    kind: "Interview",
    title: "An exclusive interview",
    channel: "Tree Media",
    length: "44 min",
    href: "https://www.youtube.com/watch?v=m9agGLsA4KA",
    thumb: "/images/talks/m9agGLsA4KA.jpg",
  },
  {
    kind: "Interview",
    title: "At a refugee camp in Delhi",
    channel: "SHIVA SHAKTHI",
    length: "39 min",
    href: "https://www.youtube.com/watch?v=GN_uHAd3J6E",
    thumb: "/images/talks/GN_uHAd3J6E.jpg",
  },
  {
    kind: "Interview",
    title: "The Himalayan years",
    channel: "99TV Telugu",
    length: "28 min",
    href: "https://www.youtube.com/watch?v=s3NkZ49Pcio",
    thumb: "/images/talks/s3NkZ49Pcio.jpg",
  },
  {
    kind: "Talk",
    title: "Yoga at Guildford",
    channel: "Australian Hindu Media",
    length: "7 min",
    href: "https://www.youtube.com/watch?v=zBhHKaLsKIs",
    thumb: "/images/talks/zBhHKaLsKIs.jpg",
  },
  {
    kind: "News",
    title: "A report on the refugee work",
    channel: "ABN Telugu",
    length: "4 min",
    href: "https://www.youtube.com/watch?v=Ie9KKwGiacY",
    thumb: "/images/talks/Ie9KKwGiacY.jpg",
  },
  {
    kind: "News",
    title: "With a school in Araku",
    channel: "Green Ink",
    length: "4 min",
    href: "https://www.youtube.com/watch?v=-HVbEbeYaRs",
    thumb: "/images/talks/araku.jpg",
  },
] as const;
