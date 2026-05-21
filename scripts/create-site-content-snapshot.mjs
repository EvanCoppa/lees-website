import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const bookingUrl = "https://app.nexhealth.com/appt/j-park-dental?lid=194828";

const img = (localImagePath, alt = "") => ({ localImagePath, alt });

const topic = (title, bodyHtml, listItems = []) => ({
  title,
  bodyHtml: Array.isArray(bodyHtml) ? bodyHtml : [bodyHtml],
  listItems,
});

const cta = (tone, headingHtml, bodyHtml, label, extra = {}) => ({
  _type: "ctaSection",
  tone,
  pad: "lg",
  headingHtml,
  bodyHtml,
  button: { label, href: bookingUrl },
  ...extra,
});

const sharedCases = {
  veneers: [
    {
      caseLabel: "Case 1 — Bright Smile Design",
      before: img(
        "src/assets/cosmetic-dentistry/Smile Design Veneers/Case1_Bright/1.jpg",
        "Case 1 — Bright Smile Design before",
      ),
      after: img(
        "src/assets/cosmetic-dentistry/Smile Design Veneers/Case1_Bright/2.jpg",
        "Case 1 — Bright Smile Design after",
      ),
    },
    {
      caseLabel: "Case 2 — Natural Smile Design",
      before: img(
        "src/assets/cosmetic-dentistry/Smile Design Veneers/Case 2_natural/DSC_6818.jpg",
        "Case 2 — Natural Smile Design before",
      ),
      after: img(
        "src/assets/cosmetic-dentistry/Smile Design Veneers/Case 2_natural/DSC_6937.jpg",
        "Case 2 — Natural Smile Design after",
      ),
    },
    {
      caseLabel: "Case 3 — No-Prep Veneers · Diastema Closure",
      before: img(
        "src/assets/cosmetic-dentistry/Diastema/No prep Veneer/case1/1.jpg",
        "Case 3 — No-Prep Veneers before",
      ),
      after: img(
        "src/assets/cosmetic-dentistry/Diastema/No prep Veneer/case1/3.jpg",
        "Case 3 — No-Prep Veneers after",
      ),
    },
  ],
  invisalign: [
    {
      caseLabel: "Case 1",
      composite: img("src/assets/invisalign/case1.png", "Invisalign case 1"),
    },
    {
      caseLabel: "Case 2",
      composite: img("src/assets/invisalign/case2.png", "Invisalign case 2"),
    },
    {
      caseLabel: "Case 3",
      composite: img("src/assets/invisalign/case3.png", "Invisalign case 3"),
    },
  ],
};

const siteSettings = {
  _id: "siteSettings",
  _type: "siteSettings",
  brand: {
    mark: "MEMI",
    sub: "DENTAL",
    homeAriaLabel: "MEMI Dental — Home",
  },
  bookingUrl,
  instagramUrl: "https://instagram.com/smiledoctorlee",
  instagramLabel: "@smiledoctorlee",
  nav: {
    en: {
      about: "About",
      services: "Services",
      experience: "Experience",
      insurance: "Insurance",
      emergency: "Emergency",
      book: "Book a Consultation",
      home: "Home",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    ko: {
      about: "소개",
      services: "진료",
      experience: "MEMI 경험",
      insurance: "보험 안내",
      emergency: "응급 진료",
      book: "예약 문의",
      home: "홈",
      menuOpen: "메뉴 열기",
      menuClose: "메뉴 닫기",
    },
  },
  serviceNav: [
    { key: "veneers", href: "/veneers", label: { en: "Veneers & Smile Design", ko: "라미네이트 · 스마일 디자인" } },
    { key: "implants", href: "/implants", label: { en: "Dental Implants", ko: "임플란트" } },
    { key: "invisalign", href: "/invisalign", label: { en: "Invisalign", ko: "인비절라인" } },
    { key: "botox", href: "/botox", label: { en: "Botox® Treatments", ko: "보톡스 시술" } },
    { key: "restorative", href: "/restorative", label: { en: "Crown & Bridge", ko: "크라운 · 브릿지" } },
    { key: "teeth-whitening", href: "/teeth-whitening", label: { en: "Teeth Whitening", ko: "치아 미백" } },
    { key: "preventive-care", href: "/preventive-care", label: { en: "Preventive Care", ko: "예방 치료" } },
    { key: "urgent-care", href: "/urgent-care", label: { en: "Emergency Dental Care", ko: "응급 치과 진료" } },
    { key: "family-care", href: "/family-care", label: { en: "Family & Pediatric", ko: "가족 · 소아 진료" } },
  ],
  footer: {
    en: {
      services: "Services",
      practice: "Practice",
      contact: "Contact",
      address: "Closter, NJ 07624",
      bilingual: "Korean & English · 한국어 상담 가능",
      formerly: "Formerly Glow Dental",
      experienceLink: "The MEMI Experience",
      teamLink: "Our Team",
      insuranceLink: "Insurance & Payment",
      nyc: "NYC · Opening 2027",
      bookLink: "Book a Consultation",
      rights: "© 2026 MEMI Dental · Closter, NJ · All Rights Reserved",
    },
    ko: {
      services: "진료 안내",
      practice: "MEMI 안내",
      contact: "문의",
      address: "Closter, NJ 07624",
      bilingual: "한국어 · English · 한국어 상담 가능",
      formerly: "前 Glow Dental",
      experienceLink: "MEMI 경험",
      teamLink: "의료진 소개",
      insuranceLink: "보험 · 결제",
      nyc: "NYC · 2027년 오픈 예정",
      bookLink: "예약 문의",
      rights: "© 2026 MEMI Dental · Closter, NJ · All Rights Reserved",
    },
  },
  inProgress: {
    en: "한국어 페이지 번역 진행 중입니다. 영문 내용을 먼저 확인하실 수 있습니다.",
    ko: "한국어 페이지 번역 진행 중입니다. 영문 내용을 먼저 확인하실 수 있습니다.",
  },
};

const homeSectionsEn = [
  {
    _type: "homeHeroSection",
    tone: "default",
    id: "top",
    pad: "lg",
    eyebrow: "MEMI Dental · Closter, NJ · Formerly Glow Dental",
    headingHtml: "Where Every Smile <em>Finds Its Home.</em>",
    subline: "Cosmetic, Implant &amp; Restorative Dental Care · Korean-Speaking Team · Closter, Bergen County, NJ",
    tagline: "Fine Dentistry · Personalized Care · Lasting Beauty",
    bodyHtml: [
      "From routine check-ups to complete smile transformations, MEMI Dental brings refined cosmetic and implant expertise together with the warm, family-centered care you've always known — all under one roof, right here in Closter, New Jersey.",
      "Led by <strong>Dr. Junho Lee</strong> — cosmetic dentist, implant surgeon, and international educator with more than a decade of experience across Korea and the United States — and <strong>Dr. Jihye Park</strong>, a family dentist whose warmth, precision, and dedication have been at the heart of this practice for years.",
    ],
    insetHtml:
      "MEMI Dental is the proud evolution of Glow Dental. The care, trust, and relationships you've built here remain at the heart of everything we do — now elevated with expanded expertise and a renewed commitment to bringing you the very best in modern dentistry. We are honored to continue caring for you and your family.",
    button: { label: "Book a Consultation", href: bookingUrl },
  },
  {
    _type: "pillarsSection",
    tone: "alt",
    id: "about",
    eyebrow: "Our Philosophy",
    headingHtml: "Quality dentistry should be <em>precise, honest, and deeply personal.</em>",
    bodyHtml:
      "At MEMI Dental, our dental clinic in Closter, NJ is built on one belief: that great care should look beautiful today and remain healthy for years to come. Whether you're seeking a complete smile design in NJ, dental implants, or simply a trusted family dentist, every patient receives the same unhurried attention and honest guidance — from our entire team.",
    items: [
      {
        title: "Patient-Focused",
        bodyHtml:
          "Every treatment plan begins with one question: what is genuinely best for this patient? Both Dr. Lee and Dr. Park take the time to listen, understand, and design care around your life — not a template.",
      },
      {
        title: "Evidence-Based",
        bodyHtml:
          "Our clinical decisions are grounded in the latest research and more than a decade of real-world outcomes. We follow the long-term results of extensive studies and our own work — so our standards evolve as the evidence does.",
      },
      {
        title: "Refined Care",
        bodyHtml:
          "True excellence lies in the restraint and precision required to create results that remain healthy, functional, and graceful over time.",
      },
    ],
  },
  {
    _type: "servicesSection",
    tone: "default",
    id: "services",
    eyebrow: "Our Services",
    headingHtml: "Comprehensive Dental Care in New Jersey <em>— All Under One Roof</em>",
    bodyHtml:
      "From cavity treatment, crowns and dental implants to Invisalign, Botox, sleep apnea treatment, and emergency dental care — MEMI Dental offers the full spectrum of modern dentistry, delivered with precision and warmth in Closter, Bergen County, New Jersey.",
    items: [
      {
        category: "Cosmetic",
        title: "Veneers & Smile Design",
        href: "/veneers",
        bodyHtml:
          "Hand-layered porcelain & no-prep veneers in NJ, crafted with world-class master ceramists. Smile mock-up preview before treatment begins. Dr. Lee is an internationally recognized veneer educator.",
      },
      {
        category: "Surgical",
        title: "Dental Implants NJ",
        href: "/implants",
        bodyHtml:
          "More than 10,000 cases — from single implants to full-mouth rehabilitation. Evidence-based implant surgery in Bergen County, led by Dr. Lee.",
      },
      {
        category: "Orthodontics",
        title: "Invisalign NJ",
        href: "/invisalign",
        bodyHtml:
          "Certified Invisalign provider. Discreet, effective clear aligners for teens and adults in Closter, NJ. Led by Dr. Jihye Park.",
      },
      {
        category: "Aesthetic",
        title: "Botox® Treatments",
        href: "/botox",
        bodyHtml:
          "Cosmetic Botox® for a natural, refreshed appearance. Also used therapeutically for TMJ pain relief and teeth-grinding management. Administered by Dr. Jihye Park, certified Botox provider.",
      },
      {
        category: "Restorative",
        title: "Crown & Bridge",
        href: "/restorative",
        bodyHtml:
          "Precision-crafted dental crowns and bridges, seamlessly matched to your natural teeth — restoring strength, function, and beauty.",
      },
      {
        category: "Aesthetic",
        title: "Teeth Whitening",
        href: "/teeth-whitening",
        bodyHtml:
          "Professional-grade Zoom whitening in Closter, NJ. Faster, safer, and more effective than over-the-counter solutions.",
      },
      {
        category: "Preventive",
        title: "Preventive Care",
        href: "/preventive-care",
        bodyHtml:
          "Custom night guards for bruxism, fluoride treatments, and sleep apnea oral appliances — protecting your health before problems begin.",
      },
      {
        category: "Urgent",
        title: "Emergency Dental Care",
        href: "/urgent-care",
        bodyHtml:
          "Tooth pain, root canals, fractures & wisdom tooth extraction. Same-day urgent dental care in Closter, NJ. Korean & English bi-lingual team.",
      },
      {
        category: "Family",
        title: "Exam & Family Care",
        href: "/family-care",
        bodyHtml:
          "Comprehensive family dentistry — cleanings, fillings, and preventive care for every age. Warm, gentle, thorough.",
      },
    ],
  },
  {
    _type: "teamSection",
    tone: "alt",
    id: "team",
    eyebrow: "Our Team",
    headingHtml: "Meet Our <em>Dental Team in NJ</em>",
    bodyHtml:
      "Our dentists in New Jersey combine global training, clinical depth, and genuine warmth — making MEMI Dental one of the most trusted Korean-American dental clinics serving NJ and NY.",
    members: [
      {
        name: "Dr. Junho Lee, DDS, MS",
        title: "Founder · Co-Owner · Cosmetic & Implant Dentistry",
        photoLabel: "DR. LEE PHOTO",
        image: img(
          "src/assets/intro-dr/Profile photos/JH_1413_1.jpg",
          "Dr. Junho Lee, DDS, MS",
        ),
        bioHtml:
          "B.S. Bioengineering, Rice University · DDS, University of Michigan · MS &amp; PhD coursework, Periodontology, Seoul National University Graduate School of Dentistry. More than a decade of clinical practice across Korea and the United States. 10,000+ implant cases. 13 peer-reviewed publications, cited over 600 times. International veneer and implant educator since 2017. Celebrity dentist to top Korean and international artists, athletes, and public figures. Licensed in NY, NJ &amp; IL.",
      },
      {
        name: "Dr. Jihye Park, DDS",
        title: "Co-Owner · General Dentistry",
        photoLabel: "DR. J. PARK PHOTO",
        bioHtml:
          "B.S. Cell Biology &amp; Genetics, University of British Columbia · DDS, NYU College of Dentistry · Advanced Implantology, Columbia University. Certified Invisalign provider. Certified Botox practitioner (American Academy of Facial Esthetics). Member, American Academy of Cosmetic Dentistry and American Academy of Clear Aligners.",
      },
      {
        name: "Dr. Clara Park, DDS",
        title: "Associate Dentist",
        photoLabel: "DR. C. PARK PHOTO",
        bioHtml:
          "B.S. Emory University · DDS, NYU College of Dentistry. Certified Invisalign provider. Patient-centered, gentle care grounded in open communication and a commitment to the latest evidence-based techniques.",
      },
    ],
  },
  {
    _type: "insetCardsSection",
    tone: "default",
    eyebrow: "Insurance &amp; Payment",
    headingHtml: "Dental Insurance &amp; <em>Flexible Payment Plans</em> in NJ",
    bodyHtml:
      "At MEMI Dental in Closter, NJ, we believe every family deserves access to quality dental care — regardless of their insurance situation. We accept most major PPO dental insurance plans and work hard to help you maximize your benefits from the very first visit.",
    cards: [
      {
        title: "MEMI In-House Dental Plan",
        subtitle: "No Insurance? No Problem.",
        bodyHtml:
          "<p>A simple, affordable membership plan with no deductibles, no waiting periods, no claim denials. Please contact our representative for full plan details.</p>",
      },
      {
        title: "Dental Insurance &amp; Financing",
        subtitle: "We Work With Your Budget",
        listItems: [
          "Most major PPO insurance plans accepted",
          "We handle claims and pre-authorizations",
          "Flexible monthly payment plans available",
          "CareCredit &amp; financing options",
          "Korean &amp; English speaking billing team",
        ],
      },
    ],
  },
  {
    _type: "timelineSection",
    tone: "alt",
    eyebrow: "Our Journey",
    headingHtml: "From Seoul to New Jersey, USA <em>— A Global Standard of Care</em>",
    items: [
      {
        year: "2016 — 2025",
        place: "Seoul, Korea",
        bodyHtml:
          "MEMI Dental founded in Gangnam, Cheongdam-dong. More than a decade of aesthetic precision, international education, and world-class cosmetic &amp; implant dentistry.",
      },
      {
        year: "2026",
        place: "Closter, NJ",
        bodyHtml:
          "MEMI Dental opens in New Jersey — in partnership with Glow Dental, bringing refined, globally-trained dental care to Bergen County and the greater New York area.",
      },
      {
        year: "2027",
        place: "Manhattan, NYC",
        tag: "Opening Soon",
        bodyHtml:
          "Expanding to the heart of New York City. MEMI Dental's vision — refined, global, enduring — continues to grow.",
      },
    ],
  },
  {
    _type: "homeFinalCtaSection",
    tone: "default",
    id: "book",
    pad: "lg",
    headingHtml: "Ready to find <em>your smile's home?</em>",
    eyebrow: "Accepting New Patients · Closter, NJ · Korean &amp; English",
    bodyHtml:
      "Visit our dental clinic in Closter, NJ — conveniently located for patients across Bergen County, Fort Lee, Tenafly, Englewood, Demarest and greater New York. Korean-speaking staff available. 한국어 상담 가능합니다.",
    button: { label: "Book a Consultation", href: bookingUrl },
  },
];

const homeSectionsKo = [
  {
    _type: "homeHeroSection",
    tone: "default",
    id: "top",
    pad: "lg",
    eyebrow: "MEMI Dental · Closter, NJ · 前 Glow Dental",
    headingHtml: "모든 미소가 <em>편안하게 머무는 곳.</em>",
    subline: "코스메틱 · 임플란트 · 종합 치과 · 한국어 상담 가능 · 뉴저지 Closter, Bergen County",
    tagline: "정밀한 진료 · 개인 맞춤 케어 · 오래 지속되는 아름다움",
    bodyHtml: [
      "간단한 정기검진부터 완전한 스마일 변화까지, MEMI Dental은 세련된 코스메틱 · 임플란트 전문성과 오랜 시간 신뢰해 오신 따뜻한 가족 같은 진료를 한 곳에서 제공합니다 — 뉴저지 Closter, 이곳에서.",
      "한국과 미국에서 10년 이상 임상을 이어온 코스메틱 · 임플란트 전문의이자 국제 교육자 <strong>이준호 원장</strong>과, 오랜 시간 따뜻함과 정밀함, 헌신으로 본 치과의 중심에 있어온 가족 치과 전문의 <strong>박지혜 원장</strong>이 함께 진료합니다.",
    ],
    insetHtml:
      "MEMI Dental은 Glow Dental의 자랑스러운 진화입니다. 그동안 쌓아온 신뢰와 관계는 그대로 유지하며, 더욱 확장된 전문성과 현대 치의학의 최고 수준을 더해 환자분과 가족을 계속해서 돌보겠습니다.",
    button: { label: "예약 문의", href: bookingUrl },
  },
  {
    _type: "pillarsSection",
    tone: "alt",
    id: "about",
    eyebrow: "진료 철학",
    headingHtml: "좋은 치료는 <em>정밀하고, 정직하며, 깊이 개인적이어야 합니다.</em>",
    bodyHtml:
      "MEMI Dental은 한 가지 믿음 위에 세워졌습니다 — 좋은 진료는 오늘 아름답게 보여야 하고, 오랜 시간 건강하게 유지되어야 한다는 것. 스마일 디자인, 임플란트, 또는 가족이 신뢰할 수 있는 주치의를 찾으시든, 모든 환자분께 서두르지 않는 관심과 정직한 안내를 드립니다.",
    items: [
      {
        title: "환자 중심",
        bodyHtml:
          "모든 진료 계획은 한 가지 질문에서 시작됩니다 — 이 환자에게 진정으로 가장 좋은 것은 무엇인가? 이준호 원장과 박지혜 원장은 환자분의 이야기를 충분히 듣고 이해한 뒤, 정해진 틀이 아닌 환자분의 삶에 맞춘 치료를 설계합니다.",
      },
      {
        title: "근거 중심",
        bodyHtml:
          "저희의 임상 결정은 최신 연구와 10년 이상의 실제 임상 결과를 기반으로 합니다. 광범위한 연구와 자체 임상 결과의 장기 추적을 따르며, 근거가 진화함에 따라 진료 기준도 함께 발전시켜 왔습니다.",
      },
      {
        title: "세련된 진료",
        bodyHtml:
          "진정한 우수함은 절제와 정밀함에서 비롯됩니다 — 시간이 지나도 건강하고 기능적이며 우아하게 유지되는 결과를 만들기 위한 절제된 손길.",
      },
    ],
  },
  {
    _type: "servicesSection",
    tone: "default",
    id: "services",
    eyebrow: "진료 안내",
    headingHtml: "뉴저지의 종합 치과 진료 <em>— 한 곳에서, 모든 진료를</em>",
    bodyHtml:
      "충치 치료 · 크라운 · 임플란트부터 인비절라인 · 보톡스 · 수면 무호흡 치료 · 응급 진료까지 — MEMI Dental은 현대 치의학의 모든 영역을 정밀함과 따뜻함으로 제공합니다.",
    items: [
      {
        category: "심미",
        title: "라미네이트 · 스마일 디자인",
        href: "/ko/veneers",
        bodyHtml:
          "수작업으로 제작되는 포세린 · 무삭제 라미네이트. 세계적 수준의 마스터 세라미스트와 협업. 치료 전 스마일 미리보기 제공. 이준호 원장은 국제 라미네이트 교육자입니다.",
      },
      {
        category: "수술",
        title: "임플란트",
        href: "/ko/implants",
        bodyHtml:
          "단일 임플란트부터 전악 보철까지 10,000건 이상의 임상. 근거 중심의 정밀한 임플란트 수술 — 이준호 원장이 직접 진료합니다.",
      },
      {
        category: "교정",
        title: "인비절라인",
        href: "/ko/invisalign",
        bodyHtml:
          "공인 인비절라인 제공자. 청소년 · 성인 모두를 위한 자연스럽고 효과적인 투명교정. 박지혜 원장이 진료합니다.",
      },
      {
        category: "심미",
        title: "보톡스 시술",
        href: "/ko/botox",
        bodyHtml:
          "자연스러운 인상 개선을 위한 코스메틱 보톡스. TMJ 통증 완화 및 이갈이 치료에도 활용. 공인 보톡스 시술자, 박지혜 원장이 시술합니다.",
      },
      {
        category: "보철",
        title: "크라운 · 브릿지",
        href: "/ko/restorative",
        bodyHtml:
          "자연치와 정밀하게 맞물리는 크라운과 브릿지. 기능과 심미를 동시에 회복시켜드립니다.",
      },
      {
        category: "심미",
        title: "치아 미백",
        href: "/ko/teeth-whitening",
        bodyHtml:
          "전문가용 Zoom 미백 시술. 시판 제품보다 빠르고 안전하며 효과적입니다.",
      },
      {
        category: "예방",
        title: "예방 치료",
        href: "/ko/preventive-care",
        bodyHtml:
          "이갈이용 맞춤형 나이트가드, 불소 도포, 수면 무호흡 구강 장치 — 문제가 발생하기 전에 건강을 지키는 진료입니다.",
      },
      {
        category: "응급",
        title: "응급 치과 진료",
        href: "/ko/urgent-care",
        bodyHtml:
          "치통, 깨진 치아, 신경치료, 사랑니 발치. 당일 응급 진료 가능. 한국어 · 영어 응급 진료 팀.",
      },
      {
        category: "가족",
        title: "검진 · 가족 진료",
        href: "/ko/family-care",
        bodyHtml:
          "스케일링 · 충치 치료 · 예방 진료까지 모든 연령대를 위한 종합 가족 치과. 따뜻하고 세심하며 꼼꼼한 진료의 시작입니다.",
      },
    ],
  },
  {
    _type: "teamSection",
    tone: "alt",
    id: "team",
    eyebrow: "의료진 소개",
    headingHtml: "뉴저지 MEMI <em>의료진을 만나보세요</em>",
    bodyHtml:
      "세계적 수준의 교육, 깊이 있는 임상 경험, 그리고 진심 어린 따뜻함을 모두 갖춘 의료진이 함께합니다 — MEMI Dental은 뉴저지와 뉴욕에서 가장 신뢰받는 한인 치과 중 하나입니다.",
    members: [
      {
        name: "이준호 원장 · DDS, MS",
        title: "설립자 · 공동 대표 · 코스메틱 · 임플란트 진료",
        photoLabel: "DR. LEE PHOTO",
        image: img(
          "src/assets/intro-dr/Profile photos/JH_1413_1.jpg",
          "이준호 원장 · DDS, MS",
        ),
        bioHtml:
          "Rice 대학교 생명공학 학사 · 미시간 대학교 치의학 박사 · 서울대학교 치의학대학원 치주과 석사 · 박사 과정 수료. 한국과 미국에서 10년 이상의 임상 경험. 임플란트 10,000건 이상. SCI 논문 13편, 누적 인용 600회 이상. 2017년부터 국제 라미네이트 · 임플란트 교육자로 활동. 한국과 해외의 톱 아티스트, 운동선수, 공인을 진료한 셀럽 치과의. NY · NJ · IL 면허 보유.",
      },
      {
        name: "박지혜 원장 · DDS",
        title: "공동 대표 · 일반 치과 진료",
        photoLabel: "DR. J. PARK PHOTO",
        bioHtml:
          "브리티시컬럼비아 대학교 세포생물학 · 유전학 학사 · NYU 치과대학 DDS · 컬럼비아 대학교 임플란트 임상. 공인 인비절라인 제공자. American Academy of Facial Esthetics 공인 보톡스 시술자. American Academy of Cosmetic Dentistry 및 American Academy of Clear Aligners 회원.",
      },
      {
        name: "박클라라 원장 · DDS",
        title: "진료의",
        photoLabel: "DR. C. PARK PHOTO",
        bioHtml:
          "에모리 대학교 학사 · NYU 치과대학 DDS. 공인 인비절라인 제공자. 열린 소통과 최신 근거 기반 치료에 대한 헌신을 바탕으로 한 환자 중심의 부드러운 진료.",
      },
    ],
  },
  {
    _type: "insetCardsSection",
    tone: "default",
    eyebrow: "보험 · 결제",
    headingHtml: "뉴저지 치과 보험 <em>· 유연한 결제 플랜</em>",
    bodyHtml:
      "MEMI Dental은 모든 가족이 보험 상황과 관계없이 양질의 치과 진료를 받을 수 있어야 한다고 믿습니다. 대부분의 주요 PPO 치과 보험을 받으며, 첫 방문부터 환자분의 혜택을 최대한 활용할 수 있도록 도와드립니다.",
    cards: [
      {
        title: "MEMI 자체 멤버십 플랜",
        subtitle: "보험이 없으시다면? 문제없습니다.",
        bodyHtml:
          "<p>단순하고 합리적인 멤버십 플랜 — 공제액, 대기 기간, 청구 거절이 없습니다. 자세한 내용은 담당자에게 문의해 주세요.</p>",
      },
      {
        title: "치과 보험 · 결제 안내",
        subtitle: "환자분의 예산에 맞춥니다",
        listItems: [
          "대부분의 주요 PPO 보험 적용",
          "청구 · 사전 승인 업무 직접 처리",
          "유연한 월별 결제 플랜 제공",
          "CareCredit 및 파이낸싱 옵션",
          "한국어 · 영어 결제 안내 가능",
        ],
      },
    ],
  },
  {
    _type: "timelineSection",
    tone: "alt",
    eyebrow: "저희의 여정",
    headingHtml: "서울에서 뉴저지까지 <em>— 글로벌 스탠다드의 진료</em>",
    items: [
      {
        year: "2016 — 2025",
        place: "서울, 한국",
        bodyHtml:
          "강남 청담동에서 MEMI Dental 설립. 10년 이상의 심미 정밀 진료, 국제 교육 활동, 세계적 수준의 코스메틱 · 임플란트 진료.",
      },
      {
        year: "2026",
        place: "Closter, NJ",
        bodyHtml:
          "뉴저지에 MEMI Dental 오픈 — Glow Dental과의 파트너십을 통해, Bergen County와 뉴욕 일대에 세련되고 글로벌 수준의 진료를 제공합니다.",
      },
      {
        year: "2027",
        place: "맨해튼, 뉴욕시",
        tag: "오픈 예정",
        bodyHtml:
          "뉴욕시 중심부로의 확장. MEMI Dental의 비전 — 세련되고, 글로벌하며, 오래 지속되는 진료 — 가 계속해서 이어집니다.",
      },
    ],
  },
  {
    _type: "homeFinalCtaSection",
    tone: "default",
    id: "book",
    pad: "lg",
    headingHtml: "당신의 미소가 <em>편안히 머물 곳을 찾으셨나요?</em>",
    eyebrow: "신환 환영 · Closter, NJ · 한국어 · English",
    bodyHtml:
      "뉴저지 Closter에 위치한 저희 치과는 Bergen County, Fort Lee, Tenafly, Englewood, Demarest 및 뉴욕 일대 환자분들이 편리하게 방문하실 수 있습니다. 한국어 상담 가능합니다.",
    button: { label: "예약 문의", href: bookingUrl },
  },
];

const pages = [
  {
    _id: "page.en.home",
    _type: "page",
    locale: "en",
    slug: "home",
    route: "/",
    template: "home",
    seo: {
      title: "MEMI Dental Closter NJ | Aesthetics, Implants & Dental Care",
      description:
        "Cosmetic & implant dentist in Closter, NJ. Veneers, implants, Invisalign, root canals & preventive dental care. Korean-speaking team serving Bergen County, New Jersey. Formerly Glow Dental. Book today.",
    },
    sections: homeSectionsEn,
  },
  {
    _id: "page.ko.home",
    _type: "page",
    locale: "ko",
    slug: "home",
    route: "/ko",
    template: "home",
    seo: {
      title: "미미 치과 (MEMI Dental) Closter NJ | 임플란트 · 라미네이트 · 종합 치과",
      description:
        "뉴저지 Closter의 코스메틱 · 임플란트 전문 한인 치과. 라미네이트, 임플란트, 인비절라인, 신경치료, 예방 치료. 한국어 상담 가능. 前 Glow Dental.",
    },
    sections: homeSectionsKo,
  },
  {
    _id: "page.en.experience",
    _type: "page",
    locale: "en",
    slug: "experience",
    route: "/experience",
    template: "standard",
    seo: {
      title: "The MEMI Experience | Luxury Cosmetic Dentistry NJ | MEMI Dental Closter",
      description:
        "Discover a new standard of dental care at MEMI Dental, Closter NJ. Precision, artistry, and genuine warmth — an exclusive dental experience trusted by celebrities, athletes & families alike. Korean-speaking cosmetic dentist NJ.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "The MEMI Experience · Closter, NJ",
        headingHtml:
          "This is not your typical dentist's office. <em>This is something else.</em>",
        insetHtml:
          "From the moment you walk through our doors, you will notice the difference. Not just in the quality of the care — but in the way you feel. Unhurried. Heard. At home. That is the MEMI standard, and it does not waver.",
        bodyHtml:
          "At MEMI Dental in Closter, NJ, our team has spent more than a decade refining an approach to dentistry that most practices have yet to imagine. Dr. Lee and Dr. Park have each built careers defined by the belief that exceptional dentistry and genuine warmth are not opposites — they are inseparable. We have been trusted with the smiles of world-renowned artists, athletes, and public figures — and we bring that same obsessive precision and discretion to every single patient who sits in our chair. Because here, your story matters just as much as your smile.",
      },
      {
        _type: "principlesSection",
        tone: "alt",
        eyebrow: "Core Principles",
        headingHtml: "Elevated care. <em>Genuine warmth.</em> Without exception.",
        items: [
          {
            number: "01",
            title: "Obsessive Precision",
            bodyHtml:
              "Every diagnosis, every treatment plan, every restoration is approached with the same intensity we bring to the most complex cases in the world. There is no \"good enough\" at MEMI Dental. Only what is genuinely best for you — guided by both Dr. Lee and Dr. Park's commitment to clinical excellence.",
          },
          {
            number: "02",
            title: "Discretion, Always",
            bodyHtml:
              "We have been trusted with the smiles of top artists, athletes, and public figures across Korea and the United States. That trust is earned through absolute discretion — and extended equally to every patient who walks through our door.",
          },
          {
            number: "03",
            title: "A Family, Not a Clinic",
            bodyHtml:
              "World-class care does not have to feel cold. Dr. Park has built this practice on the belief that a patient should feel genuinely known and genuinely cared for — not just clinically treated. We remember your name. We remember your story. We are glad you're here.",
          },
          {
            number: "04",
            title: "Two Worlds, One Standard",
            bodyHtml:
              "Trained across Korea and the United States, our team brings a rare dual mastery — the precision of Seoul's most elite aesthetic practices, and the warmth and patient-centered philosophy of the finest American care.",
          },
        ],
      },
      {
        _type: "quoteSection",
        tone: "default",
        pad: "lg",
        attribution: "Dr. Junho Lee · Founder & Co-Owner, MEMI Dental",
        bodyHtml:
          "\"What a patient wants and what a patient needs are not always the same thing — and knowing the difference takes experience, honesty, and a genuine commitment to their long-term wellbeing. We take that responsibility seriously. Every plan we make is personal, balanced, and built entirely around you.\"",
      },
      {
        _type: "differenceSection",
        tone: "alt",
        eyebrow: "The MEMI Difference",
        headingHtml:
          "Why patients travel from across <em>New York and New Jersey</em> to see us.",
        items: [
          {
            category: "Expertise",
            title: "More Than a Decade. Two Countries. One Standard.",
            bodyHtml:
              "Dr. Lee trained and practiced at the highest levels in both Korea and the United States — 10,000+ implant cases, 13 peer-reviewed publications, cited 600+ times, and an international career as a veneer educator. Dr. Park brings NYU graduate level of excellence in restorative and Invisalign mastery to every patient. The credentials speak — but the results are what endure.",
          },
          {
            category: "Artistry",
            title: "Smiles Designed for You. Only You.",
            bodyHtml:
              "We do not believe in one-size-fits-all dentistry. Every smile we design considers your face, your expression, your personality. Natural. Balanced. Unmistakably yours. Never overdone. Never generic. Dr. Lee brings his extraordinary aesthetic sensibility — creating results that are as individual as the people who wear them.",
          },
          {
            category: "Craftsmanship",
            title: "World-Class Ceramists. State-of-the-Art Lab Quality.",
            bodyHtml:
              "The materials and craftsmanship behind every restoration matter as much as the clinical work. We collaborate with some of the world's finest master dental ceramists, combining their artistry with modern digital technology and state-of-the-art lab workflows. Every veneer, crown, and restoration that leaves our practice is a work of precision engineering — and genuine art.",
          },
          {
            category: "Access",
            title: "Celebrity-Level Care. Open to All.",
            bodyHtml:
              "We have been trusted by top artists, athletes, CEOs, and public figures across Korea and the United States. We bring that same rare standard of care to every patient — regardless of background, insurance, or fame. When you are in our chair, you are the only person who matters.",
          },
          {
            category: "Language",
            title: "Korean & English. Fluently.",
            bodyHtml:
              "We speak your language — literally. Our Korean-speaking dental team in NJ ensures that nothing is lost in translation. Your comfort, your questions, and your goals are always fully understood. Dr. Lee and Dr. Park both consult in Korean and English with equal fluency and care.",
          },
          {
            category: "Warmth",
            title: "Precision Without Distance.",
            bodyHtml:
              "Excellence does not require coldness. Dr. Park has made warmth the foundation of this practice — and Dr. Lee has carried that same philosophy across every lecture, every clinic, every country. At MEMI Dental, every visit feels like returning to people who are genuinely glad you came.",
          },
        ],
      },
      cta("default", "Come and feel <em>the difference yourself.</em>", "The calm of the consultation. The confidence of the work. The warmth of the team. Dr. Lee and Dr. Park invite you to experience it for yourself.", "Begin Your Experience", {
        eyebrow: "Closter, NJ · Korean &amp; English · 한국어 상담 가능",
      }),
    ],
  },
  {
    _id: "page.en.veneers",
    _type: "page",
    locale: "en",
    slug: "veneers",
    route: "/veneers",
    template: "standard",
    seo: {
      title: "Porcelain Veneers NJ | No-Prep Veneers & Smile Design Bergen County | MEMI Dental",
      description:
        "Best no-prep & porcelain veneers in NJ. Smile design, mock-up preview & minimally invasive cosmetic dentistry. Dr. Junho Lee — international veneer educator. Serving Closter, Fort Lee, Bergen County & greater NY. Book a consultation.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Cosmetic Dentistry · Closter, NJ · Bergen County",
        headingHtml: "Where Precision <em>Meets Artistry.</em>",
        subline: "Porcelain Veneers in New Jersey — No-Prep &amp; Minimal-Prep Specialists",
        bodyHtml:
          "Hand-layered porcelain veneers in NJ, crafted with world-class master ceramists. Smile mock-up preview before treatment begins. Dr. Lee is an internationally recognized veneer educator with more than a decade of hands-on experience across Asia, Australia, and the United States.",
      },
      {
        _type: "beforeAfterSection",
        tone: "alt",
        eyebrow: "Before &amp; After — Veneer Cases",
        headingHtml: "Real patients. <em>Real results.</em>",
        bodyHtml:
          "Each smile below was designed individually — considering facial harmony, expression, and the patient's personal goals. No two results are alike. This is the MEMI standard.",
        cases: sharedCases.veneers,
      },
      {
        _type: "topicSection",
        tone: "default",
        eyebrow: "No-Prep Veneers NJ",
        headingHtml: "Preserve What's Natural. <em>Transform What's Possible.</em>",
        topics: [
          topic("No-Prep & Minimal-Prep Technique", "Not every smile transformation requires removing tooth structure. Our no-prep and minimal-prep veneer technique delivers remarkable, lasting results — natural-looking, reversible where possible, and meticulously designed to complement your unique facial features."),
          topic("Smile Design — Preview Before You Commit", "Our advanced smile mock-up process lets you see and approve your new smile before a single step of treatment begins. Full transparency and collaboration — because your smile should feel like a reflection of you, not a surprise."),
          topic("World-Class Ceramist Collaboration", "Every veneer is crafted with some of the world's finest master ceramists, using state-of-the-art materials and digital workflows. The result is a restoration that looks, moves, and feels exactly like a natural tooth."),
        ],
        image: img(
          "src/assets/cosmetic-dentistry/smile designing.jpeg",
          "Dr. Lee sketching a smile design — Front view full smile principles",
        ),
        imageLabel: "SMILE DESIGN PROCESS / PHOTO",
      },
      {
        _type: "quoteSection",
        tone: "alt",
        attribution: "Dr. Junho Lee · International Veneer Educator",
        bodyHtml:
          "\"No two patients are alike. No two smiles tell the same story. We take the time to understand yours — your concerns, your goals, your life — and build a treatment plan that reflects all of it. Because the right plan, made with honesty and care, is where lasting results begin.\"",
      },
      cta("default", "Ready to see your <em>new smile?</em>", "Book a smile consultation at MEMI Dental in Closter, NJ. We'll show you exactly what's possible — before any treatment begins.", "Book a Smile Consultation"),
    ],
  },
  {
    _id: "page.en.implants",
    _type: "page",
    locale: "en",
    slug: "implants",
    route: "/implants",
    template: "standard",
    seo: {
      title: "Best Dental Implants NJ | 10,000+ Cases | Bergen County NJ Implant Dentist | MEMI Dental",
      description:
        "98.4% 10-year implant success rate. 10,000+ cases. Dr. Junho Lee — evidence-based, minimally invasive implant surgery in Closter, NJ. Less pain. Exceptional outcomes.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Implant Dentistry · Closter, NJ · Bergen County",
        headingHtml: "10,000+ Cases. <em>98.4% 10-Year Success Rate.</em>",
        subline: "Bergen County's Most Trusted Implant Surgeon — Evidence-Based · Minimally Invasive · Less Pain",
        bodyHtml:
          "Dr. Junho Lee has completed more than 10,000 implant surgeries — from straightforward single-tooth placements to complex full-mouth rehabilitations involving bone grafting and sinus augmentation. What sets his practice apart is not the volume alone, but the outcomes. With a 98.4% implant survival rate tracked over 10-year follow-ups at MEMI Dental, his results speak for themselves.",
      },
      {
        _type: "beforeAfterSection",
        tone: "alt",
        eyebrow: "Before &amp; After — Implant Cases",
        headingHtml: "Precision outcomes. <em>Lasting results.</em>",
        cases: ["Case 1", "Case 2", "Case 3", "Case 4", "Case 5"].map((caseLabel) => ({ caseLabel })),
      },
      {
        _type: "topicSection",
        tone: "default",
        eyebrow: "Our Approach",
        headingHtml: "Evidence-Based. Minimally Invasive. <em>Renowned for Less Pain.</em>",
        topics: [
          topic("98.4% 10-Year Implant Success Rate", "Tracked over 10-year follow-ups at MEMI Dental. Dr. Lee's implant survival rate reflects a surgical philosophy built on precision, evidence, and the patience to do every case right — regardless of complexity."),
          topic("Dozens of Peer-Reviewed Publications", "Dr. Lee has published dozens of peer-reviewed articles on implant dentistry and bone graft materials — research that directly informs how he plans and performs every case. His protocols are practiced, refined, and proven."),
          topic("Educator to Implant Surgeons Worldwide", "Beyond his clinical practice, Dr. Lee has dedicated a significant part of his career to training young dentists worldwide — sharing surgical techniques, diagnostic thinking, and evidence-based principles."),
        ],
      },
      {
        _type: "topicSection",
        tone: "alt",
        card: true,
        eyebrow: "Implant Procedures",
        headingHtml: "From simple to complex <em>— every case treated with equal precision.</em>",
        topics: [
          topic("Single Tooth Implant", "Replace a single missing tooth with a permanent, natural-looking implant — no impact on surrounding teeth. The gold standard for single-tooth replacement."),
          topic("Multiple Implants & Full Mouth", "From implant-supported bridges to complete full-mouth rehabilitations — Dr. Lee's extensive experience ensures predictable, exceptional outcomes at every level of complexity."),
          topic("Bone Grafting & Sinus Augmentation", "Where bone volume is insufficient, Dr. Lee's advanced grafting techniques — supported by dozens of published research studies — create the ideal foundation for long-term implant success."),
          topic("Implant Maintenance & Follow-Up", "Our 10-year follow-up data reflects our commitment to long-term outcomes. We don't just place implants — we care for them, and for you, for years to come."),
        ],
      },
      cta("default", "The implant you deserve. <em>The precision you can trust.</em>", "Book an implant consultation at MEMI Dental in Closter, NJ. Dr. Lee will review your case personally and build a plan entirely around your needs.", "Book an Implant Consultation"),
    ],
  },
  {
    _id: "page.en.invisalign",
    _type: "page",
    locale: "en",
    slug: "invisalign",
    route: "/invisalign",
    template: "standard",
    seo: {
      title: "Invisalign NJ | Certified Provider Closter & Bergen County | MEMI Dental",
      description:
        "Certified Invisalign provider in Closter, NJ. Discreet clear aligners for teens & adults. Dr. Jihye Park — Invisalign specialist serving Bergen County, Demarest, Tenafly & greater NY.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Orthodontics · Closter, NJ · Bergen County",
        headingHtml:
          "Invisalign in Closter, NJ <em>— Straighter Smiles, Discreetly Done.</em>",
        subline: "Certified Invisalign Provider · Teens &amp; Adults · Dr. Jihye Park",
        bodyHtml:
          "Dr. Jihye Park is a certified Invisalign provider with a deep commitment to achieving natural, beautifully aligned results. Her approach goes beyond moving teeth — she considers the relationship between your bite, your facial harmony, and your long-term oral health at every stage of treatment.",
      },
      {
        _type: "beforeAfterSection",
        tone: "alt",
        eyebrow: "Before &amp; After — Invisalign Cases",
        headingHtml: "Natural alignment. <em>Lasting results.</em>",
        cases: sharedCases.invisalign,
      },
      {
        _type: "topicSection",
        tone: "default",
        eyebrow: "Why Choose MEMI Dental for Invisalign",
        headingHtml: "Dr. Jihye Park <em>— Your Invisalign Specialist in NJ</em>",
        topics: [
          topic("Invisalign for Teens & Adults", "Whether you are straightening your smile for the first time or refining a previous result, MEMI Dental offers personalized Invisalign treatment plans for patients of all ages — with regular check-ins, digital progress tracking, and Dr. Park's expertise at every step."),
          topic("Personalized Aligner Plans", "Aligner plans for every lifestyle — from busy professionals who need discretion to teens who want confidence without braces."),
          topic("Korean-Speaking Team · 한국어 가능", "Understanding your treatment plan fully is part of getting great results. Our Korean and English-speaking team ensures every step of your Invisalign journey is clearly explained."),
        ],
      },
      cta("alt", "Your straighter smile <em>starts here.</em>", "Book an Invisalign consultation with Dr. Park at MEMI Dental in Closter, NJ. We'll show you what's possible — digitally — before treatment begins.", "Book an Invisalign Consultation"),
    ],
  },
  {
    _id: "page.en.urgent-care",
    _type: "page",
    locale: "en",
    slug: "urgent-care",
    route: "/urgent-care",
    template: "standard",
    seo: {
      title: "Emergency Dentist Closter NJ | Tooth Pain, Root Canal & Urgent Care | MEMI Dental",
      description:
        "Dental emergency in Bergen County? MEMI Dental treats tooth pain, broken teeth, root canals, tooth fractures & wisdom tooth extractions. Korean-speaking emergency dentist serving Closter, Fort Lee & all of NJ. Call now.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "dark",
        pad: "lg",
        eyebrow: "Urgent Care · Closter, NJ · Same-Day Appointments",
        headingHtml:
          "Emergency Dentist in Closter, NJ <em>— We're Here When You Need Us Most</em>",
        bodyHtml:
          "Dental pain does not wait. Neither do we. At MEMI Dental in Closter, NJ, we are equipped to handle the full range of dental emergencies — from sudden tooth pain to complex fractures — with the same precision and calm we bring to every aspect of our practice. Call us first.",
        button: { label: "Call Now — Same-Day Appointments Available", href: bookingUrl, variant: "solid" },
      },
      {
        _type: "topicSection",
        tone: "default",
        eyebrow: "Dental Emergencies We Treat",
        headingHtml: "We treat all dental emergencies <em>with precision and calm.</em>",
        topics: [
          topic("Tooth Pain in NJ? Don't Wait — Call Us Now", "Persistent or severe tooth pain is your body's signal that something requires immediate attention. Whether it's a dental abscess, an infection, or a damaged nerve, our team will assess your situation quickly and relieve your discomfort with gentle, precise care."),
          topic("Root Canal NJ — Gentle, Precise, Same-Day Relief", "A root canal is one of the most misunderstood procedures in dentistry. In experienced hands, it is a straightforward treatment that relieves pain and saves your natural tooth. Dr. Lee performs root canal treatment with the same precision and calm that defines every aspect of MEMI Dental's care."),
          topic("Broken or Fractured Tooth — Immediate Care Available", "A broken or fractured tooth requires prompt attention to prevent further damage, infection, or pain. Whether you've cracked a tooth, lost a filling, or suffered dental trauma, our team will stabilize the situation and restore your smile with precision."),
          topic("Wisdom Tooth Extraction NJ — Expert Surgical Care", "Problematic wisdom teeth can cause pain, infection, and crowding. Dr. Lee brings extensive surgical experience to every extraction — from simple procedures to complex impacted cases — ensuring a smooth, comfortable experience and a swift recovery."),
          topic("Korean-Speaking Emergency Dental Team in NJ · 한국어 가능", "Dental emergencies are stressful enough without a language barrier. Our Korean and English-speaking team is here to guide you through every step — from your first call to your follow-up care — with clarity, calm, and genuine compassion."),
        ],
        callbox: {
          italicLine: "Don't wait. Call us now.",
          address: "Serving Closter, Fort Lee, Tenafly, Englewood &amp; Bergen County",
          button: { label: "Same-Day Appointment →", href: bookingUrl, variant: "solid" },
        },
      },
      cta("alt", "Dental emergency? <em>We're ready.</em>", "MEMI Dental — Closter, NJ. Korean &amp; English. 한국어 상담 가능합니다.", "Call Now"),
    ],
  },
  {
    _id: "page.en.botox",
    _type: "page",
    locale: "en",
    slug: "botox",
    route: "/botox",
    template: "standard",
    seo: {
      title: "Dental Botox NJ | Cosmetic & Therapeutic Botox Closter Bergen County | MEMI Dental",
      description:
        "Certified Botox® provider in Closter, NJ. Cosmetic Botox for natural facial rejuvenation and therapeutic Botox for TMJ pain & bruxism. Dr. Jihye Park — aesthetic dental specialist. Serving Bergen County & NY.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Aesthetic · Closter, NJ · Bergen County",
        headingHtml: "Dental Botox in Closter, NJ <em>— Aesthetic &amp; Therapeutic Treatment.</em>",
        bodyHtml:
          "Certified Botox® provider in Closter, NJ. Whether for cosmetic refreshment or therapeutic relief from jaw tension and grinding, every treatment is approached with the eye of an aesthetic dental specialist.",
      },
      {
        _type: "topicSection",
        tone: "alt",
        eyebrow: "Treatments",
        headingHtml: "Two purposes. <em>One careful hand.</em>",
        topics: [
          topic("Cosmetic Botox NJ — Natural, Refreshed Results", "Dr. Jihye Park administers Botox® with the eye of an aesthetic dental specialist — considering how every treatment interacts with your smile, your facial structure, and your overall appearance. The goal is always a refreshed, natural result that enhances — never alters — who you are."),
          topic("Therapeutic Botox for TMJ & Teeth Grinding", "Botox® is one of the most effective non-surgical treatments for TMJ pain, jaw tension, and bruxism (teeth grinding). By relaxing the overactive muscles responsible for clenching and grinding, therapeutic Botox can provide significant relief — often within days — and protect your teeth from further damage."),
        ],
      },
      cta("default", "A consultation, <em>tailored to you.</em>", "Book a Botox consultation with Dr. Park at MEMI Dental in Closter, NJ.", "Book a Consultation"),
    ],
  },
  {
    _id: "page.en.preventive-care",
    _type: "page",
    locale: "en",
    slug: "preventive-care",
    route: "/preventive-care",
    template: "standard",
    seo: {
      title: "Preventive Dentistry NJ | Night Guard, Fluoride & Sleep Apnea Treatment | MEMI Dental Closter",
      description:
        "Preventive dental care in Closter, NJ. Custom night guards for bruxism, fluoride treatments & sleep apnea oral appliances. Protect your health before problems start.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Preventive · Closter, NJ",
        headingHtml: "Preventive Dentistry in Closter, NJ <em>— Protect Your Smile for Life.</em>",
        bodyHtml:
          "Custom night guards for bruxism, fluoride treatments, and sleep apnea oral appliances — protecting your health before problems begin.",
      },
      {
        _type: "topicSection",
        tone: "alt",
        eyebrow: "What We Offer",
        headingHtml: "Quiet, careful work <em>— for years of healthy smiles.</em>",
        topics: [
          topic("Custom Night Guards — Protection for Bruxism & Teeth Grinding", "Teeth grinding (bruxism) can cause significant damage over time — worn enamel, cracked teeth, jaw pain, and chronic headaches. A custom-fitted night guard from MEMI Dental provides precise, comfortable protection — designed specifically for your bite and your lifestyle."),
          topic("Sleep Apnea Treatment — Oral Appliance Therapy", "For patients with mild to moderate obstructive sleep apnea, an oral appliance can be a comfortable, effective alternative to a CPAP machine. Our custom sleep apnea devices are designed to gently reposition the jaw and keep the airway open — improving your sleep, your health, and your quality of life."),
          topic("Fluoride Treatment — Strengthening Smiles", "Professional fluoride treatments strengthen tooth enamel, reduce sensitivity, and significantly lower the risk of cavities. Recommended for patients of all ages, fluoride treatment is one of the simplest and most cost-effective investments in your long-term oral health."),
        ],
      },
      cta("default", "Healthy smiles, <em>built quietly over time.</em>", "Book a preventive visit at MEMI Dental in Closter, NJ.", "Book a Preventive Visit"),
    ],
  },
  {
    _id: "page.en.restorative",
    _type: "page",
    locale: "en",
    slug: "restorative",
    route: "/restorative",
    template: "standard",
    seo: {
      title: "Dental Crown & Bridge NJ | Restorative Dentistry | MEMI Dental",
      description:
        "Expert dental crowns, bridges & restorative dentistry in Closter, NJ. World-class lab quality. We do everything possible to save your natural tooth first. Precision-fit, functionally healthy restorations. Bergen County & greater NY.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Restorative · Closter, NJ",
        headingHtml:
          "Restorative Dentistry in Closter, NJ <em>— Saving Your Smile, One Tooth at a Time.</em>",
        bodyHtml:
          "Crowns, bridges, and restorative care delivered with world-class lab quality and a single guiding principle: do everything possible to save your natural tooth first.",
      },
      {
        _type: "textSection",
        tone: "alt",
        eyebrow: "Our Philosophy",
        headingHtml: "We do everything possible <em>to save your natural tooth.</em>",
        bodyHtml:
          "Every restoration at MEMI Dental begins with a question we take seriously: is there a way to preserve what is already there? We believe your natural tooth — when it can be saved — is always the best restoration. Our restorative philosophy is built on minimal intervention, honest diagnosis, and the patience to explore every option before recommending anything more.",
      },
      {
        _type: "textSection",
        tone: "default",
        eyebrow: "A Plan Built Around You",
        headingHtml: "A treatment plan built around you <em>— not a protocol.</em>",
        bodyHtml:
          "No two cases are the same. The crown that is right for one patient may not be right for another. Before we recommend any restorative treatment, we take the time to understand your dental history, your lifestyle, your functional needs, and your long-term goals. That conversation is not a formality — it is the foundation of everything that follows.",
        quote: {
          attribution: "Dr. Junho Lee",
          bodyHtml:
            "\"Every patient is different. Every situation is different. The most important thing we do is listen — carefully enough to understand not just what you want, but what you truly need, and how to find the balance between both. A great treatment plan is, in itself, the beginning of great care.\"",
        },
      },
      {
        _type: "topicSection",
        tone: "alt",
        eyebrow: "Lab Quality & Materials",
        headingHtml: "World-class dental lab quality <em>— craftsmanship you can feel.</em>",
        topics: [
          topic("State-of-the-Art Ceramist Collaboration", "The quality of a restoration depends as much on what happens in the lab as it does in the chair. We collaborate with some of the world's finest master dental ceramists and state-of-the-art dental laboratories — combining advanced digital workflows with exceptional craftsmanship to deliver restorations that are indistinguishable from natural teeth."),
          topic("Dental Crowns & Bridges — Functional, Aesthetic, Lasting", "Whether you need a single crown to protect a damaged tooth or a multi-unit bridge to restore a missing one, our restorations are crafted to the highest standard of fit, function, and aesthetics. We use only premium ceramic and zirconia materials — selected for their natural appearance, their strength, and their long-term compatibility with the surrounding tissue."),
        ],
      },
      cta("default", "Restoration done <em>the way it should be.</em>", "Book a restorative consultation at MEMI Dental in Closter, NJ.", "Book a Consultation"),
    ],
  },
  {
    _id: "page.en.family-care",
    _type: "page",
    locale: "en",
    slug: "family-care",
    route: "/family-care",
    template: "standard",
    seo: {
      title: "Family & Pediatric Dentist Closter NJ | Children's Dentistry Bergen County | MEMI Dental",
      description:
        "Gentle family & pediatric dentist in Closter, NJ. Comprehensive care for children, teens & adults. Dr. Jihye Park — patient-centered family dentistry. Warm, thorough, trusted. Formerly Glow Dental.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Family · Closter, NJ",
        headingHtml:
          "Family &amp; Pediatric Dentistry in Closter, NJ <em>— Where Every Age Feels at Home.</em>",
        bodyHtml:
          "Comprehensive family dentistry — cleanings, fillings, and preventive care for every age. Warm, gentle, thorough. The cornerstone of a healthy, lasting smile.",
      },
      {
        _type: "topicSection",
        tone: "alt",
        eyebrow: "What We Offer",
        headingHtml:
          "A dental home for your entire family <em>— from first tooth to every tooth.</em>",
        topics: [
          topic("A Lifelong Dental Home", "At MEMI Dental, we believe that great dental care is not something you age into — it begins from the very first visit. Dr. Jihye Park leads our family practice with a philosophy rooted in patience, warmth, and the kind of relationship-centered care that keeps patients coming back for decades. Whether your child is visiting for the first time or your grandmother needs ongoing maintenance, every member of your family is welcomed here with the same unhurried attention and genuine care."),
          topic("Pediatric Dentistry in Bergen County — Making Children Feel Safe", "A child's first experience at the dentist shapes how they feel about oral health for the rest of their life. We take that responsibility seriously. Dr. Park and our team are experienced in working with young patients — using calm, child-friendly communication, a gentle touch, and an environment designed to make every visit feel safe, positive, and even enjoyable. We work with children, not on them."),
          topic("Comprehensive Care for Teens & Adults", "From routine cleanings and fillings to more involved restorative work, our family practice covers the full range of general dental needs for patients of every age. We coordinate care across our full team — so if a family member needs cosmetic treatment, implants, or orthodontics, everything is available in one familiar, trusted place."),
        ],
      },
      {
        _type: "textSection",
        tone: "default",
        eyebrow: "The Glow Dental Family",
        headingHtml: "The Glow Dental family <em>— now at MEMI Dental.</em>",
        bodyHtml:
          "If you have been with us since our Glow Dental days, you already know what to expect: warm faces, careful hands, and a team that genuinely knows your family. That has not changed. What has changed is the depth of expertise and the range of care now available to you. We are proud to continue serving the families of Closter and Bergen County — and honored by your trust.",
      },
      cta("alt", "Welcome the whole family <em>— at MEMI Dental.</em>", "Book a family visit at MEMI Dental in Closter, NJ.", "Book a Family Visit"),
    ],
  },
  {
    _id: "page.en.teeth-whitening",
    _type: "page",
    locale: "en",
    slug: "teeth-whitening",
    route: "/teeth-whitening",
    template: "standard",
    seo: {
      title: "Zoom Teeth Whitening NJ | Professional Whitening Closter Bergen County | MEMI Dental",
      description:
        "Professional Zoom teeth whitening in Closter, NJ. Faster, safer & more effective than at-home whitening. Dramatic results in a single visit. Serving Bergen County, Fort Lee, Tenafly & greater NY. Book today.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Aesthetic · Closter, NJ",
        headingHtml: "Zoom Teeth Whitening <em>— A Brighter Smile in a Single Visit.</em>",
        bodyHtml:
          "Professional-grade Zoom whitening — faster, safer, and more effective than over-the-counter solutions. Dramatic results in one appointment, carefully monitored by our team.",
      },
      {
        _type: "topicSection",
        tone: "alt",
        eyebrow: "How It Works",
        headingHtml: "Why professional whitening <em>is different.</em>",
        topics: [
          topic("Why Professional Whitening Is Different", "Over-the-counter whitening products are inconsistent and may damage gums or fail to deliver the results they promise. Professional Zoom whitening at MEMI Dental uses a clinically proven, light-activated system that removes deep staining and discoloration in a single appointment. The difference is not just in the shade — it is in the precision, the safety, and the longevity of the result."),
          topic("Zoom Whitening in Bergen County — How It Works", "Zoom whitening uses a professional-grade hydrogen peroxide gel activated by a specially designed LED light to break down stains at the molecular level — lifting years of discoloration in under an hour. The process is carefully monitored by our team to ensure your comfort throughout, and the results are immediate, dramatic, and long-lasting when maintained with proper care.", [
            "Single in-office appointment — approximately 60 minutes",
            "Multiple shades brighter in one session",
            "Safe for enamel when applied professionally",
            "Take-home maintenance trays included",
            "Results that last with proper care",
          ]),
          topic("Is Zoom Whitening Right for You?", "Professional whitening works best on natural teeth with extrinsic staining from coffee, tea, wine, or tobacco. During your consultation, Dr. Park or Dr. Lee will assess your teeth, discuss your goals, and recommend the approach that will deliver the most natural, even result for your specific situation — because even whitening should be personalized."),
        ],
      },
      cta("default", "A brighter smile, <em>in a single visit.</em>", "Book a Zoom whitening appointment at MEMI Dental in Closter, NJ.", "Book a Whitening Appointment"),
    ],
  },
  {
    _id: "page.en.insurance",
    _type: "page",
    locale: "en",
    slug: "insurance",
    route: "/insurance",
    template: "standard",
    seo: {
      title: "Dental Insurance Closter NJ | In-House Dental Plan & Flexible Payment | MEMI Dental",
      description:
        "MEMI Dental accepts most major dental insurance. No insurance? Our in-house dental membership plan covers exams, cleanings & discounts — no waiting periods. Flexible financing. Bergen County NJ.",
    },
    sections: [
      {
        _type: "heroSection",
        tone: "default",
        pad: "lg",
        eyebrow: "Insurance &amp; Payment · Closter, NJ",
        headingHtml: "Dental Insurance in NJ <em>— We Make Quality Care Accessible.</em>",
        bodyHtml:
          "We accept most major PPO plans, offer flexible monthly financing, and provide an In-House Membership Plan for patients without insurance — so cost is never a barrier to a healthy, confident smile.",
      },
      {
        _type: "topicSection",
        tone: "alt",
        eyebrow: "Coverage",
        headingHtml:
          "We accept most major <em>dental insurance plans in Bergen County.</em>",
        topics: [
          topic("Most Major PPO Plans Accepted", "At MEMI Dental in Closter, NJ, we accept most major PPO dental insurance plans and handle all claims and pre-authorizations on your behalf. Our team will review your benefits before your appointment so there are no surprises — only clarity."),
          topic("No Insurance? Our In-House Membership Plan", ["We believe access to quality dental care should not depend on having the right insurance plan. Our MEMI In-House Dental Membership Plan gives you immediate access to preventive care and significant discounts on all treatments — no deductibles, no waiting periods, no claim denials.", "For detailed information, please contact our representative."]),
          topic("Flexible Payment Plans — CareCredit & More", "We offer flexible monthly payment plans and financing options through CareCredit and other providers — so that the cost of care never stands between you and the smile you deserve."),
          topic("Korean & English Speaking Dental Billing Team", "Navigating dental insurance can be confusing. Our Korean and English-speaking billing team is here to simplify the process — explaining your coverage, submitting your claims, and finding every benefit available to you."),
        ],
      },
      {
        _type: "insetCardsSection",
        tone: "default",
        eyebrow: "At a Glance",
        headingHtml: "Two paths. <em>One promise.</em>",
        cards: [
          {
            title: "MEMI In-House Dental Plan",
            subtitle: "No Insurance? No Problem.",
            listItems: [
              "No deductibles · No waiting periods · No claim denials",
              "Predictable annual cost",
              "Please contact our representative for full plan details",
            ],
          },
          {
            title: "Dental Insurance &amp; Financing",
            subtitle: "We Work With Your Budget",
            listItems: [
              "Most major PPO insurance plans accepted",
              "We handle claims and pre-authorizations",
              "Flexible monthly payment plans available",
              "CareCredit &amp; financing options",
              "Korean &amp; English speaking billing team",
            ],
          },
        ],
      },
      cta("alt", "Quality care, <em>made accessible.</em>", "Talk to our team about your insurance and payment options.", "Book a Consultation"),
    ],
  },
];

const koStubs = [
  ["botox", "/ko/botox", "뉴저지 치과 보톡스 | 코스메틱 · 치료용 보톡스 Closter Bergen County | MEMI Dental", "뉴저지 Closter 공인 보톡스 시술자. 자연스러운 인상 개선을 위한 코스메틱 보톡스, TMJ 통증 · 이갈이를 위한 치료용 보톡스. 박지혜 원장 — 심미 치과 전문.", "심미 시술 · Closter, NJ · Bergen County", "뉴저지 치과 보톡스 — 심미 · 치료 시술.", "박지혜 원장은 심미 치과 전문가의 시각으로 보톡스를 시술합니다. 자연스럽고 산뜻한 결과를 — 환자분의 인상을 바꾸지 않고 더욱 돋보이게 만드는 방향으로. TMJ · 이갈이 치료에도 활용됩니다.", "/botox"],
  ["experience", "/ko/experience", "MEMI 경험 | 럭셔리 코스메틱 치과 NJ | MEMI Dental Closter", "뉴저지 Closter의 새로운 치과 진료 기준 — MEMI Dental. 정밀함, 예술성, 그리고 진심 어린 따뜻함. 셀럽 · 운동선수 · 가족이 신뢰하는 한인 치과의 특별한 경험.", "MEMI 경험 · Closter, NJ", "이곳은 일반적인 치과가 아닙니다.", "문을 들어서는 순간부터 차이를 느끼실 수 있습니다. 진료의 질뿐 아니라, 환자분이 느끼시는 감각의 차이 — 서두르지 않고, 충분히 듣고, 집처럼 편안한. 그것이 MEMI의 기준입니다.", "/experience"],
  ["family-care", "/ko/family-care", "뉴저지 가족 · 소아 치과 Closter | Bergen County 어린이 치과 | MEMI Dental", "뉴저지 Closter 가족 · 소아 치과. 어린이 · 청소년 · 성인을 위한 종합 진료. 박지혜 원장 — 환자 중심의 가족 치과. 따뜻하고 꼼꼼한 진료. 前 Glow Dental.", "가족 진료 · Closter, NJ", "모든 연령이 편안한 가족 · 소아 치과.", "스케일링 · 충치 치료부터 예방 진료까지, 모든 연령대를 위한 종합 가족 치과. 따뜻하고 부드러우며 꼼꼼한 진료 — 평생 건강한 미소의 시작입니다.", "/family-care"],
  ["implants", "/ko/implants", "뉴저지 임플란트 | 10,000건 이상 임상 | Bergen County 임플란트 전문의 | MEMI Dental", "98.4%의 10년 임플란트 생존율. 10,000건 이상의 임상. 이준호 원장 — 근거 중심의 최소 침습 임플란트 수술. 적은 통증, 뛰어난 결과. 뉴저지 Closter.", "임플란트 진료 · Closter, NJ · Bergen County", "10,000건 이상의 임상. 98.4%의 10년 생존율.", "이준호 원장은 단일 임플란트부터 골이식 · 상악동 거상술이 동반되는 전악 보철까지 10,000건 이상의 임플란트 수술을 시행해 왔습니다. 차별점은 단순히 케이스 수가 아니라 결과 — 10년 추적 데이터 기준 98.4%의 생존율이 이를 증명합니다.", "/implants"],
  ["insurance", "/ko/insurance", "Closter NJ 치과 보험 | 자체 멤버십 플랜 · 유연한 결제 | MEMI Dental", "MEMI Dental은 대부분의 주요 치과 보험을 받습니다. 보험이 없으시다면? 자체 멤버십 플랜으로 검진 · 스케일링 · 할인 혜택 — 대기 기간 없음. 유연한 파이낸싱. Bergen County NJ.", "보험 · 결제 · Closter, NJ", "치과 보험 — 양질의 진료를 누구에게나.", "대부분의 주요 PPO 보험을 받으며, 유연한 월별 결제 플랜과 보험이 없으신 분들을 위한 자체 멤버십 플랜을 제공합니다 — 비용이 건강한 미소의 장벽이 되지 않도록.", "/insurance"],
  ["invisalign", "/ko/invisalign", "뉴저지 인비절라인 | 공인 제공자 Closter · Bergen County | MEMI Dental", "뉴저지 Closter 공인 인비절라인 제공자. 청소년 · 성인을 위한 자연스러운 투명교정. 박지혜 원장 — Bergen County, Demarest, Tenafly 일대 인비절라인 전문.", "교정 · Closter, NJ · Bergen County", "뉴저지 인비절라인 — 자연스럽고 눈에 띄지 않게.", "박지혜 원장은 자연스럽고 아름답게 정렬된 결과를 추구하는 공인 인비절라인 제공자입니다. 단순히 치아를 움직이는 것이 아니라, 교합 · 안면 조화 · 장기적인 구강 건강을 함께 고려한 치료를 진행합니다.", "/invisalign"],
  ["preventive-care", "/ko/preventive-care", "뉴저지 예방 치과 | 나이트가드 · 불소 · 수면 무호흡 치료 | MEMI Dental Closter", "뉴저지 Closter 예방 치과 진료. 이갈이용 맞춤 나이트가드, 불소 도포, 수면 무호흡 구강 장치. 문제가 발생하기 전에 건강을 지킵니다.", "예방 진료 · Closter, NJ", "평생 가는 미소를 위한 예방 치과.", "이갈이용 맞춤 나이트가드, 불소 도포, 수면 무호흡 구강 장치 — 문제가 시작되기 전에 환자분의 건강을 지키는 진료입니다.", "/preventive-care"],
  ["restorative", "/ko/restorative", "뉴저지 크라운 · 브릿지 | 보철 치과 | MEMI Dental", "뉴저지 Closter 크라운 · 브릿지 · 보철 치과. 세계적 수준의 기공 품질. 자연치를 살릴 수 있는 모든 방법을 우선시합니다. 정밀 적합 · 기능 회복 보철. Bergen County · NY 일대.", "보철 진료 · Closter, NJ", "자연치를 살리는 보철 — 한 번에 한 치아씩.", "MEMI Dental의 모든 보철 진료는 한 가지 질문에서 시작됩니다 — 자연치를 살릴 수 있는 방법이 있는가? 가능한 한 적게 치료하고, 정직하게 진단하며, 더 큰 시술을 권하기 전에 모든 옵션을 충분히 검토합니다.", "/restorative"],
  ["teeth-whitening", "/ko/teeth-whitening", "뉴저지 Zoom 치아 미백 | 전문가 미백 Closter Bergen County | MEMI Dental", "뉴저지 Closter 전문가용 Zoom 치아 미백. 가정용 제품보다 빠르고 안전하며 효과적입니다. 한 번의 방문으로 극적인 결과. Bergen County · Fort Lee · Tenafly · NY 일대. 지금 예약하세요.", "심미 진료 · Closter, NJ", "Zoom 치아 미백 — 한 번의 방문으로 더 밝은 미소.", "전문가용 Zoom 미백은 시판 제품보다 빠르고 안전하며 효과적입니다. 한 번의 시술로 극적인 결과를 — 저희 팀이 시술 내내 환자분의 편안함을 세심하게 모니터링합니다.", "/teeth-whitening"],
  ["urgent-care", "/ko/urgent-care", "응급 치과 NJ | 치통 · 신경치료 · 응급 진료 | MEMI Dental Closter", "뉴저지 Bergen County 응급 치과. 치통, 깨진 치아, 신경치료, 사랑니 발치까지 — 한국어 가능 응급 진료 팀이 Closter, Fort Lee 및 NJ 전역에 진료를 제공합니다. 지금 전화하세요.", "응급 진료 · Closter, NJ · 당일 예약 가능", "응급 치과 진료 — 가장 필요한 순간에 함께합니다.", "치과 통증은 기다려주지 않습니다. 저희도 마찬가지입니다. 갑작스러운 치통부터 복합 골절까지, MEMI Dental은 전 범위의 응급 상황에 정밀하고 침착하게 대응합니다. 먼저 저희에게 연락해 주세요.", "/urgent-care"],
  ["veneers", "/ko/veneers", "뉴저지 라미네이트 | 무삭제 라미네이트 · 스마일 디자인 Bergen County | MEMI Dental", "뉴저지 최고 수준의 무삭제 · 포세린 라미네이트. 스마일 디자인, 미리보기 시뮬레이션, 최소 침습 코스메틱 치료. 국제 라미네이트 교육자 이준호 원장. Closter · Fort Lee · Bergen County · NY 일대.", "코스메틱 진료 · Closter, NJ · Bergen County", "정밀함과 예술성이 만나는 곳.", "세계적 수준의 마스터 세라미스트와 협업하여 한 장씩 손으로 쌓아 올리는 포세린 라미네이트. 치료 전 스마일 미리보기를 통해 결과를 미리 확인하실 수 있습니다. 이준호 원장은 국제적으로 인정받는 라미네이트 교육자입니다.", "/veneers"],
];

for (const [slug, route, title, description, eyebrow, headingHtml, introHtml, englishHref] of koStubs) {
  pages.push({
    _id: `page.ko.${slug}`,
    _type: "page",
    locale: "ko",
    slug,
    route,
    template: "koStub",
    seo: { title, description },
    sections: [
      {
        _type: "koStubSection",
        tone: "default",
        pad: "lg",
        eyebrow,
        headingHtml,
        introHtml,
        englishHref,
        englishLabel: "View in English",
        button: { label: "예약 문의", href: bookingUrl },
      },
    ],
  });
}

const sourcePaths = [
  "src/pages/index.astro",
  "src/pages/experience.astro",
  "src/pages/urgent-care.astro",
  "src/pages/veneers.astro",
  "src/pages/implants.astro",
  "src/pages/invisalign.astro",
  "src/pages/botox.astro",
  "src/pages/preventive-care.astro",
  "src/pages/restorative.astro",
  "src/pages/family-care.astro",
  "src/pages/teeth-whitening.astro",
  "src/pages/insurance.astro",
  "src/pages/ko/index.astro",
  "src/pages/ko/experience.astro",
  "src/pages/ko/urgent-care.astro",
  "src/pages/ko/veneers.astro",
  "src/pages/ko/implants.astro",
  "src/pages/ko/invisalign.astro",
  "src/pages/ko/botox.astro",
  "src/pages/ko/preventive-care.astro",
  "src/pages/ko/restorative.astro",
  "src/pages/ko/family-care.astro",
  "src/pages/ko/teeth-whitening.astro",
  "src/pages/ko/insurance.astro",
  "src/i18n/en.ts",
  "src/i18n/ko.ts",
  "src/i18n/types.ts",
  "src/components/Header.astro",
  "src/components/Footer.astro",
  "src/components/NavMenu.svelte",
  "src/components/KoStub.astro",
];

const sourceFiles = {};
for (const sourcePath of sourcePaths) {
  sourceFiles[sourcePath] = await readFile(sourcePath, "utf8");
}

const keyify = (value, pathParts = []) => {
  if (Array.isArray(value)) {
    return value.map((item, index) => {
      const next = keyify(item, [...pathParts, String(index)]);
      if (next && typeof next === "object" && !Array.isArray(next)) {
        return {
          _key: next._key ?? `k${[...pathParts, String(index)].join("_")}`,
          ...next,
        };
      }
      return next;
    });
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        keyify(item, [...pathParts, key]),
      ]),
    );
  }

  return value;
};

const keyedSiteSettings = keyify(siteSettings);
const keyedPages = keyify(pages);

const snapshot = {
  version: 1,
  generatedAt: "2026-05-21",
  note:
    "Pre-Sanity migration content snapshot. The structured content powers the fallback renderer; sourceFiles preserves the original page/component/i18n files verbatim so no website copy is lost.",
  siteSettings: keyedSiteSettings,
  pages: keyedPages,
  sourceFiles,
};

const docs = [
  keyedSiteSettings,
  ...keyedPages.map((page) => ({
    _id: page._id,
    _type: "page",
    locale: page.locale,
    slug: page.slug,
    route: page.route,
    template: page.template,
    seo: page.seo,
    sections: page.sections,
  })),
];

await mkdir("src/data", { recursive: true });
await mkdir("sanity/import", { recursive: true });
await writeFile(
  "src/data/siteContent.snapshot.json",
  `${JSON.stringify(snapshot, null, 2)}\n`,
);
await writeFile(
  "sanity/import/memi-site-documents.ndjson",
  `${docs.map((doc) => JSON.stringify(doc)).join("\n")}\n`,
);

console.log(
  `Wrote ${pages.length} page documents plus siteSettings to src/data/siteContent.snapshot.json and sanity/import/memi-site-documents.ndjson`,
);
