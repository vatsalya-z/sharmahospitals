import type { BlogPost, BlogCategory } from "@/types";

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Pregnancy Care",
  "Women's Health",
  "Gynecology",
  "Newborn Care",
  "Child Health",
  "Parenting Tips",
  "General Health Awareness",
];

const MEDICAL_DISCLAIMER =
  "Medical Disclaimer: This article is intended for general health education and awareness only. It does not constitute personalized medical advice, diagnosis, or treatment. Please consult a qualified obstetrician, gynecologist, or pediatrician for guidance specific to your health.";

export const blogPosts: BlogPost[] = [
  {
    slug: "essential-pregnancy-care-tips-for-expecting-mothers",
    title: "Essential Pregnancy Care Tips for Expecting Mothers",
    excerpt:
      "Practical daily habits, hydration, rest, and prenatal follow-up tips to help expecting mothers stay comfortable and supported through each trimester.",
    category: "Pregnancy Care",
    publishedAt: "2026-10-15",
    readingTime: "5 min read",
    image: "/images/blogs/pregnancy-care-tips.jpg",
    imageAlt:
      "Indian expecting mother resting comfortably in a sunlit room during pregnancy",
    author: "Sharma Hospital Editorial Team",
    authorRole: "Patient Education & Maternal Health Desk",
    featured: true,
    disclaimer: MEDICAL_DISCLAIMER,
    sections: [
      {
        id: "prioritize-regular-prenatal-visits",
        heading: "Prioritize Regular Prenatal Visits",
        paragraphs: [
          "Consistent antenatal checkups allow your obstetrician to monitor maternal blood pressure, weight gain, hemoglobin levels, and your baby's growth across every trimester. Early and regular visits also give you an opportunity to ask questions about symptoms, supplements, and birth preparation.",
        ],
      },
      {
        id: "hydration-and-balanced-meals",
        heading: "Stay Hydrated and Eat Small, Balanced Meals",
        paragraphs: [
          "During pregnancy, your body's fluid and nutritional needs increase. Drinking clean water regularly throughout the day helps prevent dehydration, supports amniotic fluid levels, and reduces common discomforts such as fatigue or constipation.",
        ],
        bulletPoints: [
          "Include iron-rich and folate-rich foods such as leafy greens, lentils, and seasonal fruits.",
          "Eat smaller, frequent meals if you experience morning sickness or acidity.",
          "Take only the prenatal vitamins, iron, calcium, or folic acid prescribed by your doctor.",
        ],
      },
      {
        id: "rest-and-gentle-activity",
        heading: "Balance Adequate Rest with Gentle Activity",
        paragraphs: [
          "Adequate sleep and daytime rest help your body adapt to the physical demands of pregnancy. Sleeping on your side, especially in later trimesters, often improves comfort. Light walking or doctor-approved prenatal stretches can support circulation unless your obstetrician advises rest.",
        ],
      },
      {
        id: "when-to-contact-doctor",
        heading: "Know When to Contact Your Doctor",
        paragraphs: [
          "Always reach out to your maternity care team promptly if you notice warning signs such as severe headache, sudden swelling, persistent abdominal pain, vaginal bleeding, fever, or a noticeable reduction in baby movements.",
        ],
      },
    ],
    faqs: [
      {
        id: "pct-faq-1",
        question: "How often should expecting mothers visit the doctor during pregnancy?",
        answer:
          "Visit frequency depends on your trimester and health profile. Typically, checkups are monthly in early pregnancy and become more frequent in the third trimester as advised by your obstetrician.",
      },
      {
        id: "pct-faq-2",
        question: "Can I take over-the-counter medicines for minor aches during pregnancy?",
        answer:
          "No. Always consult your obstetrician before taking any medication, herbal supplement, or pain reliever during pregnancy.",
      },
    ],
  },
  {
    slug: "importance-of-regular-antenatal-checkups",
    title: "Importance of Regular Antenatal Checkups",
    excerpt:
      "Why scheduled antenatal visits are essential for monitoring maternal health, tracking fetal development, and identifying concerns early.",
    category: "Pregnancy Care",
    publishedAt: "2026-10-08",
    readingTime: "4 min read",
    image: "/images/blogs/antenatal-checkups.jpg",
    imageAlt:
      "Indian female obstetrician reviewing antenatal checkup notes with an expecting mother",
    author: "Sharma Hospital Editorial Team",
    authorRole: "Patient Education & Maternal Health Desk",
    featured: false,
    disclaimer: MEDICAL_DISCLAIMER,
    sections: [
      {
        id: "what-happens-during-anc",
        heading: "What Happens During an Antenatal Checkup?",
        paragraphs: [
          "Antenatal care (ANC) is structured medical supervision throughout pregnancy. During each visit, your doctor evaluates vital signs, checks urine and blood parameters as needed, and monitors fetal growth and heartbeat.",
        ],
      },
      {
        id: "early-detection-and-prevention",
        heading: "Early Detection of Pregnancy-Related Concerns",
        paragraphs: [
          "Conditions such as gestational diabetes, pregnancy-induced hypertension, or anemia often develop gradually without obvious early symptoms. Routine screening helps identify these early so they can be managed safely.",
        ],
        bulletPoints: [
          "Blood pressure and urine checks help monitor for pre-eclampsia.",
          "Blood tests assess hemoglobin and blood sugar levels.",
          "Ultrasound scans track fetal growth, placenta position, and amniotic fluid.",
        ],
      },
      {
        id: "preparing-for-birth",
        heading: "Guidance and Birth Preparedness",
        paragraphs: [
          "Regular visits build familiarity and trust between the expecting mother, her family, and the care team. Your doctor can guide you on warning signs, hospital bag readiness, and postpartum recovery plans.",
        ],
      },
    ],
    faqs: [
      {
        id: "anc-faq-1",
        question: "When should the first antenatal visit take place?",
        answer:
          "Ideally, schedule your first antenatal consultation as soon as pregnancy is confirmed so baseline health checks and folic acid supplementation can begin on time.",
      },
      {
        id: "anc-faq-2",
        question: "What documents should I carry to my antenatal appointment?",
        answer:
          "Bring your previous medical records, blood test reports, ultrasound scans, and a list of any medicines you are currently taking.",
      },
    ],
  },
  {
    slug: "newborn-baby-care-guide-for-new-parents",
    title: "Newborn Baby Care: A Guide for New Parents",
    excerpt:
      "Gentle, practical essentials for caring for your newborn at home—covering feeding cues, safe sleep, hygiene, and routine pediatric follow-ups.",
    category: "Newborn Care",
    publishedAt: "2026-09-28",
    readingTime: "6 min read",
    image: "/images/blogs/newborn-baby-care.jpg",
    imageAlt:
      "Indian mother cradling her peaceful sleeping newborn baby in a clean white swaddle",
    author: "Sharma Hospital Editorial Team",
    authorRole: "Patient Education & Child Health Desk",
    featured: true,
    disclaimer: MEDICAL_DISCLAIMER,
    sections: [
      {
        id: "feeding-and-hydration",
        heading: "Responsive Feeding and Early Cues",
        paragraphs: [
          "Newborns feed frequently because their stomachs are small. Watch for early hunger cues such as rooting, lip smacking, or bringing hands to the mouth rather than waiting for crying. Adequate wet diapers and steady weight gain are key signs that feeding is going well.",
        ],
      },
      {
        id: "safe-sleep-practices",
        heading: "Safe Sleep Practices for Infants",
        paragraphs: [
          "Always place your newborn on their back to sleep on a firm, flat mattress without loose blankets, heavy pillows, or soft toys in the sleep space. Keep the room comfortably ventilated and dress the baby in light, breathable cotton layers.",
        ],
      },
      {
        id: "hygiene-and-umbilical-care",
        heading: "Umbilical Cord and Skin Hygiene",
        paragraphs: [
          "Keep the umbilical cord stump clean and dry until it falls off naturally. Avoid applying unprescribed oils, powders, or home remedies to the cord area. Wash your hands thoroughly before holding or feeding the baby.",
        ],
        bulletPoints: [
          "Use lukewarm water and gentle, mild cleansers for sponge baths.",
          "Change soiled diapers promptly to prevent skin irritation.",
          "Attend scheduled newborn weight and jaundice checkups as advised.",
        ],
      },
    ],
    faqs: [
      {
        id: "nbc-faq-1",
        question: "How soon should a newborn have a pediatric checkup after discharge?",
        answer:
          "Your pediatrician will advise a specific follow-up date at discharge, often within the first few days to check weight, feeding, and newborn jaundice.",
      },
      {
        id: "nbc-faq-2",
        question: "When should parents seek immediate medical attention for a newborn?",
        answer:
          "Contact a pediatrician immediately if a newborn has fever, difficulty breathing, persistent vomiting, poor feeding, unusual lethargy, or yellowing of the skin/eyes.",
      },
    ],
  },
  {
    slug: "common-womens-health-concerns-when-to-consult",
    title: "Common Women's Health Concerns and When to Consult a Doctor",
    excerpt:
      "Understanding menstrual irregularities, pelvic discomfort, PCOS/PCOD symptoms, and why timely gynecological consultation supports long-term wellness.",
    category: "Women's Health",
    publishedAt: "2026-09-20",
    readingTime: "5 min read",
    image: "/images/blogs/womens-health-concerns.jpg",
    imageAlt:
      "Indian woman consulting attentively with a female gynecologist in a modern clinic",
    author: "Sharma Hospital Editorial Team",
    authorRole: "Patient Education & Gynecology Desk",
    featured: false,
    disclaimer: MEDICAL_DISCLAIMER,
    sections: [
      {
        id: "menstrual-irregularities",
        heading: "Menstrual Irregularities and Heavy Bleeding",
        paragraphs: [
          "Occasional slight variations in menstrual cycle length can happen, but consistently irregular periods, unusually heavy bleeding, or severe cramps that disrupt daily activities should be evaluated by a gynecologist.",
        ],
      },
      {
        id: "pcos-and-hormonal-health",
        heading: "PCOS/PCOD and Hormonal Balance",
        paragraphs: [
          "Polycystic Ovary Syndrome (PCOS) is a common hormonal condition among women of reproductive age. Symptoms may include delayed cycles, unwanted hair growth, acne, or difficulty managing weight. Early medical guidance helps tailor lifestyle and clinical management.",
        ],
      },
      {
        id: "preventive-checkups",
        heading: "The Value of Routine Preventive Checkups",
        paragraphs: [
          "Many women delay seeking care until discomfort becomes severe. Regular gynecological consultations help address infections, anemia, thyroid-related menstrual changes, and reproductive health questions with clarity and privacy.",
        ],
        bulletPoints: [
          "Persistent pelvic pain or unusual discharge warrants timely evaluation.",
          "Fatigue and dizziness may indicate underlying anemia.",
          "Pre-conception counseling helps women plan healthy pregnancies.",
        ],
      },
    ],
    faqs: [
      {
        id: "whc-faq-1",
        question: "Should I consult a gynecologist only during pregnancy?",
        answer:
          "No. Gynecologists care for women across adolescence, reproductive years, and beyond—including menstrual health, PCOS, infections, and preventive screenings.",
      },
      {
        id: "whc-faq-2",
        question: "How can I prepare for a gynecology consultation?",
        answer:
          "Note the dates of your last few menstrual cycles, any symptoms you have noticed, and bring previous test reports or prescriptions.",
      },
    ],
  },
  {
    slug: "understanding-importance-of-child-vaccination",
    title: "Understanding the Importance of Child Vaccination",
    excerpt:
      "How timely childhood immunizations protect infants and children from preventable illnesses and support healthy growth.",
    category: "Child Health",
    publishedAt: "2026-09-12",
    readingTime: "4 min read",
    image: "/images/blogs/child-vaccination.jpg",
    imageAlt:
      "Smiling Indian toddler sitting comfortably on a mother's lap during a pediatric wellness checkup",
    author: "Sharma Hospital Editorial Team",
    authorRole: "Patient Education & Child Health Desk",
    featured: false,
    disclaimer: MEDICAL_DISCLAIMER,
    sections: [
      {
        id: "how-vaccines-protect",
        heading: "How Childhood Vaccines Support Immunity",
        paragraphs: [
          "Young children are still developing their natural immune defenses. Recommended childhood vaccinations train the immune system safely to recognize and fight serious preventable infections before exposure occurs.",
        ],
      },
      {
        id: "following-the-schedule",
        heading: "Staying on Track with Your Pediatrician's Schedule",
        paragraphs: [
          "Following the immunization schedule from birth through childhood ensures protection during the ages when children are most vulnerable. Keeping a vaccination record card helps parents and doctors track completed doses and upcoming boosters.",
        ],
        bulletPoints: [
          "Bring your child's immunization card to every pediatric visit.",
          "Inform the doctor if your child has fever or allergies before a scheduled dose.",
          "Mild soreness or low-grade fever after a vaccine is common; ask your doctor how to keep your child comfortable.",
        ],
      },
    ],
    faqs: [
      {
        id: "cv-faq-1",
        question: "What if we miss a scheduled vaccination date?",
        answer:
          "Consult your pediatrician as soon as possible. In most cases, the schedule can be safely resumed without restarting from the beginning.",
      },
      {
        id: "cv-faq-2",
        question: "Can a child with a mild cold receive a routine vaccine?",
        answer:
          "Your pediatrician will examine your child first and advise whether to proceed or wait briefly if there is a high fever or acute illness.",
      },
    ],
  },
  {
    slug: "healthy-nutrition-during-pregnancy",
    title: "Healthy Nutrition During Pregnancy",
    excerpt:
      "A practical guide to everyday Indian foods rich in iron, folate, calcium, and protein to nourish both mother and baby.",
    category: "Pregnancy Care",
    publishedAt: "2026-09-03",
    readingTime: "5 min read",
    image: "/images/blogs/pregnancy-nutrition.jpg",
    imageAlt:
      "Wholesome Indian pregnancy nutrition meal with fresh fruits, leafy greens, lentils, nuts, and milk",
    author: "Sharma Hospital Editorial Team",
    authorRole: "Patient Education & Maternal Health Desk",
    featured: false,
    disclaimer: MEDICAL_DISCLAIMER,
    sections: [
      {
        id: "key-nutrients-for-pregnancy",
        heading: "Key Nutrients Needed During Pregnancy",
        paragraphs: [
          "Eating a varied, home-cooked diet supports fetal development and keeps maternal energy steady. Focus on nutrient density rather than eating excessive quantities.",
        ],
        bulletPoints: [
          "Folate & Iron: Spinach, methi, dals, chana, dates, and doctor-prescribed supplements.",
          "Calcium & Vitamin D: Milk, curd, paneer, ragi, and safe morning sunlight.",
          "Protein: Lentils, paneer, eggs, nuts, seeds, and soy.",
          "Fiber & Hydration: Whole grains, seasonal fruits, vegetables, and adequate water.",
        ],
      },
      {
        id: "food-safety-tips",
        heading: "Simple Food Safety Habits",
        paragraphs: [
          "Wash fruits and vegetables thoroughly, choose freshly cooked meals, and limit overly sugary, salty, or deep-fried snacks. Discuss any dietary restrictions or gestational diabetes needs directly with your obstetrician.",
        ],
      },
    ],
    faqs: [
      {
        id: "pn-faq-1",
        question: "Do I still need prenatal supplements if I eat a healthy diet?",
        answer:
          "Yes, doctors commonly prescribe folic acid, iron, and calcium supplements because pregnancy increases requirements beyond what diet alone often provides.",
      },
      {
        id: "pn-faq-2",
        question: "How much extra food is needed during pregnancy?",
        answer:
          "Only a modest increase in nutritious calories is needed, primarily in the second and third trimesters. Quality of nutrients matters far more than quantity.",
      },
    ],
  },
  {
    slug: "common-childhood-illnesses-and-preventive-care",
    title: "Common Childhood Illnesses and Preventive Care",
    excerpt:
      "Recognizing everyday childhood fevers, colds, and stomach upsets, plus practical hygiene habits to keep children healthy.",
    category: "Child Health",
    publishedAt: "2026-08-24",
    readingTime: "5 min read",
    image: "/images/blogs/childhood-illnesses-care.jpg",
    imageAlt:
      "Indian pediatrician gently examining a young child while the mother sits beside them",
    author: "Sharma Hospital Editorial Team",
    authorRole: "Patient Education & Child Health Desk",
    featured: false,
    disclaimer: MEDICAL_DISCLAIMER,
    sections: [
      {
        id: "common-seasonal-infections",
        heading: "Understanding Common Childhood Infections",
        paragraphs: [
          "As children interact with family, playgrounds, and school, occasional viral colds, coughs, mild fevers, and stomach upsets are common. Most mild viral episodes improve with rest, fluids, and appropriate pediatric guidance.",
        ],
      },
      {
        id: "preventive-habits-at-home",
        heading: "Everyday Preventive Care at Home",
        paragraphs: [
          "Simple daily routines go a long way in reducing the spread of seasonal infections among children.",
        ],
        bulletPoints: [
          "Encourage regular handwashing before meals and after play.",
          "Ensure safe drinking water and freshly prepared food.",
          "Keep vaccinations and routine growth checkups up to date.",
        ],
      },
      {
        id: "red-flags-for-parents",
        heading: "Signs That Need Prompt Pediatric Evaluation",
        paragraphs: [
          "Consult a pediatrician promptly if your child has persistent high fever, rapid or labored breathing, signs of dehydration (dry mouth, very few wet diapers/urination), severe ear pain, or unusual drowsiness.",
        ],
      },
    ],
    faqs: [
      {
        id: "cic-faq-1",
        question: "Should I give leftover antibiotics when my child has a fever?",
        answer:
          "Never give antibiotics without a pediatrician's prescription. Many childhood fevers are viral, and unnecessary antibiotics can be harmful.",
      },
      {
        id: "cic-faq-2",
        question: "How can I keep my child hydrated during a mild fever or stomach upset?",
        answer:
          "Offer small, frequent sips of water, oral rehydration solution (ORS) if advised, or breastmilk/feeds for infants, and consult your pediatrician if fluids are not tolerated.",
      },
    ],
  },
  {
    slug: "postpartum-care-what-every-new-mother-should-know",
    title: "Postpartum Care: What Every New Mother Should Know",
    excerpt:
      "Supporting physical recovery, nutrition, emotional well-being, and follow-up checkups during the first six weeks after childbirth.",
    category: "Parenting Tips",
    publishedAt: "2026-08-14",
    readingTime: "5 min read",
    image: "/images/blogs/postpartum-care.jpg",
    imageAlt:
      "Indian new mother resting peacefully with her newborn baby in a bright sunlit room",
    author: "Sharma Hospital Editorial Team",
    authorRole: "Patient Education & Maternal Health Desk",
    featured: false,
    disclaimer: MEDICAL_DISCLAIMER,
    sections: [
      {
        id: "physical-recovery-and-rest",
        heading: "Physical Recovery After Delivery",
        paragraphs: [
          "Whether you had a normal delivery or a cesarean section, your body needs time and gentle care to heal. Prioritize rest whenever your baby sleeps, accept help from family members with household chores, and follow your doctor's wound or stitches care instructions.",
        ],
      },
      {
        id: "postnatal-nutrition-and-hydration",
        heading: "Nourishment and Hydration for Recovery",
        paragraphs: [
          "Warm, nutritious meals with adequate protein, iron, calcium, and fluids support tissue healing and breastfeeding. Continue any postnatal supplements prescribed by your obstetrician.",
        ],
      },
      {
        id: "emotional-wellbeing-and-checkups",
        heading: "Emotional Well-Being and Follow-Up Visits",
        paragraphs: [
          "Hormonal shifts and sleep deprivation can make the first few weeks emotionally intense. Share how you are feeling with loved ones and your doctor—especially if sadness, anxiety, or exhaustion feels overwhelming or lasts beyond two weeks. Do not skip your scheduled postnatal follow-up visit.",
        ],
      },
    ],
    faqs: [
      {
        id: "ppc-faq-1",
        question: "Why is a postnatal checkup important even if I feel fine?",
        answer:
          "A postnatal visit allows your obstetrician to confirm proper healing, check blood pressure and hemoglobin, and answer questions about feeding or contraception.",
      },
      {
        id: "ppc-faq-2",
        question: "What postpartum symptoms require urgent medical review?",
        answer:
          "Seek prompt care for heavy bleeding, fever, foul-smelling discharge, severe abdominal pain, chest pain, or redness/swelling around a surgical incision.",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogs(currentSlug: string, category: BlogCategory, limit = 3): BlogPost[] {
  const sameCategory = blogPosts.filter(
    (post) => post.slug !== currentSlug && post.category === category
  );
  const others = blogPosts.filter(
    (post) => post.slug !== currentSlug && post.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
