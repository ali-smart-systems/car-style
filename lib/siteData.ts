export const SITE_URL = "https://www.carstyle-sa.com";
export const WHATSAPP_LINK = "https://api.whatsapp.com/send?phone=966553368215";
export const PHONE_LINK = "tel:+966553368215";
export const PHONE_DISPLAY = "+966 55 336 8215";
export const PHONE_LOCAL = "0553368215";
export const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=24.6472152,46.7202241";
export const GOOGLE_REVIEW_LINK = "https://g.page/r/Cd_j_pTnHdnuEBI/review";
export const IFRAME_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.316983981535!2d46.720224099999996!3d24.647215199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f05004523496d%3A0xb50ca2dd987b9ab6!2z2YPYp9ix2LPYqtin2YrZhCDZhNix2LQg2KfZhNiv2YrZg9mI2LHYp9iqINin2YTYr9in2K7ZhNmK2Ycg2YjYp9mE2KzZhtmI2Lc!5e0!3m2!1sar!2s!4v1796846380091!5m2!1sar!2s";

export function getWhatsAppBookingUrl(serviceLabel?: string): string {
  const text = serviceLabel
    ? `السلام عليكم مركز كارستايل، أرغب بالاستفسار وحجز موعد لخدمة (${serviceLabel}) مع ضمان السنتين.`
    : "السلام عليكم مركز كارستايل بالرياض، أرغب بالاستفسار وحجز موعد لسيارتي مع ضمان السنتين.";
  return `${WHATSAPP_LINK}&text=${encodeURIComponent(text)}`;
}

export type ServiceId =
  | "rubber-matte-spray"
  | "rims-painting"
  | "interior-trim-painting"
  | "black-edition";

export const EXECUTION_LOCATION = "تنفيذ: محل كارستايل - حي الغرابي، الرياض";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  primaryService: ServiceId;
  services: ServiceId[];
  location: string;
  tag: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  id: ServiceId;
  slug: `/${ServiceId}`;
  number: string;
  title: string;
  shortTitle: string;
  englishSubtitle: string;
  badge: string;
  heroImage: string;
  heroAlt: string;
  shortDescription: string;
  longDescription: string;
  finishType: string;
  idealFor: string;
  executionTime: string;
  warrantyText: string;
  features: [string, string, string];
  detailedBenefits: { title: string; desc: string }[];
  popularOptions: string[];
  processSteps: { step: string; title: string; desc: string }[];
  metrics: {
    durability: number;
    precision: number;
    uniqueness: number;
  };
  accentBorder: string;
  hoverTitleColor: string;
  accentBg: string;
  ctaStyle: string;
  captionColor: string;
  captionCode: string;
  seoIntro: string;
  faqs: ServiceFAQ[];
}

export interface RiyadhZone {
  region: string;
  enRegion: string;
  neighborhoods: string[];
  summary: string;
}

export const RIYADH_ZONES: RiyadhZone[] = [
  {
    region: "شمال الرياض",
    enRegion: "North Riyadh",
    neighborhoods: ["الياسمين", "النرجس", "الملقا", "العقيق", "الصحافة", "حطين"],
    summary:
      "نخدم عملاء شمال الرياض من أحياء الياسمين، النرجس، الملقا، العقيق، الصحافة، وحطين بأعلى معايير رش السيارات الفاخرة والرياضية.",
  },
  {
    region: "شرق الرياض",
    enRegion: "East Riyadh",
    neighborhoods: ["الروضة", "الرمال", "قرطبة", "اليرموك"],
    summary:
      "وصول سهل وسريع لعملائنا في شرق الرياض من الروضة، الرمال، قرطبة، واليرموك لتنفيذ رش مطفي مطاطي ورش جنوط وبلاك إديشن بضمان سنتين.",
  },
  {
    region: "غرب وجنوب الرياض",
    enRegion: "West & South Riyadh",
    neighborhoods: ["ظهرة لبن", "السويدي", "الشفا"],
    summary:
      "نستقبل يومياً عملاء غرب الرياض وجنوب الرياض من ظهرة لبن، السويدي، والشفا لتجديد الديكورات الداخلية ورش الجنوط والمطفي المطاطي.",
  },
  {
    region: "وسط الرياض والمنطقة الصناعية",
    enRegion: "Central Riyadh",
    neighborhoods: ["العليا", "الغرابي", "الصناعية القديمة"],
    summary:
      "موقعنا الاستراتيجي في قلب الرياض بحي الغرابي قريب جداً من العليا والصناعية القديمة ووسط الرياض لتسليم دقيق وسريع.",
  },
];

export const ALL_RIYADH_AREAS: string[] = [
  "شمال الرياض",
  "شرق الرياض",
  "غرب الرياض",
  "جنوب الرياض",
  "وسط الرياض",
  "حي الياسمين",
  "حي النرجس",
  "حي الملقا",
  "حي العقيق",
  "حي الصحافة",
  "حي حطين",
  "حي الروضة",
  "حي الرمال",
  "حي قرطبة",
  "حي اليرموك",
  "حي ظهرة لبن",
  "حي السويدي",
  "حي الشفا",
  "حي العليا",
  "الصناعية القديمة",
  "حي الغرابي",
];

export const SERVICES_DATA: ServiceDefinition[] = [
  {
    id: "rubber-matte-spray",
    slug: "/rubber-matte-spray",
    number: "01",
    title: "رش مطفي مطاطي",
    shortTitle: "مطفي مطاطي",
    englishSubtitle: "MATTE PEELABLE RUBBER PAINT",
    badge: "قابل للإزالة + حماية",
    heroImage: "/images/services/matte-rubber.jpg",
    heroAlt:
      "رش مطفي مطاطي قابل للإزالة لسيارة رياضية أسود مطفي — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    shortDescription:
      "طلاء مطفي مطاطي متطور يمنح سيارتك إطلالة رياضية مطفية فاخرة مع حماية فعّالة لبوية الوكالة الأصلية، وقابل للإزالة بالكامل متى رغبت دون أي أثر.",
    longDescription:
      "تُعد خدمة الرش المطفي المطاطي في مركز كارستايل بالرياض الحل الأمثل لمن يرغب في تغيير لون سيارته بالكامل إلى لمسة مطفية مخملية فاخرة (أسود مطفي، رمادي تيتانيوم، أبيض لؤلؤي مطفي، شامبين مطفي، فضي مطفي) مع الحفاظ الكامل على طلاء الوكالة الأصلي. يتم تطبيق الرش المطاطي بعدة طبقات متوازنة وموزونة بمواد عالية الجودة مقاومة لأشعة الشمس وحرارة صيف الرياض، ويمكن إزالته لاحقاً بسهولة دون إضرار ببوية السيارة، ومشمول بضمان سنتين شامل.",
    finishType: "مطفي مطاطي مرن قابل للإزالة",
    idealFor: "تجديد لون السيارة بلمسة مطفية فاخرة مع الحفاظ على بوية الوكالة",
    executionTime: "من يوم إلى يومين عمل حسب حجم السيارة",
    warrantyText: "ضمان سنتين على ثبات اللون وعدم التقشير والتشقق ومقاومة الحرارة",
    features: [
      "ملمس مطفي مخملي متجانس يقاوم حرارة شمس الرياض",
      "يحمي الطلاء الأصلي للسيارة ويمكن إزالته بأمان تام",
      "ضمان سنتين على ثبات اللون وجودة الالتصاق",
    ],
    detailedBenefits: [
      {
        title: "حماية كاملة لبوية الوكالة",
        desc: "يشكّل الطلاء المطاطي طبقة عازلة مرنة تحمي دهان السيارة الأصلي من الخدوش الخفيفة والسافي وأشعة الشمس فوق البنفسجية.",
      },
      {
        title: "قابل للإزالة بالكامل دون أثر",
        desc: "يمكن تقشير وإزالة الرش المطفي المطاطي متى رغبت ليعود طلاء الوكالة كما كان تماماً دون الحاجة لصنفرة أو إعادة دهان.",
      },
      {
        title: "مقاوم لحرارة الرياض والغسيل",
        desc: "نستخدم خامات مطاطية أصلية تتحمل درجات الحرارة العالية والغسيل المتكرر دون بهتان أو تغير في درجة اللون المطفي.",
      },
      {
        title: "تشكيلة ألوان مطفية وساتان فاخرة",
        desc: "تتوفر درجات الأسود المطفي، الرمادي التيتانيوم، الأبيض اللؤلؤي المطفي، الشامبين الذهبي، الفضي، والزيتي المطفي.",
      },
      {
        title: "عزل وتفكيك دقيق لكل تفصيلة",
        desc: "نحرص على تغليف الزجاج والأنوار والجلديات والحواف بدقة متناهية للحصول على تشطيب نظيف يضاهي طلاء المصنع.",
      },
      {
        title: "ضمان سنتين مكتوب وحقيقي",
        desc: "جميع أعمال الرش المطفي المطاطي في كارستايل الرياض مشمولة بضمان لمدة سنتين على الثبات وجودة التنفيذ.",
      },
    ],
    popularOptions: [
      "أسود مطفي فاحم (Matte Black)",
      "رمادي تيتانيوم مطفي (Matte Titanium Grey)",
      "أبيض لؤلؤي مطفي (Matte Pearl White)",
      "شامبين ذهبي مطفي (Matte Champagne)",
      "فضي ساتان مطفي (Matte Satin Silver)",
      "رمادي فحمي مطفي (Charcoal Matte)",
    ],
    processSteps: [
      {
        step: "01",
        title: "الغسيل العميق وإزالة الشمع والزيوت",
        desc: "تنظيف هيكل السيارة بمواد مخصصة لضمان خلو السطح من الأتربة والزيوت وتحقيق أقصى التصاق.",
      },
      {
        step: "02",
        title: "العزل الدقيق للزجاج والملحقات",
        desc: "تغليف المصابيح والزجاج والحساسات والمطاطيات بدقة عالية لخطوط رش نظيفة ومستقيمة.",
      },
      {
        step: "03",
        title: "الرش بطبقات مطاطية متوازنة",
        desc: "تطبيق طبقات متتالية بسماكة مدروسة تمنح لوناً متجانساً وملمساً مخملياً قابلاً للإزالة بسهولة مستقبلاً.",
      },
      {
        step: "04",
        title: "التجفيف والفحص النهائي وضمان السنتين",
        desc: "مراجعة جميع الزوايا تحت الإضاءة القوية وتسليم سيارتك مع شهادة ضمان سنتين من مركز كارستايل.",
      },
    ],
    metrics: { durability: 96, precision: 95, uniqueness: 98 },
    accentBorder: "hover:border-emerald-400/50",
    hoverTitleColor: "group-hover:text-emerald-300",
    accentBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    ctaStyle: "border-emerald-400/40 hover:bg-emerald-400 hover:text-slate-950",
    captionColor: "text-emerald-200/90",
    captionCode: "MATTE RUBBER COAT",
    seoIntro:
      "يقدم مركز كارستايل بالرياض أفضل خدمة رش مطفي مطاطي للسيارات (بلاستي ديب مطور ورش مطاطي قابل للإزالة) لجميع أحياء الرياض: شمال الرياض (الياسمين، النرجس، الملقا، العقيق، الصحافة، حطين)، شرق الرياض (الروضة، الرمال، قرطبة، اليرموك)، غرب وجنوب الرياض (ظهرة لبن، السويدي، الشفا)، ووسط الرياض (العليا، الغرابي، الصناعية القديمة) بضمان سنتين.",
    faqs: [
      {
        question: "هل الرش المطفي المطاطي يضر ببوية الوكالة الأصلية؟",
        answer:
          "لا أبداً، بل على العكس يعمل الرش المطفي المطاطي كطبقة حماية مرنة فوق بوية الوكالة دون أي صنفرة لها، ويمكن إزالته بالكامل لاحقاً ليعود الطلاء الأصلي سليماً.",
      },
      {
        question: "كم مدة ضمان الرش المطفي المطاطي في كارستايل بالرياض؟",
        answer:
          "نقدم ضماناً حقيقياً لمدة سنتين على ثبات اللون ومقاومة التقشير والبهتان تحت حرارة وشمس الرياض.",
      },
      {
        question: "هل يتحمل الرش المطاطي الغسيل العادي وغسيل البخار؟",
        answer:
          "نعم، يتحمل الغسيل الدوري بالماء والصابون المخصص للسيارات بكل أمان، ونزود العميل بنصائح عناية بسيطة للحفاظ على الملمس المخملي لسنوات.",
      },
      {
        question: "ما هي أبرز الألوان المتوفرة في الرش المطفي المطاطي؟",
        answer:
          "تتوفر جميع الدرجات المطلوبة مثل الأسود المطفي، الرمادي التيتانيوم، الأبيض اللؤلؤي المطفي، الشامبين، الفضي المطفي، والرمادي الفحمي مع إمكانية مطابقة ألوان خاصة.",
      },
    ],
  },
  {
    id: "rims-painting",
    slug: "/rims-painting",
    number: "02",
    title: "رش جنوط",
    shortTitle: "رش جنوط",
    englishSubtitle: "ALLOY RIM REFINISHING",
    badge: "مقاوم للحرارة",
    heroImage: "/images/services/rims.jpg",
    heroAlt:
      "رش جنوط حراري مقاوم للحرارة والخدوش لجنط رياضي — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    shortDescription:
      "تجديد ورش الجنوط بدهانات حرارية احترافية تتحمل حرارة الفرامل وعوامل الطريق، لإخفاء الخدوش وتحويل جنوط سيارتك إلى مظهر رياضي متقن.",
    longDescription:
      "في مركز كارستايل بالرياض نعيد لجنوط سيارتك رونقها الرياضي الأصيل عبر خدمة رش الجنوط بالدهانات الحرارية المقاومة لحرارة الهوبات والفرامل وغبار الطريق. نقوم بمعالجة وصنفرة الحكات والخدوش الناتجة عن الأرصفة بدقة، ثم نطبق طبقات أساس ولون ولكر حماية حراري (أسود لامع بيانو، أسود مطفي، فيراني غامق، برونزي رياضي، ذهبي مطفي، فضي وكالة) مع ضمان سنتين كامل على الثبات وعدم التقشير.",
    finishType: "طلاء حراري مخصص للجنوط والسبائك",
    idealFor: "تجديد الجنوط المتضررة أو ترقية المظهر الرياضي للسيارة",
    executionTime: "خلال نفس اليوم (من 3 إلى 6 ساعات عمل)",
    warrantyText: "ضمان سنتين على ثبات الطلاء الحراري ومقاومة حرارة الفرامل والغسيل",
    features: [
      "دهانات حرارية عالية الثبات مقاومة للغسيل والأتربة",
      "صنفرة ومعالجة الحكات والخدوش قبل الرش بدقة عالية",
      "ضمان سنتين مع خيارات أسود، مطفي، فيراني، وبرونزي",
    ],
    detailedBenefits: [
      {
        title: "معالجة الخدوش وحكات الأرصفة",
        desc: "نقوم بصنفرة وتسوية الخدوش والحكات السطحية في حواف الجنوط قبل الرش لتبدو الجنوط كالجديدة تماماً.",
      },
      {
        title: "دهان حراري مخصص للجنوط",
        desc: "نستخدم طلاءً حرارياً احترافياً يتحمل حرارة المكابح العالية ومواد غسيل السيارات دون تقشير أو اصفرار.",
      },
      {
        title: "تنوع كبير في الألوان الرياضية",
        desc: "اختر بين الأسود اللامع، الأسود المطفي، الفيراني (Gunmetal)، الذهبي المطفي، البرونزي، أو لون الوكالة الفضي.",
      },
      {
        title: "عزل احترافي للكفرات والبلوف",
        desc: "تغطية دقيقة للإطارات والصمامات والمسامير لضمان عدم وصول أي رذاذ طلاء لغير سطح الجنط.",
      },
      {
        title: "إمكانية تنسيق رش الكليبرات",
        desc: "تناسق بصري مذهل عند دمج رش الجنوط مع بكج بلاك إديشن لتكامل الهوية الرياضية لسيارتك.",
      },
      {
        title: "سرعة تنفيذ وضمان سنتين",
        desc: "ننجز رش الجنوط الأربعة بدقة عالية وفي وقت قياسي مع ضمان سنتين على جميع أعمال رش الجنوط.",
      },
    ],
    popularOptions: [
      "أسود لامع بيانو (Gloss Black)",
      "أسود مطفي رياضي (Matte Black)",
      "فيراني غامق (Gunmetal Grey)",
      "ذهبي مطفي فاخر (Satin Gold)",
      "برونزي رياضي (Matte Bronze)",
      "فضي وكالة أصلي (OEM Silver)",
    ],
    processSteps: [
      {
        step: "01",
        title: "فحص الجنوط وإزالة الأوساخ والزيوت",
        desc: "تنظيف عميق لإزالة برادة الفرامل والدهون العالقة بجميع زوايا وأضلاع الجنط.",
      },
      {
        step: "02",
        title: "معالجة الحكات والصنفرة المتدرجة",
        desc: "تسوية خدوش الأرصفة وصنفرة السطح ليكون أملساً وجاهزاً لاستقبال الأساس الحراري.",
      },
      {
        step: "03",
        title: "تطبيق الأساس واللون ولكر الحماية الحراري",
        desc: "رش طبقات متناسقة من البرايمر ثم اللون المختار ثم طبقة حماية لامعة أو مطفية مقاومة للحرارة.",
      },
      {
        step: "04",
        title: "التجفيف والفحص وتسليم ضمان السنتين",
        desc: "فحص كل جنط تحت الإضاءة للتأكد من التجانس والنعومة وتسليم السيارة مع ضمان سنتين.",
      },
    ],
    metrics: { durability: 97, precision: 96, uniqueness: 92 },
    accentBorder: "hover:border-amber-400/50",
    hoverTitleColor: "group-hover:text-amber-300",
    accentBg: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    ctaStyle: "border-amber-400/40 hover:bg-amber-400 hover:text-slate-950",
    captionColor: "text-amber-200/90",
    captionCode: "ALLOY RIMS FINISH",
    seoIntro:
      "أفضل مركز رش جنوط بالرياض في حي الغرابي يقدم خدمة تجديد وطلاء الجنوط الحراري لجميع أنواع السيارات الفاخرة والرياضية والسيدان والدفع الرباعي لعملاء شمال الرياض وشرق الرياض وغرب الرياض وجنوب ووسط الرياض (الياسمين، النرجس، الملقا، العقيق، الصحافة، حطين، الروضة، الرمال، قرطبة، اليرموك، ظهرة لبن، السويدي، الشفا، العليا، الصناعية القديمة) بضمان سنتين.",
    faqs: [
      {
        question: "هل طلاء الجنوط يتحمل حرارة الفرامل وغسيل الضغط العالي؟",
        answer:
          "نعم، نستخدم دهانات حرارية عالية الجودة مع طبقة حماية (لكر) مخصصة للجنوط تتحمل حرارة المكابح والغسيل بالضغط العالي دون تقشير.",
      },
      {
        question: "هل تعالجون حكات الرصيف والخدوش قبل رش الجنوط؟",
        answer:
          "بالتأكيد، نقوم بمعالجة وصنفرة الخدوش والحكات السطحية قبل الرش حتى يستعيد الجنط شكله الأملس النظيف.",
      },
      {
        question: "كم يستغرق وقت رش 4 جنوط في مركز كارستايل بالرياض؟",
        answer:
          "غالباً يتم إنجاز رش الجنوط الأربعة خلال نفس اليوم (حوالي 3 إلى 6 ساعات) مع التجفيف والفحص الدقيق.",
      },
      {
        question: "هل يشمل رش الجنوط ضمان سنتين؟",
        answer:
          "نعم، جميع أعمال رش الجنوط في مركز كارستايل مشمولة بضمان سنتين على ثبات اللون وجودة الالتصاق وعدم التقشير.",
      },
    ],
  },
  {
    id: "interior-trim-painting",
    slug: "/interior-trim-painting",
    number: "03",
    title: "رش الديكورات الداخلية",
    shortTitle: "ديكورات داخلية",
    englishSubtitle: "INTERIOR TRIM PAINTING",
    badge: "تشطيب داخلي فاخر",
    heroImage: "/images/services/interior.jpg",
    heroAlt:
      "رش الديكورات الداخلية للسيارات بيانو بلاك وساتان وتجديد الكونسول والطبلون — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    shortDescription:
      "إعادة تجديد وتغيير لون الديكورات الداخلية للمقصورة (الكونسول، فتحات التكييف، وتطعيمات الأبواب والطبلون) بدقة فائقة تمنح داخليتك أناقة متجددة.",
    longDescription:
      "تتعرض الديكورات الداخلية للسيارة مع الوقت للخدوش والبهتان والتقشير بسبب أشعة الشمس والاستخدام اليومي. في مركز كارستايل بالرياض نعيد لمقصورة سيارتك فخامتها الأصلية أو نحولها إلى تصميم مخصص عبر فك وعزل قطع الديكور الداخلي (الكونسول الوسطي، إطار الشاشة، فتحات التكييف، مقابض وتطعيمات الأبواب، ديكور الطبلون والدركسون) ورشها بدهانات داخلية ناعمة مقاومة للخدش ولمس اليد اليومي مع ضمان سنتين.",
    finishType: "طلاء ديكورات داخلية عالي الدقة (بيانو بلاك / ساتان / مخصص)",
    idealFor: "إزالة بهتان وخدوش الديكورات الداخلية أو تخصيص ألوان المقصورة",
    executionTime: "من 4 ساعات إلى يوم عمل حسب عدد القطع",
    warrantyText: "ضمان سنتين على ثبات اللون ونقاء التشطيب ومقاومة اللمس والحرارة الداخلية",
    features: [
      "فك وعزل احترافي لقطع الديكور لضمان نظافة المقصورة",
      "تشطيب ناعم مقاوم للخدش ولمس اليد اليومي",
      "ضمان سنتين على ثبات اللون ونقاء التشطيب الداخلي",
    ],
    detailedBenefits: [
      {
        title: "تجديد الديكورات الباهتة والمخدوشة",
        desc: "نعالج خدوش الكونسول وتقشر أزرار وتطعيمات الأبواب والطبلون لتعود المقصورة بمظهر الوكالة النظيف.",
      },
      {
        title: "تشطيب بيانو بلاك وساتان فاخر",
        desc: "نوفر خيارات الأسود اللامع (Piano Black)، الأسود المطفي الناعم، الفضي الساتان، الرمادي المعدني، والبيج المطابق للوكالة.",
      },
      {
        title: "فك وتركيب آمن بدون أصوات",
        desc: "فنيون متخصصون في فك وتركيب قطع الديكور بدقة تحافظ على الكلبسات الأصلية وتمنع أي أصوات بعد التركيب.",
      },
      {
        title: "مقاومة لحرارة المقصورة ولمس اليد",
        desc: "مواد طلاء مخصصة للقطع البلاستيكية والمعدنية الداخلية تتحمل حرارة الصيف داخل السيارة والاستخدام اليومي.",
      },
      {
        title: "تناسق تام مع ألوان المراتب والجلد",
        desc: "نساعدك في اختيار درجة اللون الأنسب لتناغم الديكور مع فرش ومراتب سيارتك الداخلية.",
      },
      {
        title: "ضمان سنتين على جميع القطع الداخلية",
        desc: "نضمن ثبات اللون ونعومة الملمس وعدم التقشير لمدة سنتين كاملتين بإشراف مباشر في كارستايل.",
      },
    ],
    popularOptions: [
      "أسود بيانو لامع (Piano Black)",
      "أسود ساتان مطفي ناعم (Soft Satin Black)",
      "تيتانيوم وفضي مطفي (Brushed/Satin Silver)",
      "رمادي فحمي داخلي (Dark Anthracite)",
      "تجديد لون الوكالة (بيج / جملي / أسود)",
      "تطعيمات كاربون ومطفي مخصص",
    ],
    processSteps: [
      {
        step: "01",
        title: "المعاينة وتحديد قطع الديكور واللون",
        desc: "فحص ديكور المقصورة وتحديد القطع المطلوب تجديدها واختيار الدرجة المناسبة (بيانو، مطفي، وكالة).",
      },
      {
        step: "02",
        title: "الفك الاحترافي والتنظيف وإزالة الدهون",
        desc: "فك القطع بأدوات مخصصة لا تترك أثراً ثم تنظيفها وإزالة ملمعات الطبلون السابقة بالكامل.",
      },
      {
        step: "03",
        title: "التأسيس للبلاستيك والرش الدقيق",
        desc: "رش طبقة أساس مخصصة للبلاستيك تضمن الالتصاق التام، متبوعة بطبقات اللون وطبقة الحماية المقاومة للخدش.",
      },
      {
        step: "04",
        title: "التركيب المتقن والفحص وضمان السنتين",
        desc: "إعادة تركيب كل قطعة بدقة الوكالة والتأكد من سلامة الأزرار والحساسات مع ضمان سنتين.",
      },
    ],
    metrics: { durability: 94, precision: 98, uniqueness: 95 },
    accentBorder: "hover:border-blue-400/50",
    hoverTitleColor: "group-hover:text-blue-300",
    accentBg: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    ctaStyle: "border-blue-400/40 hover:bg-blue-500 hover:text-white",
    captionColor: "text-blue-200/90",
    captionCode: "INTERIOR TRIM PAINT",
    seoIntro:
      "مركز كارستايل بالرياض متخصص في رش الديكورات الداخلية للسيارات (تخشيب، بيانو بلاك، تجديد الكونسول والطبلون وفتحات المكيف والأبواب) لخدمة عملاء جميع أحياء الرياض: الياسمين، النرجس، الملقا، العقيق، الصحافة، حطين، الروضة، الرمال، قرطبة، اليرموك، ظهرة لبن، السويدي، الشفا، العليا، الغرابي، والصناعية القديمة مع ضمان سنتين.",
    faqs: [
      {
        question: "هل يتم فك قطع الديكور الداخلي قبل الرش؟",
        answer:
          "نعم، يتم فك القطع القابلة للفك بعناية فائقة بأدوات مخصصة، وعزل أي أجزاء ثابتة بدقة تامة لضمان عدم وصول أي رذاذ لداخل المقصورة.",
      },
      {
        question: "هل يمكن تحويل التخشيب القديم إلى بيانو بلاك أو أسود مطفي؟",
        answer:
          "بكل تأكيد، من أكثر الطلبات لدينا في الرياض تحويل التخشيب أو الديكورات الفضية القديمة إلى أسود بيانو لامع أو أسود ساتان فاخر بلمسة سيارات الفئة العليا.",
      },
      {
        question: "هل طلاء الديكورات الداخلية يتأثر بالعطور أو حرارة الشمس؟",
        answer:
          "نستخدم طبقات أساس وبوية مخصصة للبلاستيك الداخلي مقاومة لحرارة مقصورة السيارة ولمس اليد اليومي ومشمولة بضمان سنتين.",
      },
      {
        question: "كم يستغرق رش الديكورات الداخلية؟",
        answer:
          "يعتمد على عدد القطع، وغالباً ينجز خلال 4 ساعات إلى يوم عمل واحد ليكون جافاً ومثبتاً بجودة مثالية.",
      },
    ],
  },
  {
    id: "black-edition",
    slug: "/black-edition",
    number: "04",
    title: "رش بلاك اديشن (Black Edition)",
    shortTitle: "بلاك اديشن",
    englishSubtitle: "FULL BLACKOUT PACKAGE",
    badge: "تحويل فئة رياضية",
    heroImage: "/images/services/black-edition.jpg",
    heroAlt:
      "رش بلاك اديشن (Black Edition) وإلغاء النيكل والكروم للشبك والمرايا والإطارات — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    shortDescription:
      "تحويل كامل لملحقات سيارتك الخارجية إلى فئة Black Edition عبر رش الشبك الأمامي، النيكل، أطر النوافذ، المرايا، والشعارات بالأسود الفاخر المتناسق.",
    longDescription:
      "امنح سيارتك هيبة الفئة الرياضية العليا مع بكج رش بلاك اديشن (Black Edition / Chrome Delete) في مركز كارستايل بالرياض. نقوم بإلغاء جميع أجزاء الكروم والنيكل اللامع وتحويل الشبك الأمامي، أطر النوافذ، أغطية المرايا، مقابض الأبواب، الدفيوزر الخلفي، سكة السقف، والشعارات والعلامات إلى اللون الأسود اللامع (Piano Black) أو الأسود المطفي الفاخر بتناسق احترافي تام وضمان سنتين على عدم التقشير وثبات اللون.",
    finishType: "بكج أسود فاخر (لامع أو مطفي حسب اختيارك)",
    idealFor: "تحويل مظهر السيارة بالكامل إلى فئة Black Edition الرياضية الفاخرة",
    executionTime: "خلال نفس اليوم (من 4 إلى 8 ساعات عمل)",
    warrantyText: "ضمان سنتين على ثبات اللون الأسود وعدم التقشير على النيكل والكروم",
    features: [
      "إلغاء النيكل والكروم (Chrome Delete) باحترافية عالية",
      "تناسق تام بين الشبك، المرايا، الإطارات، والزوائد",
      "ضمان سنتين على عدم التقشير وثبات اللون الأسود",
    ],
    detailedBenefits: [
      {
        title: "إلغاء النيكل والكروم (Chrome Delete)",
        desc: "تحويل جميع زوائد وأطر الكروم إلى أسود فاخر باستخدام مواد تأسيس مخصصة للنيكل تمنع التقشير نهائياً.",
      },
      {
        title: "رش الشبك الأمامي والشعارات بدقة",
        desc: "تغطية متجانسة للشبك الأمامي والخلفي وعلامات السيارة دون التأثير على الرادارات أو الحساسات الأمامية.",
      },
      {
        title: "توحيد لون المرايا والمقابض والسقف",
        desc: "خيار رش السقف والمرايا ومقابض الأبواب والجناح والدفيوزر لإطلالة بلاك إديشن متكاملة من كل زاوية.",
      },
      {
        title: "اختيار الأسود اللامع أو المطفي",
        desc: "نفّذ البكج بالأسود البيانو اللامع الفاخر أو الأسود الساتان المطفي حسب ذوقك ولون سيارتك الأساسي.",
      },
      {
        title: "يناسب جميع السيارات الفاخرة والعائلية",
        desc: "خبرة واسعة في تنفيذ بلاك إديشن لسيارات رنج روفر، مرسيدس، أودي، لكزس، جيتور، تويوتا، فورد، ونيسان.",
      },
      {
        title: "ضمان سنتين شامل على البكج الكامل",
        desc: "ثبات مضمون ضد الغسيل والشمس والرمال لمدة سنتين كاملتين بإشراف محمد الرباحي في مركز كارستايل.",
      },
    ],
    popularOptions: [
      "بكج بلاك إديشن كامل (شبك + نيكل + مرايا + شعارات)",
      "إلغاء نيكل النوافذ (Window Chrome Delete)",
      "رش السقف والأعمدة أسود بانوراما لامع",
      "رش الدفيوزر الخلفي والجناح والمقابض",
      "بكج بلاك إديشن + رش الجنوط أسود لامع",
      "بلاك إديشن مطفي متناسق مع الرش المطاطي",
    ],
    processSteps: [
      {
        step: "01",
        title: "تحديد أجزاء البكج ونوع الأسود",
        desc: "مراجعة جميع قطع الكروم والنيكل مع العميل واختيار التشطيب (أسود لامع بيانو أو أسود مطفي).",
      },
      {
        step: "02",
        title: "التجهيز الخاص لأسطح الكروم والعزل",
        desc: "تهيئة أجزاء النيكل وعزل جسم السيارة والزجاج والرادارات بدقة عالية لضمان أعلى التصاق.",
      },
      {
        step: "03",
        title: "رش البرايمر والأسود الفاخر وطبقة الحماية",
        desc: "تطبيق طبقات متناسقة تمنح عمقاً لونياً فاخراً ولمعة زجاجية أو مطفية متوازنة.",
      },
      {
        step: "04",
        title: "المراجعة النهائية وضمان السنتين",
        desc: "فحص الحواف والشعارات والحساسات وتسليم سيارتك بإطلالة Black Edition أصلية بضمان سنتين.",
      },
    ],
    metrics: { durability: 96, precision: 97, uniqueness: 99 },
    accentBorder: "hover:border-slate-300/50",
    hoverTitleColor: "group-hover:text-amber-200",
    accentBg: "bg-white/10 text-slate-100 border-white/25",
    ctaStyle: "border-white/30 hover:bg-white hover:text-slate-950",
    captionColor: "text-slate-100/90",
    captionCode: "BLACK EDITION PACKAGE",
    seoIntro:
      "أقوى بكج رش بلاك اديشن (Black Edition) وإلغاء النيكل والكروم بالرياض في مركز كارستايل لخدمة عملاء شمال الرياض، شرق الرياض، غرب الرياض، جنوب الرياض، ووسط الرياض (الياسمين، النرجس، الملقا، العقيق، الصحافة، حطين، الروضة، الرمال، قرطبة، اليرموك، ظهرة لبن، السويدي، الشفا، العليا، الغرابي، الصناعية القديمة) بضمان سنتين.",
    faqs: [
      {
        question: "هل رش بلاك إديشن على النيكل والكروم يتقشر مع الغسيل؟",
        answer:
          "في كارستايل نستخدم تجهيزاً خاصاً وبرايمر مخصصاً للكروم والنيكل مما يمنع التقشير نهائياً، وندعم ذلك بضمان حقيقي لمدة سنتين.",
      },
      {
        question: "هل يؤثر رش الشبك أو العلامة الأمامية على الرادار والحساسات؟",
        answer:
          "لا أبداً، نتعامل مع مناطق الرادار والحساسات بحرص وعزل احترافي يضمن عمل جميع أنظمة الأمان في سيارتك بكفاءة 100%.",
      },
      {
        question: "ما هي القطع المشمولة في بكج بلاك إديشن الكامل؟",
        answer:
          "يشمل الشبك الأمامي، أطر النوافذ النيكل، أغطية المرايا، مقابض الأبواب، الزوائد والزيج الجانبي، الدفيوزر الخلفي، والشعارات، ويمكن إضافة الجنوط والسقف حسب رغبتك.",
      },
      {
        question: "أيهما أفضل: بلاك إديشن أسود لامع أم مطفي؟",
        answer:
          "الأسود اللامع (Piano Black) يعطي فخامة الوكالة الفئة العليا ويناسب أغلب ألوان السيارات، بينما الأسود المطفي يعطي طابعاً رياضياً شرساً خاصة مع الرش المطفي المطاطي.",
      },
    ],
  },
];

export function getServiceById(id: ServiceId): ServiceDefinition {
  const found = SERVICES_DATA.find((s) => s.id === id);
  if (!found) {
    return SERVICES_DATA[0];
  }
  return found;
}

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-matte-studio",
    src: "/images/services/matte-rubber.jpg",
    title: "رش مطفي مطاطي أسود فاحم فاخر",
    caption: "طلاء مطفي مطاطي قابل للإزالة بضمان سنتين",
    alt: "رش مطفي مطاطي أسود فاحم قابل للإزالة لسيارة رياضية — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rubber-matte-spray",
    services: ["rubber-matte-spray", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش مطفي مطاطي",
  },
  {
    id: "g-rims-studio",
    src: "/images/services/rims.jpg",
    title: "رش جنوط رياضي حراري احترافي",
    caption: "دهان حراري للجنوط مقاوم للحرارة والخدوش",
    alt: "رش جنوط رياضي حراري مقاوم للحرارة والخدوش — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rims-painting",
    services: ["rims-painting", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش جنوط",
  },
  {
    id: "g-interior-studio",
    src: "/images/services/interior.jpg",
    title: "رش وتجديد الديكورات الداخلية للمقصورة",
    caption: "تشطيب داخلي بيانو بلاك وساتان مقاوم للخدش",
    alt: "رش الديكورات الداخلية للسيارات وتجديد الكونسول والطبلون بيانو بلاك — محل كارستايل حي الغرابي الرياض",
    primaryService: "interior-trim-painting",
    services: ["interior-trim-painting"],
    location: EXECUTION_LOCATION,
    tag: "ديكورات داخلية",
  },
  {
    id: "g-black-studio",
    src: "/images/services/black-edition.jpg",
    title: "تحويل كامل لبكج بلاك إديشن",
    caption: "إلغاء النيكل والكروم ورش الشبك بالأسود الفاخر",
    alt: "رش بلاك اديشن Black Edition إلغاء نيكل وكروم ورش شبك — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "black-edition",
    services: ["black-edition", "rims-painting"],
    location: EXECUTION_LOCATION,
    tag: "بلاك إديشن",
  },
  {
    id: "g-04-jetour",
    src: "/images/4.webp",
    title: "جيتور T2 — رش مطفي مطاطي أسود كامل",
    caption: "تغطية مطفية مخملية كاملة مع تنسيق الشبك والجنوط",
    alt: "رش مطفي مطاطي أسود كامل لسيارة جيتور T2 — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rubber-matte-spray",
    services: ["rubber-matte-spray", "black-edition", "rims-painting"],
    location: EXECUTION_LOCATION,
    tag: "رش مطفي مطاطي",
  },
  {
    id: "g-07-rangerover-front",
    src: "/images/7.webp",
    title: "رنج روفر — أسود مطفي مطاطي + بلاك إديشن",
    caption: "تحويل رنج روفر بالكامل إلى أسود مطفي مع شبك وجنوط بلاك إديشن",
    alt: "رش مطفي مطاطي ورش بلاك اديشن لسيارة رنج روفر — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "black-edition",
    services: ["black-edition", "rubber-matte-spray", "rims-painting"],
    location: EXECUTION_LOCATION,
    tag: "بلاك إديشن",
  },
  {
    id: "g-14-rangerover-side",
    src: "/images/14.webp",
    title: "رنج روفر — جنوط أسود لامع وبكج بلاك إديشن",
    caption: "رش جنوط أسود بيانو حراري مع مطفي مطاطي فخم",
    alt: "رش جنوط أسود لامع حراري ورش بلاك اديشن لسيارة رنج روفر — محل كارستايل حي الغرابي الرياض",
    primaryService: "rims-painting",
    services: ["rims-painting", "black-edition", "rubber-matte-spray"],
    location: EXECUTION_LOCATION,
    tag: "رش جنوط",
  },
  {
    id: "g-17-audi-a7",
    src: "/images/17.webp",
    title: "أودي A7 — رش جنوط ذهبي مطفي مع بدي أسود مطفي",
    caption: "تناسق رياضي فريد بين الجنوط الذهبية والرش المطاطي الأسود",
    alt: "رش جنوط ذهبي مطفي ورش مطفي مطاطي لسيارة أودي A7 — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rims-painting",
    services: ["rims-painting", "rubber-matte-spray", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش جنوط",
  },
  {
    id: "g-09-audi-q8-rear",
    src: "/images/9.webp",
    title: "أودي Q8 — رش مطفي مطاطي شامبين ذهبي",
    caption: "درجة شامبين مطفي مميزة مع جنوط ودفيوزر أسود",
    alt: "رش مطفي مطاطي شامبين ذهبي قابل للإزالة لسيارة أودي Q8 — محل كارستايل حي الغرابي الرياض",
    primaryService: "rubber-matte-spray",
    services: ["rubber-matte-spray", "rims-painting", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش مطفي مطاطي",
  },
  {
    id: "g-11-audi-q8-front",
    src: "/images/11.webp",
    title: "أودي Q8 — واجهة بلاك إديشن مع جنوط سوداء",
    caption: "رش الشبك الأمامي والجنوط بالأسود المطفي الفاخر",
    alt: "رش بلاك اديشن شبك أمامي وجنوط سوداء لسيارة أودي Q8 — محل كارستايل حي الغرابي الرياض",
    primaryService: "black-edition",
    services: ["black-edition", "rubber-matte-spray", "rims-painting"],
    location: EXECUTION_LOCATION,
    tag: "بلاك إديشن",
  },
  {
    id: "g-13-cls-front",
    src: "/images/13.webp",
    title: "مرسيدس CLS AMG — أبيض مطفي لؤلؤي وبلاك إديشن",
    caption: "رش أبيض لؤلؤي مطفي مع شبك ومرايا وجنوط رياضية سوداء",
    alt: "رش مطفي مطاطي أبيض لؤلؤي ورش بلاك اديشن لسيارة مرسيدس CLS AMG — محل كارستايل حي الغرابي الرياض",
    primaryService: "rubber-matte-spray",
    services: ["rubber-matte-spray", "black-edition", "rims-painting"],
    location: EXECUTION_LOCATION,
    tag: "رش مطفي مطاطي",
  },
  {
    id: "g-08-cls-rear",
    src: "/images/8.webp",
    title: "مرسيدس CLS AMG — دفيوزر وتفاصيل بلاك إديشن",
    caption: "رش دفيوزر خلفي أسود مع حماية الطلاء المطفي اللؤلؤي",
    alt: "رش بلاك اديشن خلفي ومطفي مطاطي لسيارة مرسيدس CLS AMG — محل كارستايل حي الغرابي الرياض",
    primaryService: "black-edition",
    services: ["black-edition", "rubber-matte-spray"],
    location: EXECUTION_LOCATION,
    tag: "بلاك إديشن",
  },
  {
    id: "g-03-lexus-front",
    src: "/images/3.webp",
    title: "لكزس ES — رش جنوط أسود لامع ولمسات مطفي",
    caption: "رش جنوط لكزس بالأسود اللامع الحراري مع عزل احترافي",
    alt: "رش جنوط أسود لامع حراري لسيارة لكزس ES — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rims-painting",
    services: ["rims-painting", "rubber-matte-spray", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش جنوط",
  },
  {
    id: "g-18-lexus-rear",
    src: "/images/18.webp",
    title: "لكزس ES300h — تشطيب مطفي أبيض وجنوط سوداء",
    caption: "تناسق أنيق بين الجنوط السوداء والهيكل الأبيض المطفي",
    alt: "رش جنوط سوداء ورش مطفي مطاطي لسيارة لكزس ES300h — محل كارستايل حي الغرابي الرياض",
    primaryService: "rims-painting",
    services: ["rims-painting", "rubber-matte-spray"],
    location: EXECUTION_LOCATION,
    tag: "رش جنوط",
  },
  {
    id: "g-05-camry-grey",
    src: "/images/5.webp",
    title: "تويوتا كامري — رش مطفي مطاطي رمادي تيتانيوم",
    caption: "لون رمادي تيتانيوم مطفي ناعم ومقاوم لحرارة الرياض",
    alt: "رش مطفي مطاطي رمادي تيتانيوم لسيارة تويوتا كامري — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rubber-matte-spray",
    services: ["rubber-matte-spray", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش مطفي مطاطي",
  },
  {
    id: "g-19-camry-angle",
    src: "/images/19.webp",
    title: "تويوتا كامري — تفاصيل الرش التيتانيوم المطفي",
    caption: "عزل نظيف للشبك والأنوار مع ضمان سنتين على الثبات",
    alt: "رش مطفي مطاطي رمادي تيتانيوم لسيارة تويوتا كامري — محل كارستايل حي الغرابي الرياض",
    primaryService: "rubber-matte-spray",
    services: ["rubber-matte-spray", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش مطفي مطاطي",
  },
  {
    id: "g-12-camry-blacked",
    src: "/images/12.webp",
    title: "تويوتا كامري — بكج سقف ومقابض وجناح بلاك إديشن",
    caption: "تحويل السقف والمقابض والنيكل والجنوط لهوية بلاك إديشن",
    alt: "رش بلاك اديشن سقف ومقابض وجناح وإلغاء نيكل لسيارة تويوتا كامري — محل كارستايل حي الغرابي الرياض",
    primaryService: "black-edition",
    services: ["black-edition", "rims-painting"],
    location: EXECUTION_LOCATION,
    tag: "بلاك إديشن",
  },
  {
    id: "g-10-mustang-side",
    src: "/images/10.webp",
    title: "فورد موستنج — رش جنوط سوداء وأبيض مطفي مطاطي",
    caption: "جنوط رياضية أسود لامع مع بدي أبيض مطفي وجناح بلاك إديشن",
    alt: "رش جنوط سوداء ورش مطفي مطاطي لسيارة فورد موستنج — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rims-painting",
    services: ["rims-painting", "rubber-matte-spray", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش جنوط",
  },
  {
    id: "g-02-mustang-rear",
    src: "/images/2.webp",
    title: "فورد موستنج — خلفية وجناح ودفيوزر بلاك إديشن",
    caption: "تشطيب أسود لامع بيانو للشنطة والجناح والدفيوزر",
    alt: "رش بلاك اديشن خلفي وجناح ودفيوزر لسيارة فورد موستنج — محل كارستايل حي الغرابي الرياض",
    primaryService: "black-edition",
    services: ["black-edition", "rubber-matte-spray"],
    location: EXECUTION_LOCATION,
    tag: "بلاك إديشن",
  },
  {
    id: "g-15-patrol",
    src: "/images/15.webp",
    title: "نيسان باترول — رش مطفي مطاطي فضي ساتان",
    caption: "رش كامل للهيكل بالفضي المطفي مع حماية طلاء الوكالة",
    alt: "رش مطفي مطاطي فضي ساتان لسيارة نيسان باترول — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rubber-matte-spray",
    services: ["rubber-matte-spray", "rims-painting"],
    location: EXECUTION_LOCATION,
    tag: "رش مطفي مطاطي",
  },
  {
    id: "g-16-mini",
    src: "/images/16.webp",
    title: "ميني كوبر — أسود مطفي مطاطي مع جنوط برونزية",
    caption: "رش جنوط برونزي رياضي مع بدي أسود مطفي ودفيوزر بيانو",
    alt: "رش جنوط برونزي رياضي ورش مطفي مطاطي لسيارة ميني كوبر — محل كارستايل حي الغرابي الرياض",
    primaryService: "rims-painting",
    services: ["rims-painting", "rubber-matte-spray", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش جنوط",
  },
  {
    id: "g-20-cla",
    src: "/images/20.webp",
    title: "مرسيدس CLA — رمادي فحمي مطفي + بلاك إديشن",
    caption: "رش رمادي فحمي مطفي مطاطي مع جنوط سوداء وإلغاء كروم كامل",
    alt: "رش بلاك اديشن ومطفي مطاطي رمادي فحمي ورش جنوط لسيارة مرسيدس CLA — محل كارستايل حي الغرابي الرياض",
    primaryService: "black-edition",
    services: ["black-edition", "rubber-matte-spray", "rims-painting"],
    location: EXECUTION_LOCATION,
    tag: "بلاك إديشن",
  },
  {
    id: "g-06-suv",
    src: "/images/6.webp",
    title: "سيارة SUV رياضية — أسود مطفي كامل وجنوط سوداء",
    caption: "تناسق رياضي فخم بين الرش المطاطي الأسود ورش الجنوط",
    alt: "رش مطفي مطاطي أسود ورش جنوط لسيارة SUV رياضية — محل كارستايل حي الغرابي الرياض بضمان سنتين",
    primaryService: "rubber-matte-spray",
    services: ["rubber-matte-spray", "rims-painting", "black-edition"],
    location: EXECUTION_LOCATION,
    tag: "رش مطفي مطاطي",
  },
  {
    id: "g-01-center",
    src: "/images/1.webp",
    title: "محل كارستايل بالرياض — لرش الديكورات الداخلية والجنوط",
    caption: "مقر محل كارستايل في حي الغرابي بالرياض بإشراف محمد الرباحي",
    alt: "رش الديكورات الداخلية ورش الجنوط والمطفي المطاطي — محل كارستايل حي الغرابي الرياض",
    primaryService: "interior-trim-painting",
    services: [
      "interior-trim-painting",
      "rims-painting",
      "rubber-matte-spray",
      "black-edition",
    ],
    location: EXECUTION_LOCATION,
    tag: "محل كارستايل",
  },
];

/**
 * Generates an intensive, service-specific gallery array (12–18 images)
 * using real photos from public/images and public/images/services,
 * with execution location unified to Al-Gharabi, Riyadh and rich service-specific Alt texts.
 */
export function getServiceGallery(serviceId: ServiceId): GalleryItem[] {
  const service = getServiceById(serviceId);

  if (serviceId === "interior-trim-painting") {
    const interiorShowcaseSpecs: Array<{
      src: string;
      title: string;
      caption: string;
      model: string;
    }> = [
      {
        src: "/images/services/interior.jpg",
        title: "رش ديكورات المقصورة والكونسول — بيانو بلاك وساتان",
        caption: "تجديد وتغيير لون ديكور الكونسول الوسطي والطبلون بدقة الوكالة",
        model: "مقصورة فاخرة",
      },
      {
        src: "/images/1.webp",
        title: "محل كارستايل المتخصص في رش الديكورات الداخلية بالرياض",
        caption: "قسم متخصص لفك وعزل ورش الديكورات الداخلية في حي الغرابي",
        model: "قسم رش الديكورات الداخلية",
      },
      {
        src: "/images/13.webp",
        title: "مرسيدس CLS AMG — عناية متكاملة ورش ديكورات داخلية",
        caption: "تجديد وتنسيق تطعيمات المقصورة لسيارات مرسيدس بضمان سنتين",
        model: "مرسيدس CLS AMG",
      },
      {
        src: "/images/7.webp",
        title: "رنج روفر — تشطيب ديكورات داخلية فاخرة بضمان سنتين",
        caption: "رش تطعيمات الأبواب والكونسول لسيارات رنج روفر بالأسود البيانو",
        model: "رنج روفر",
      },
      {
        src: "/images/11.webp",
        title: "أودي Q8 — رش وتجديد الديكورات الداخلية والمقصورة",
        caption: "إزالة خدوش الكونسول وتوحيد ديكور الطبلون والدركسون",
        model: "أودي Q8",
      },
      {
        src: "/images/3.webp",
        title: "لكزس ES — تحويل تخشيب المقصورة إلى بيانو بلاك فاخر",
        caption: "تغيير لون التخشيب الداخلي وإطارات المكيف بضمان سنتين",
        model: "لكزس ES",
      },
      {
        src: "/images/20.webp",
        title: "مرسيدس CLA — رش ديكورات داخلية مقاومة للخدش",
        caption: "طلاء داخلي ناعم يتحمل حرارة الرياض ولمس اليد اليومي",
        model: "مرسيدس CLA",
      },
      {
        src: "/images/5.webp",
        title: "تويوتا كامري — تجديد ديكور الطبلون والكونسول الوسطي",
        caption: "إعادة رونق الديكور الداخلي بلمسة ساتان أو بيانو بلاك",
        model: "تويوتا كامري",
      },
      {
        src: "/images/17.webp",
        title: "أودي A7 — تخصيص ألوان الديكورات الداخلية الرياضية",
        caption: "تشطيب داخلي متقن مع فك وتركيب احترافي يحفظ الكلبسات",
        model: "أودي A7",
      },
      {
        src: "/images/15.webp",
        title: "نيسان باترول — تجديد ديكورات الأبواب والطبلون",
        caption: "معالجة البهتان والخدوش وإعادة الرش بلون الوكالة أو مخصص",
        model: "نيسان باترول",
      },
      {
        src: "/images/4.webp",
        title: "جيتور T2 — تخصيص ديكورات داخلية بلون مطفي متناسق",
        caption: "رش إطارات الشاشة وفتحات التكييف بدقة فائقة بضمان سنتين",
        model: "جيتور T2",
      },
      {
        src: "/images/10.webp",
        title: "فورد موستنج — رش ديكور الكونسول والدركسون الرياضي",
        caption: "تشطيب رياضي فاخر لداخلية السيارات الكوبيه والرياضية",
        model: "فورد موستنج",
      },
      {
        src: "/images/18.webp",
        title: "لكزس ES300h — تجديد ديكورات المقصورة والأبواب",
        caption: "ثبات لوني مضمون لمدة سنتين ضد حرارة صيف الرياض",
        model: "لكزس ES300h",
      },
      {
        src: "/images/12.webp",
        title: "تويوتا كامري — ترقية الديكور الداخلي إلى أسود لامع",
        caption: "تنفيذ نظيف ودقيق في محل كارستايل بحي الغرابي بضمان سنتين",
        model: "تويوتا كامري",
      },
    ];

    return interiorShowcaseSpecs.map((item, idx) => ({
      id: `interior-gallery-${idx + 1}`,
      src: item.src,
      title: item.title,
      caption: item.caption,
      alt: `${service.title} بيانو بلاك وساتان لسيارة ${item.model} — محل كارستايل حي الغرابي الرياض بضمان سنتين`,
      primaryService: "interior-trim-painting",
      services: ["interior-trim-painting"],
      location: EXECUTION_LOCATION,
      tag: service.shortTitle,
    }));
  }

  const primary = ALL_GALLERY_ITEMS.filter(
    (item) => item.primaryService === serviceId
  );
  const secondary = ALL_GALLERY_ITEMS.filter(
    (item) =>
      item.primaryService !== serviceId && item.services.includes(serviceId)
  );
  const combined = [...primary, ...secondary];

  return combined.map((item, idx) => ({
    ...item,
    id: `${serviceId}-gallery-${idx + 1}`,
    alt: `${service.title} — ${item.title} | محل كارستايل حي الغرابي الرياض بضمان سنتين`,
    location: EXECUTION_LOCATION,
    tag: service.shortTitle,
  }));
}

export const HOME_FAQS: ServiceFAQ[] = [
  {
    question: "ما هي مدة الضمان المقدمة من مركز كارستايل بالرياض؟",
    answer:
      "نقدم ضماناً حقيقياً لمدة سنتين كاملتين على جميع خدماتنا الأربع (رش مطفي مطاطي، رش جنوط، رش الديكورات الداخلية، ورش بلاك اديشن) يشمل ثبات اللون وعدم التقشير ومقاومة حرارة شمس الرياض.",
  },
  {
    question: "أين يقع مركز كارستايل وهل تخدمون جميع أحياء الرياض؟",
    answer:
      "يقع مركزنا في الرياض — حي الغرابي بإشراف محمد الرباحي، ونستقبل يومياً عملاء من كافة مناطق وأحياء الرياض: شمال الرياض (الياسمين، النرجس، الملقا، العقيق، الصحافة، حطين)، شرق الرياض (الروضة، الرمال، قرطبة، اليرموك)، غرب وجنوب الرياض (ظهرة لبن، السويدي، الشفا)، ووسط الرياض (العليا والصناعية القديمة).",
  },
  {
    question: "هل الرش المطفي المطاطي قابل للإزالة دون التأثير على بوية الوكالة؟",
    answer:
      "نعم تماماً، يتم رش الطلاء المطاطي بدون صنفرة لبوية الوكالة، مما يجعله طبقة حماية مرنة يمكن إزالتها بالكامل في أي وقت دون ترك أي أثر على الطلاء الأصلي.",
  },
  {
    question: "هل تتوفر خدمة إلغاء النيكل (بلاك إديشن) مع رش الجنوط في نفس اليوم؟",
    answer:
      "نعم، يمكن تنفيذ بكج بلاك إديشن الكامل مع رش الجنوط الأربعة في نفس اليوم غالباً بعد حجز موعد مسبق عبر الواتساب أو الاتصال المباشر لضمان جاهزية الفريق لسيارتك.",
  },
  {
    question: "هل دهان الجنوط والديكورات الداخلية يتحمل الحرارة والاستخدام اليومي؟",
    answer:
      "بالتأكيد، نستخدم للجنوط دهانات حرارية تتحمل حرارة الفرامل والغسيل، وللديكورات الداخلية مواد تأسيس وطلاء مخصصة للبلاستيك مقاومة للخدش وحرارة المقصورة ولمس اليد اليومي بضمان سنتين.",
  },
  {
    question: "كيف يمكنني معرفة السعر وحجز موعد لسيارتي؟",
    answer:
      "بكل سهولة تواصل معنا مباشرة عبر زر الواتساب أو الاتصال على الرقم 0553368215 مع ذكر نوع السيارة والخدمة المطلوبة وسنرد عليك فوراً بالتفاصيل والموعد المناسب.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "المعاينة واختيار الخدمة واللون",
    desc: "فحص السيارة وتحديد التفاصيل الدقيقة سواء لرش مطفي مطاطي، رش الجنوط، الديكورات الداخلية، أو تحويل بلاك اديشن.",
  },
  {
    step: "02",
    title: "التجهيز والعزل الاحترافي",
    desc: "فك وتغليف الأجزاء المحيطة وتنظيف وصنفرة السطح بدقة لضمان ثبات الطلاء وسلامة تفاصيل السيارة.",
  },
  {
    step: "03",
    title: "التطبيق بطبقات متوازنة",
    desc: "رش احترافي بمواد عالية الجودة مقاومة للشمس والحرارة للحصول على تغطية متجانسة وملمس فاخر.",
  },
  {
    step: "04",
    title: "الفحص النهائي وضمان السنتين",
    desc: "مراجعة شاملة تحت إضاءة الفحص وتسليم سيارتك مع ضمان حقيقي لمدة سنتين على جميع الأعمال.",
  },
];

export const REVIEWS = [
  {
    name: "دهانات ديكورات ترميم",
    text: "شغل ممتاز ودقة عالية في الرش والالتزام بالوقت، أنصح بالتعامل معهم.",
    tag: "تقييم موثق من خرائط قوقل",
  },
  {
    name: "علي أبو ماجد",
    text: "ماشاءالله تبارك الله، تعامل راقٍ وجودة رش نظيفة ومرتبة جداً.",
    tag: "تقييم موثق من خرائط قوقل",
  },
];
