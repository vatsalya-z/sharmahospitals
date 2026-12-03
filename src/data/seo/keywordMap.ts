/**
 * Page-wise Keyword Mapping & Semantic Entity Strategy
 * Note: Live search volume/difficulty data is not connected; all targets below
 * are proposed SEO/AEO/GEO targets based on verified hospital services and Amravati local intent.
 * Each primary page owns a distinct search topic to prevent keyword cannibalization.
 */

export type SearchIntent =
  | "Local / Navigational"
  | "Commercial Investigation"
  | "Informational"
  | "Transactional / Local";

export interface PageKeywordConfig {
  path: string;
  pageName: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  questionKeywords: string[];
  searchIntent: SearchIntent;
  semanticEntities: string[];
  internalLinkTargets: string[];
}

export const keywordMap: PageKeywordConfig[] = [
  {
    path: "/",
    pageName: "Home",
    primaryKeyword: "Maternity Hospital in Amravati",
    secondaryKeywords: [
      "Sharma Children And Maternity Hospital",
      "Children's Hospital in Amravati",
      "Gynecologist in Amravati",
      "Pediatric Care in Amravati",
    ],
    longTailKeywords: [
      "maternity and children hospital in Rajapeth Amravati",
      "obstetrics and gynecology hospital Badnera Road Amravati",
    ],
    questionKeywords: [
      "Where is Sharma Children And Maternity Hospital located?",
      "What healthcare specialties are associated with the hospital?",
    ],
    searchIntent: "Local / Navigational",
    semanticEntities: [
      "Sharma Children And Maternity Hospital",
      "Amravati",
      "Maharashtra",
      "Maternity Care",
      "Obstetrics",
      "Gynecology",
      "Pediatrics",
    ],
    internalLinkTargets: ["/about", "/#services", "/blog", "/gallery", "/contact"],
  },
  {
    path: "/about",
    pageName: "About Us",
    primaryKeyword: "Dr. Pranjal Rajesh Sharma Obstetrician Amravati",
    secondaryKeywords: [
      "Gynecologist in Rajapeth Amravati",
      "Maternal Healthcare Philosophy Amravati",
      "Child Healthcare Specialists Amravati",
    ],
    longTailKeywords: [
      "MBBS DGO gynecologist Sharma Hospital Amravati",
      "patient-centered maternity care hospital in Amravati",
    ],
    questionKeywords: [
      "Who is the associated Obstetrician and Gynecologist at the hospital?",
      "Does the hospital provide healthcare consultations for children and newborns?",
    ],
    searchIntent: "Commercial Investigation",
    semanticEntities: [
      "Dr. Pranjal Rajesh Sharma",
      "MBBS, DGO",
      "Obstetrician",
      "Gynecologist",
      "Women's Healthcare",
      "Child Healthcare",
    ],
    internalLinkTargets: ["/", "/doctors", "/gallery", "/contact"],
  },
  {
    path: "/doctors",
    pageName: "Doctors",
    primaryKeyword: "Doctors in Amravati Maternity and Children Hospital",
    secondaryKeywords: [
      "Gynecologist in Amravati",
      "Obstetrician in Amravati",
      "Dr. Pranjal Rajesh Sharma",
      "Dr. Atharvashree Sharma",
    ],
    longTailKeywords: [
      "doctors in Sharma Maternity and Children Hospital Rajapeth Amravati",
      "MBBS DGO obstetrician gynecologist in Amravati",
    ],
    questionKeywords: [
      "How can I book an appointment with a doctor?",
      "Which medical specialties are associated with the hospital?",
      "How can I confirm doctor consultation timings?",
    ],
    searchIntent: "Commercial Investigation",
    semanticEntities: [
      "Dr. Pranjal Rajesh Sharma",
      "Dr. Atharvashree Sharma",
      "Obstetrics",
      "Gynecology",
      "Pediatrics",
    ],
    internalLinkTargets: ["/", "/about", "/services", "/contact"],
  },
  {
    path: "/services",
    pageName: "Services",
    primaryKeyword: "Maternity, Gynecology & Pediatric Services in Amravati",
    secondaryKeywords: [
      "Maternity Care in Amravati",
      "Obstetrics Consultation Amravati",
      "Gynecology Consultation Amravati",
      "Pediatric Care in Amravati",
    ],
    longTailKeywords: [
      "pregnancy consultation and newborn care in Rajapeth Amravati",
      "women's healthcare hospital Badnera Road Amravati",
    ],
    questionKeywords: [
      "What does maternity care include?",
      "When should someone consult a gynecologist?",
      "When should parents consult a pediatrician?",
    ],
    searchIntent: "Commercial Investigation",
    semanticEntities: [
      "Maternity Care",
      "Obstetrics",
      "Gynecology",
      "Pregnancy Consultation",
      "Women's Healthcare",
      "Pediatric Care",
      "Child Health Consultation",
      "Newborn Care",
    ],
    internalLinkTargets: [
      "/services/maternity-care",
      "/services/obstetrics",
      "/services/gynecology",
      "/services/pediatric-care",
      "/doctors",
      "/contact",
    ],
  },
  {
    path: "/blog",
    pageName: "Health Blog",
    primaryKeyword: "Maternity and Child Health Blog Amravati",
    secondaryKeywords: [
      "Pregnancy Care Tips India",
      "Newborn Baby Care Guide",
      "Women's Health Awareness Articles",
      "Child Vaccination Guide",
    ],
    longTailKeywords: [
      "antenatal checkup importance for expecting mothers",
      "healthy Indian pregnancy nutrition tips",
    ],
    questionKeywords: [
      "Are the health articles on this blog a substitute for medical consultation?",
      "What topics are covered in the Sharma Hospital health blog?",
    ],
    searchIntent: "Informational",
    semanticEntities: [
      "Pregnancy Care",
      "Antenatal Care",
      "Newborn Care",
      "Child Vaccination",
      "Postpartum Recovery",
    ],
    internalLinkTargets: ["/", "/about", "/contact"],
  },
  {
    path: "/gallery",
    pageName: "Hospital Gallery",
    primaryKeyword: "Sharma Children And Maternity Hospital Photos Amravati",
    secondaryKeywords: [
      "Rajapeth Maternity Hospital Facilities",
      "Amravati Children Hospital Environment",
    ],
    longTailKeywords: [
      "hospital exterior opposite Dussehra Maidan Rajapeth Amravati",
    ],
    questionKeywords: [
      "What types of photographs are featured in the hospital gallery?",
      "Can families visit the hospital in person to enquire about facilities?",
    ],
    searchIntent: "Commercial Investigation",
    semanticEntities: [
      "Hospital Exterior",
      "Reception Area",
      "Maternity Environment",
      "Pediatric Care Space",
    ],
    internalLinkTargets: ["/", "/about", "/contact"],
  },
  {
    path: "/contact",
    pageName: "Contact Us",
    primaryKeyword: "Sharma Children And Maternity Hospital Contact Number Amravati",
    secondaryKeywords: [
      "Maternity Consultation Appointment Amravati",
      "Sharma Hospital Rajapeth OPD Timings",
      "Pediatric Appointment Amravati",
    ],
    longTailKeywords: [
      "Sharma Hospital Badnera Road Opposite Dussehra Maidan directions",
      "book maternity appointment Rajapeth Amravati",
    ],
    questionKeywords: [
      "What is the hospital's contact number?",
      "Where is the hospital situated?",
      "How can I confirm OPD timings?",
    ],
    searchIntent: "Transactional / Local",
    semanticEntities: [
      "+91 72125 65747",
      "Badnera Road",
      "Opposite Dussehra Maidan",
      "Nawathe Plot",
      "Rajapeth",
      "444605",
    ],
    internalLinkTargets: ["/", "/about", "/#services"],
  },
];
