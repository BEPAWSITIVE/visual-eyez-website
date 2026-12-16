export type PageRoute =
  | '/'
  | '/treatments'
  | '/evaluation'
  | '/symptom-check'
  | '/about'
  | '/locations'
  | '/contact';

export interface TreatmentProgram {
  id: string;
  index: string;
  category: 'vision-therapy' | 'neuro-rehab' | 'low-vision' | 'myopia-lenses';
  categoryLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  audience: string;
  duration: string;
  image?: string;
  imageAlt?: string;
  symptoms: string[];
  protocols: string[];
  outcomeHighlight: string;
  featuredSpan?: 'wide' | 'standard';
}

export interface ClinicLocation {
  id: string;
  city: string;
  regionLabel: string;
  name: string;
  address: string;
  landmark: string;
  phone: string;
  secondaryPhone?: string;
  hours: string;
  rating: string;
  reviewCount: string;
  specialties: string[];
  mapQuery: string;
}

export interface EvaluationStage {
  stage: string;
  title: string;
  duration: string;
  summary: string;
  clinicalChecks: string[];
  patientDeliverable: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  location: string;
  program: string;
  rating: string;
  before: string;
  outcome: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  category: 'general' | 'evaluation' | 'programs' | 'clinics';
  question: string;
  answer: string;
}

export interface SymptomQuestion {
  id: string;
  text: string;
}

export interface SymptomCategory {
  id: 'pediatric' | 'adult-screen' | 'neuro-tbi' | 'low-vision-myopia';
  label: string;
  description: string;
  recommendedProgram: string;
  questions: SymptomQuestion[];
}

export const IMAGES = {
  hero: '/src/assets/images/visualeyez/card_12.png',
  founder: '/src/assets/images/visualeyez/dr_rajeev.png',
  neuro: '/src/assets/images/visualeyez/card_32.png',
  binocular: '/src/assets/images/visualeyez/card_22.png',
  pediatric: '/src/assets/images/visualeyez/card_42.png',
  sports: '/src/assets/images/visualeyez/sports_banner.png',
  myopiaConference: '/src/assets/images/visualeyez/gallery_6.jpg',
  wcoHonor: '/src/assets/images/visualeyez/gallery_68.png',
  panelTalk: '/src/assets/images/visualeyez/gallery_52.jpg',
  logoDarkBg: '/src/assets/images/visualeyez/logo_full.png',
  logoLightBg: '/src/assets/images/visualeyez/logo_vez_full.png',
} as const;

export const CLINICAL_PROOF_METRICS = [
  {
    value: '25+',
    label: 'Years Clinical Leadership',
    detail: 'Practicing optometry since 1998 across India',
  },
  {
    value: '5.0 ★',
    label: 'Google Patient Rating',
    detail: 'Verified reviews in Lajpat Nagar & Noida',
  },
  {
    value: '4',
    label: 'Specialized Centres',
    detail: 'Noida, New Delhi, Jamshedpur & Patna',
  },
  {
    value: 'LVPEI',
    label: 'Fellowship-Trained Care',
    detail: 'L.V. Prasad Eye Institute Low Vision Fellow',
  },
];

export const TREATMENT_PROGRAMS: TreatmentProgram[] = [
  {
    id: 'amblyopia-vision-therapy',
    index: '01',
    category: 'vision-therapy',
    categoryLabel: 'Vision Therapy & Amblyopia',
    title: 'Vision Therapy & Lazy Eye (Amblyopia) Rehabilitation',
    subtitle: 'Non-surgical binocular training for children and adults',
    summary:
      'Individualized, clinically supervised vision therapy programs designed to strengthen eye-brain coordination, depth perception, and binocular fusion—moving beyond passive patching alone for both pediatric and adult amblyopia.',
    audience: 'Children, teens & adults with amblyopia or tracking difficulties',
    duration: '12–24 weeks structured sessions',
    image: IMAGES.neuro,
    imageAlt: 'Patients undergoing VR dichoptic and amblyopia vision therapy at Visual Eyez India',
    symptoms: [
      'One eye turning inward or outward when tired',
      'Reduced depth perception or clumsiness with stairs and ball sports',
      'Skipping lines, losing place, or fatigue while reading',
      'Persistent blurred vision in one eye despite updated glasses',
    ],
    protocols: [
      'Dichoptic & binocular fusion training',
      'Saccadic and smooth pursuit eye-tracking calibration',
      'Accommodative flexibility and near-far focusing drills',
      'Guided in-clinic therapy paired with structured home exercises',
    ],
    outcomeHighlight: 'Measurable gains in stereoacuity, reading fluency, and binocular alignment without surgery.',
    featuredSpan: 'wide',
  },
  {
    id: 'neuro-optometric-rehab',
    index: '02',
    category: 'neuro-rehab',
    categoryLabel: 'Neuro-Optometric Rehabilitation',
    title: 'Post-Stroke, Concussion & Brain Injury Vision Rehab',
    subtitle: 'Restoring visual processing, balance, and spatial stability',
    summary:
      'Specialized neuro-optometric care for patients experiencing visual field loss, double vision, dizziness, or light sensitivity after stroke, traumatic brain injury (TBI), concussion, or neurological events.',
    audience: 'Stroke survivors, post-concussion & neuro-trauma patients',
    duration: '8–20 weeks neuro-visual protocol',
    image: IMAGES.binocular,
    imageAlt: 'Patient undergoing binocular synoptophore and neuro-optometric evaluation at Visual Eyez India',
    symptoms: [
      'Double vision (diplopia) or unstable visual horizon',
      'Dizziness, motion sickness, or crowded-space disorientation',
      'Visual midline shift affecting posture and walking balance',
      'Extreme light sensitivity and screen intolerance after head injury',
    ],
    protocols: [
      'Yoked prism lenses for visual midline shift & spatial balance',
      'Visual-vestibular integration & oculomotor rehabilitation',
      'Syntonics phototherapy (therapeutic light wavelengths)',
      'Visual scanning training for hemianopia & field deficits',
    ],
    outcomeHighlight: 'Restores everyday confidence in walking, reading, and visual comfort after neurological trauma.',
    featuredSpan: 'standard',
  },
  {
    id: 'low-vision-rehabilitation',
    index: '03',
    category: 'low-vision',
    categoryLabel: 'Low Vision Rehabilitation',
    title: 'Low Vision Care & Custom Assistive Optics',
    subtitle: 'Maximizing functional sight for macular, retinal & genetic conditions',
    summary:
      'Led by LVPEI Low Vision Fellow Dr. Rajeev Prasad, Visual Eyez designs practical optical and electronic solutions for individuals told "nothing more can be done" due to macular degeneration, diabetic retinopathy, Stargardt disease, retinitis pigmentosa, or albinism.',
    audience: 'Patients with chronic retinal, optic nerve, or congenital vision loss',
    duration: '60–90 min assessment + custom device fitting',
    image: IMAGES.pediatric,
    imageAlt: 'Visual Eyez India specialist conducting pediatric and low vision functional assessment with trial lenses',
    symptoms: [
      'Difficulty reading print, medication labels, or mobile screens',
      'Glare sensitivity outdoors and slow light-to-dark adaptation',
      'Central blind spots or narrowed peripheral tunnel vision',
      'Loss of independence in classroom, office, or daily household tasks',
    ],
    protocols: [
      'Bioptic & telescopic distance glasses for board/TV viewing',
      'High-powered microscopic spectacles & illuminated stand magnifiers',
      'Spectral glare-control tints & electronic video magnifiers',
      'Eccentric viewing training & daily living ergonomics',
    ],
    outcomeHighlight: 'Restores independent reading, classroom participation, and workplace productivity.',
    featuredSpan: 'standard',
  },
  {
    id: 'myopia-management-orthok',
    index: '04',
    category: 'myopia-lenses',
    categoryLabel: 'Pediatric Myopia & Ortho-K',
    title: 'Myopia Management & Orthokeratology (Night Lenses)',
    subtitle: 'Slowing progressive eye power increase in growing children',
    summary:
      'Evidence-based myopia control combining corneal topography, axial-growth monitoring, specialized myopia-control spectacles, and FDA-cleared overnight Orthokeratology (Ortho-K) lenses for glasses-free daytime clarity.',
    audience: 'Children and teenagers with rapidly increasing minus power',
    duration: 'Ongoing pediatric monitoring every 3–6 months',
    image: IMAGES.hero,
    imageAlt: 'Dr. Rajeev Prasad examining a young patient at Visual Eyez India clinic',
    symptoms: [
      'Prescription increasing by -0.50D or more every year',
      'Squinting at classroom whiteboards or distant signs',
      'High screen exposure and limited outdoor daylight hours',
      'Active young athletes wanting freedom from daytime spectacles',
    ],
    protocols: [
      'Precision corneal topography mapping & myopia progression profiling',
      'Overnight Orthokeratology (Ortho-K) gentle corneal reshaping lenses',
      'Dual-focus myopia control spectacles & specialized soft lenses',
      'Visual hygiene, near-work ergonomics & outdoor light coaching',
    ],
    outcomeHighlight: 'Clinically proven to slow childhood myopia progression and reduce lifetime retinal risk.',
    featuredSpan: 'wide',
  },
  {
    id: 'scleral-specialty-lenses',
    index: '05',
    category: 'myopia-lenses',
    categoryLabel: 'Specialty Contact Lenses',
    title: 'Custom Scleral Lenses for Keratoconus & Irregular Corneas',
    subtitle: 'Vaulted breathable lenses engineered for distorted optics and dry eye',
    summary:
      'Precision-fitted large-diameter scleral and RGP lenses that vault gently over irregular corneas—delivering crisp, stable vision and all-day hydration where standard glasses and soft lenses fail.',
    audience: 'Patients with keratoconus, post-graft corneas, or severe dry eye',
    duration: 'Topography fitting + customized lens trial',
    image: IMAGES.myopiaConference,
    imageAlt: 'Dr. Rajeev Prasad with international myopia and specialty lens leadership in New Delhi',
    symptoms: [
      'Ghosting, halos, and glare around lights at night',
      'Frequent glasses changes that never give sharp 6/6 vision',
      'Uncomfortable or decentered rigid contact lenses',
      'Severe ocular surface dryness or post-LASIK corneal irregularity',
    ],
    protocols: [
      'Anterior segment corneal topography & vault clearance mapping',
      'Diagnostic scleral trial fitting with preservative-free saline reservoir',
      'Insertion, removal & lens care coaching for effortless daily wear',
    ],
    outcomeHighlight: 'Crisp, glare-free optical clarity and cushioned comfort for complex corneas.',
  },
  {
    id: 'strabismus-sports-syntonics',
    index: '06',
    category: 'vision-therapy',
    categoryLabel: 'Squint, Convergence & Sports Vision',
    title: 'Squint (Strabismus), Convergence Insufficiency & Sports Vision',
    subtitle: 'Non-surgical alignment, digital strain relief & athletic reaction training',
    summary:
      'Targeted binocular vision therapy for convergence insufficiency, intermittent squint, double vision, learning-related visual processing delays, and competitive athletic hand-eye reaction speed.',
    audience: 'Students, IT professionals, squint patients & competitive athletes',
    duration: '10–20 weeks customized training',
    image: IMAGES.sports,
    imageAlt: 'Visual Eyez India Sports Vision and dynamic visual reaction performance program',
    symptoms: [
      'Frontal headaches and burning eyes after 30 minutes of reading or laptops',
      'Words appearing to swim, blur, or double at near distance',
      'Avoidance of homework or slow reading comprehension in bright children',
      'Inconsistent visual timing in cricket, badminton, or tennis',
    ],
    protocols: [
      'Worth 4-Dot, prism vergence & near-point of convergence training',
      'Accommodative rock & saccadic fixation speed enhancement',
      'Syntonics optometric phototherapy for autonomic visual balance',
      'Dynamic sports vision tracking & peripheral awareness drills',
    ],
    outcomeHighlight: 'Eliminates reading headaches, strengthens eye teaming, and sharpens visual reaction time.',
  },
];

export const EVALUATION_STAGES: EvaluationStage[] = [
  {
    stage: 'Stage 01',
    title: 'Comprehensive Functional & Neuro-Visual Evaluation',
    duration: '60–90 Minutes',
    summary:
      'Unlike a routine 10-minute 6/6 eye chart check that only measures distance sharpness, our evaluation tests how both eyes focus, track, team together, and communicate with the brain.',
    clinicalChecks: [
      'Binocular alignment & cover testing (near and distance)',
      'Worth 4-Dot fusion & stereoacuity (3D depth perception)',
      'Near Point of Convergence (NPC) & fusional vergence ranges',
      'Accommodative amplitude & focusing stamina under near load',
      'Saccadic & smooth pursuit oculomotor eye-tracking accuracy',
      'Corneal topography, low vision trial, or neuro-midline testing as indicated',
    ],
    patientDeliverable: 'Complete diagnostic baseline scorecard with measurable clinical numbers.',
  },
  {
    stage: 'Stage 02',
    title: 'Plain-Language Clinical Consultation',
    duration: '20–30 Minutes',
    summary:
      'Dr. Rajeev Prasad and our clinical optometry team walk you or your family through every test finding using clear, jargon-free explanations—showing exactly why symptoms occur.',
    clinicalChecks: [
      'Visual demonstration of how your eyes coordinate during reading or screen tasks',
      'Clear distinction between refractive need (glasses) and functional therapy need',
      'Honest prognosis on expected recovery timelines and non-surgical suitability',
    ],
    patientDeliverable: 'Written clinical summary and transparent treatment roadmap.',
  },
  {
    stage: 'Stage 03',
    title: 'Individualized Therapy & Optical Plan',
    duration: 'In-Clinic + Home / Telehealth',
    summary:
      'We design a custom rehabilitation schedule tailored to your condition, school or work routine, and location—combining supervised sessions in Noida or Lajpat Nagar with guided home protocols.',
    clinicalChecks: [
      'Weekly or bi-weekly in-clinic neuro-optometric & prism therapy sessions',
      'Therapeutic eyewear, yoked prisms, Ortho-K, scleral lenses, or low vision aids',
      'Structured 15–20 minute daily home reinforcement exercises',
      'Telehealth follow-ups for outstation and international patients',
    ],
    patientDeliverable: 'Custom therapy kit, session calendar, and direct clinician support.',
  },
  {
    stage: 'Stage 04',
    title: 'SMART Outcome Goals & Objective Re-Evaluation',
    duration: 'Progress Reviews Every 4–6 Weeks',
    summary:
      'Every program begins with measurable primary goals and progressive milestones. We re-test clinical metrics regularly so progress is proven by both numbers and real-world comfort.',
    clinicalChecks: [
      'Quantitative comparison against baseline vergence, tracking & acuity scores',
      'Real-world symptom checklist review (reading speed, headaches, balance)',
      'Gradual tapering to maintenance routines once gains stabilize',
    ],
    patientDeliverable: 'Verified outcome report documenting sustained visual independence.',
  },
];

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'noida',
    city: 'Noida (Delhi NCR)',
    regionLabel: 'Flagship Centre · Sector 20',
    name: 'Visual Eyez – Noida Headquarters',
    address: '1st Floor, House No. C-39, C Block, Pocket C, Near DM Chowk Crossing, Sector 20, Noida, Uttar Pradesh 201301',
    landmark: 'Near DM Chowk Crossing, Sector 20',
    phone: '+91 120 4730505',
    secondaryPhone: '+91 8409984505',
    hours: 'Monday – Saturday · 9:30 AM – 7:00 PM',
    rating: '4.9 ★',
    reviewCount: 'Verified Delhi NCR Patient Reviews',
    specialties: [
      'Vision Therapy Lab',
      'Neuro-Optometric Rehab',
      'Low Vision Clinic',
      'Ortho-K & Scleral Fitting',
    ],
    mapQuery: 'Visual+Eyez+C-39+Sector+20+Noida+201301',
  },
  {
    id: 'lajpat-nagar',
    city: 'New Delhi',
    regionLabel: 'South Delhi · Lajpat Nagar II',
    name: 'Visual Eyez – Lajpat Nagar Centre',
    address: 'M-36, Vinoba Puri, Block M, Lajpat Nagar II, Lajpat Nagar, New Delhi, Delhi 110024',
    landmark: 'Vinoba Puri, Block M, Lajpat Nagar II',
    phone: '+91 92052 40505',
    secondaryPhone: '+91 8409984505',
    hours: 'Monday – Saturday · 9:30 AM – 7:00 PM',
    rating: '5.0 ★',
    reviewCount: '70+ Google Reviews',
    specialties: [
      'Amblyopia & Squint Therapy',
      'Pediatric Myopia Control',
      'Low Vision Optical Aids',
      'Specialty Contact Lenses',
    ],
    mapQuery: 'Visual+Eyez+M-36+Vinoba+Puri+Lajpat+Nagar+II+New+Delhi+110024',
  },
  {
    id: 'jamshedpur',
    city: 'Jamshedpur',
    regionLabel: 'Jharkhand · Adityapur',
    name: 'Visual Eyez – Jamshedpur Centre',
    address: '1st Floor, J.D. Modi Tower, Main Road Adityapur, Near Kharkai Bridge, Jamshedpur, Jharkhand 831013',
    landmark: 'Near Kharkai Bridge, Main Road Adityapur',
    phone: '+91 8409984505',
    hours: 'Monday – Saturday · 9:30 AM – 7:00 PM',
    rating: '4.9 ★',
    reviewCount: 'Regional Vision Care Hub',
    specialties: [
      'Vision Therapy & Amblyopia',
      'Low Vision Rehabilitation',
      'Pediatric Eye Exams',
      'Specialty Lenses',
    ],
    mapQuery: 'Visual+Eyez+JD+Modi+Tower+Adityapur+Jamshedpur+831013',
  },
  {
    id: 'patna',
    city: 'Patna',
    regionLabel: 'Bihar · Boring Canal Road',
    name: 'Visual Eyez – Patna Centre',
    address: 'East Boring Canal Road, Near Gorakhnath Lane, Patna, Bihar 800001',
    landmark: 'Near Gorakhnath Lane, East Boring Canal Road',
    phone: '+91 8409984505',
    hours: 'Monday – Saturday · 9:30 AM – 7:00 PM',
    rating: '4.9 ★',
    reviewCount: 'Bihar Vision Rehabilitation Hub',
    specialties: [
      'Paediatric & Developmental Optometry',
      'Lazy Eye & Squint Care',
      'Low Vision Aids',
      'Myopia Control',
    ],
    mapQuery: 'Visual+Eyez+East+Boring+Canal+Road+Patna+800001',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    patientName: 'Ananya Sharma (Parent of 9-yr-old)',
    location: 'Noida Sector 20',
    program: 'Amblyopia & Binocular Vision Therapy',
    rating: '5.0 ★',
    before: 'Skipped reading lines & persistent lazy eye despite 3 years of glasses',
    outcome: 'Improved stereo depth perception and comfortable school reading in 16 weeks',
    quote:
      'Every eye hospital only changed my son’s spectacle number. At Visual Eyez Noida, Dr. Rajeev Prasad diagnosed his tracking and binocular coordination issue in the very first evaluation and gave us a clear non-surgical plan.',
  },
  {
    id: 'rev-2',
    patientName: 'Rohan Malhotra',
    location: 'Lajpat Nagar, New Delhi',
    program: 'Low Vision Rehabilitation',
    rating: '5.0 ★',
    before: 'Told nothing further could help macular & retinal vision decline',
    outcome: 'Returned to independent reading and laptop work with custom telescopic optics',
    quote:
      'After being told by multiple hospitals that nothing more could be done, the Lajpat Nagar team fitted custom low-vision telescopic spectacles and magnifiers. They explained every option patiently and restored my independence.',
  },
  {
    id: 'rev-3',
    patientName: 'Meera Krishnan',
    location: 'South Delhi & Telehealth',
    program: 'Neuro-Optometric & Convergence Rehab',
    rating: '5.0 ★',
    before: 'Severe screen headaches, dizziness & intermittent double vision post-concussion',
    outcome: 'Eliminated double vision and regained full workday screen stamina',
    quote:
      'Standard eye tests kept saying my eyesight was 6/6 even though screens made me dizzy within minutes. Visual Eyez identified my convergence and visual midline deficit and guided me step by step back to normal life.',
  },
  {
    id: 'rev-4',
    patientName: 'Vikramjit Verma (Parent of 11-yr-old)',
    location: 'Delhi NCR',
    program: 'Myopia Management & Ortho-K Night Lenses',
    rating: '5.0 ★',
    before: 'Child’s eye power jumping by -1.00D every year while playing competitive tennis',
    outcome: 'Stabilized myopia progression with glasses-free daytime vision',
    quote:
      'Switching to Orthokeratology under Dr. Prasad’s supervision was life-changing for our daughter. She plays sports all day without glasses, and her prescription has stayed steady over the past year.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: 'How is Vision Therapy different from a routine eye check-up or glasses?',
    answer:
      'A routine eye exam checks visual acuity (the 6/6 or 20/20 eye chart) and eye health, then prescribes glasses if needed. Vision Therapy evaluates and trains the functional visual system—how both eyes align, focus simultaneously, track smoothly across a page, and process spatial information in the brain. Many children and adults have 6/6 clarity yet still suffer from headaches, double vision, or reading fatigue.',
  },
  {
    id: 'faq-2',
    category: 'programs',
    question: 'Can adults with Lazy Eye (Amblyopia) or Squint still benefit without surgery?',
    answer:
      'Yes. Modern neuro-optometric research demonstrates neuroplasticity well into adulthood. At Visual Eyez India, adults with amblyopia, convergence insufficiency, or post-surgical squint recurrence regularly achieve meaningful improvements in binocular comfort, depth perception, and eye teaming through structured dichoptic and prism therapy.',
  },
  {
    id: 'faq-3',
    category: 'evaluation',
    question: 'What happens during the first 60–90 minute Functional Vision Evaluation?',
    answer:
      'Our evaluation covers binocular alignment, Worth 4-Dot fusion, stereoacuity, near point of convergence, vergence ranges, accommodative facility, oculomotor tracking, and—when needed—corneal topography or low vision optical device trials. Immediately afterward, we review every finding in plain language and map out clear therapy goals.',
  },
  {
    id: 'faq-4',
    category: 'programs',
    question: 'Is Orthokeratology (Ortho-K) safe for children with increasing myopia?',
    answer:
      'Yes. Orthokeratology uses custom breathable overnight lenses mapped precisely to your child’s corneal topography. Gently worn during sleep and removed in the morning, Ortho-K provides crisp daytime vision without spectacles while clinically slowing axial eye growth and myopia progression.',
  },
  {
    id: 'faq-5',
    category: 'clinics',
    question: 'Do you offer Telehealth or home therapy for patients outside Noida & New Delhi?',
    answer:
      'Yes. While our in-clinic centres in Noida (Sector 20), Lajpat Nagar II (New Delhi), Jamshedpur, and Patna handle initial diagnostics and custom fittings, we coordinate structured home vision therapy and video-guided telehealth check-ins for outstation Indian and international patients.',
  },
  {
    id: 'faq-6',
    category: 'clinics',
    question: 'How quickly will I hear back after submitting an appointment request?',
    answer:
      'Our patient care team responds to online appointment requests within 2 business hours during clinic hours (Monday to Saturday, 9:30 AM – 7:00 PM) to confirm your dedicated evaluation slot.',
  },
];

export const SYMPTOM_CATEGORIES: SymptomCategory[] = [
  {
    id: 'pediatric',
    label: 'Children & Learning',
    description: 'Assess tracking, reading stamina, lazy eye, and classroom visual focus.',
    recommendedProgram: 'Pediatric Functional Vision Evaluation & Vision Therapy',
    questions: [
      { id: 'p1', text: 'Skips words, loses place, or uses a finger to track lines while reading' },
      { id: 'p2', text: 'Complains of headaches, tired eyes, or words blurring after 15–20 minutes of study' },
      { id: 'p3', text: 'One eye drifts inward/outward when tired, or child tilts head to read' },
      { id: 'p4', text: 'Reads slowly or avoids close work despite having 6/6 distance vision' },
      { id: 'p5', text: 'Difficulty judging ball speed, catching, or depth on stairs' },
    ],
  },
  {
    id: 'adult-screen',
    label: 'Adults & Screen Strain',
    description: 'Identify convergence insufficiency, accommodative spasm, and binocular fatigue.',
    recommendedProgram: 'Binocular Vision & Convergence Rehabilitation',
    questions: [
      { id: 'a1', text: 'Eyes ache, burn, or feel pulled after 30–60 minutes on a laptop or phone' },
      { id: 'a2', text: 'Words briefly double or overlap toward the end of the workday' },
      { id: 'a3', text: 'Slow focus transition when shifting gaze from desk monitor to across the room' },
      { id: 'a4', text: 'Frequent brow or temple headaches during spreadsheets or long reading' },
      { id: 'a5', text: 'Uncomfortable night driving glare or difficulty judging lane spacing' },
    ],
  },
  {
    id: 'neuro-tbi',
    label: 'Post-Stroke & Concussion',
    description: 'Screen for neuro-visual midline shifts, field loss, and visual-vestibular symptoms.',
    recommendedProgram: 'Neuro-Optometric Rehabilitation Evaluation',
    questions: [
      { id: 'n1', text: 'Dizziness, motion discomfort, or overwhelm in busy supermarkets and crowds' },
      { id: 'n2', text: 'Double vision or feeling that the floor/horizon is tilted' },
      { id: 'n3', text: 'Bumping into doorframes or missing objects on one side of your visual field' },
      { id: 'n4', text: 'Severe sensitivity to indoor LED/fluorescent lighting or scrolling screens' },
      { id: 'n5', text: 'Difficulty sustaining focus or comprehension while reading since injury/stroke' },
    ],
  },
  {
    id: 'low-vision-myopia',
    label: 'Low Vision & Myopia',
    description: 'Check suitability for custom low vision optics, Ortho-K, or scleral lenses.',
    recommendedProgram: 'Low Vision Aids Trial or Corneal Topography & Myopia Control',
    questions: [
      { id: 'l1', text: 'Standard glasses no longer provide sharp clarity for reading or faces' },
      { id: 'l2', text: 'Spectacle power in child or teen has increased noticeably within the last 12 months' },
      { id: 'l3', text: 'Halos, ghosting, or distortion around lights (suspected keratoconus)' },
      { id: 'l4', text: 'Extreme glare outdoors or difficulty transitioning from bright sun to shade' },
      { id: 'l5', text: 'Difficulty reading classroom boards, pill bottles, or currency notes independently' },
    ],
  },
];

export const DR_RAJEEV_CREDENTIALS = {
  name: 'Dr. Rajeev Prasad',
  credentials: 'MC.Optom · FLVPEI · BHMS',
  role: 'Founder & Principal Vision Specialist, Visual Eyez India',
  leadershipRoles: [
    'President-Elect, World Council of Optometry (WCO)',
    'President, Asia Pacific Council of Optometry (APCO)',
    'Secretary General, Indian Optometric Association (IOA)',
    'Founder, Eye Gurukul (Optometry & Vision Care Education)',
    'Former Asia Pacific Director for Health, Special Olympics International (USA)',
  ],
  awardsAndTraining: [
    '2× Consecutive "Optometrist of the Year" (2018 & 2020) — first Indian optometrist to receive consecutive honors',
    'Low Vision Fellow, L.V. Prasad Eye Institute (LVPEI), Hyderabad (2002)',
    'Optometry alumnus of Gandhi Eye Hospital, Aligarh (1998) & Tata Group Scholarship recipient',
    'Specialized international training in Japan & United States for special population eye screening',
    'Organizing Chairman & Secretary for AIOC 2018, IOA 2020 & Asia Pacific Optometric Congress',
  ],
  bio: 'With over 25 years of dedicated clinical practice since 1998, Dr. Rajeev Prasad founded Visual Eyez India to bridge the gap between routine eye exams and life-changing functional vision rehabilitation. Trained at L.V. Prasad Eye Institute as part of its pioneering second batch of Low Vision Fellows, and further trained in Japan and the USA, he leads multidisciplinary optometry teams across Delhi NCR (Noida & Lajpat Nagar), Jamshedpur, and Patna.',
};
