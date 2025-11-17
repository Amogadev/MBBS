import { GraduationCap, Briefcase, HeartPulse, ShieldCheck, Euro, Microscope, BookOpen, Users, Building, School, Info, Calculator, MessageSquare, Brain, Stethoscope, Scissors, Bone, Atom, Ear, TestTube } from "lucide-react";

export const navLinks = [
  { href: "#why-bulgaria", label: "Why Bulgaria", icon: Info },
  { href: "#universities", label: "Universities", icon: School },
  { href: "#eligibility", label: "Eligibility", icon: ShieldCheck },
  { href: "#cost-calculator", label: "Cost Calculator", icon: Calculator },
  { href: "#specializations", label: "Careers", icon: Briefcase },
  { href: "#faq", label: "FAQs", icon: MessageSquare },
];

export const whyBulgariaReasons = [
  {
    icon: GraduationCap,
    title: "Top-Notch Medical Education",
    description: "English-taught programs following high EU standards, with universities ranked in the top 200 in Emerging Europe and Central Asia.",
  },
  {
    icon: ShieldCheck,
    title: "Internationally Recognized Diplomas",
    description: "Degrees are recognized by WHO, GMC, AMA, and other international bodies, allowing graduates to work globally.",
  },
  {
    icon: HeartPulse,
    title: "Focus on Real-World Experience",
    description: "Ample opportunities for hands-on experience through clinical internships and advanced simulations.",
  },
  {
    icon: Microscope,
    title: "Modern Medical Facilities",
    description: "Access to state-of-the-art medical equipment and facilities, preparing students for a modern healthcare environment.",
  },
  {
    icon: BookOpen,
    title: "Experienced Faculty",
    description: "Learn from reputable experts and seasoned professors dedicated to educating the next generation of healthcare professionals.",
  },
  {
    icon: Users,
    title: "Safe & Welcoming Country",
    description: "Bulgaria is a secure nation with friendly residents, offering a supportive atmosphere for international students.",
  },
  {
    icon: Euro,
    title: "Affordable Tuition & Living",
    description: "Tuition and living costs are significantly lower than in other European countries, making it a cost-effective choice.",
  },
   {
    icon: School,
    title: "Flexible Curriculum",
    description: "A curriculum designed with student interests in mind, allowing for flexibility to gain more hands-on experience.",
  },
];

export const universities = [
  {
    id: "plovdiv-medical-university",
    name: "Plovdiv Medical University",
    fee: "USD 10,117",
    description: "Established in 1945, it features 29 departments in medicine, dental medicine, public health, and pharmacy, offering specialized training with experienced professors.",
  },
  {
    id: "sofia-medical-university",
    name: "Sofia Medical University",
    fee: "USD 10,000",
    description: "Offers a six-year medical program divided into preclinical and clinical stages, with a modular format after the third year. Also provides 57 PhD programs.",
  },
  {
    id: "varna-medical-university",
    name: "Medical University of Varna",
    fee: "USD 10,111",
    description: "A modern, high-tech university with a multinational environment, cutting-edge facilities, and simulation training in Bulgaria's Sea Capital.",
  },
  {
    id: "pleven-medical-university",
    name: "Medical University of Pleven",
    fee: "USD 9,556",
    description: "Founded in 1974, known for world-class education and highly qualified professors. It has graduated over 6000 students from 30+ countries.",
  },
  {
    id: "trakia-university",
    name: "Trakia University",
    fee: "USD 8,300",
    description: "The medical college was founded in 1947, offering high-quality education in human and veterinary medicine, engineering, agriculture, and more.",
  },
];

export const specializations = [
  { name: "Psychiatry", icon: Brain },
  { name: "Surgery", icon: Scissors },
  { name: "Internal Medicine", icon: Stethoscope },
  { name: "Radiology", icon: Atom },
  { name: "Oncology", icon: HeartPulse },
  { name: "Orthopedics", icon: Bone },
  { name: "Otorhinolaryngology", icon: Ear },
  { name: "Nephrology", icon: TestTube },
];

export const jobOpportunities = [
  {
    title: "Medical Practitioner",
    description: "Work as a general practitioner or family physician in hospitals, clinics, or private practice.",
    icon: HeartPulse,
  },
  {
    title: "Specialist Doctor",
    description: "Pursue specializations like cardiology, pediatrics, surgery, or dermatology through postgraduate training.",
    icon: GraduationCap,
  },
  {
    title: "Hospital Resident",
    description: "Gain experience and training by working in hospitals under the guidance of senior doctors.",
    icon: Building,
  },
  {
    title: "Researcher",
    description: "Join research institutions or universities to contribute to medical studies and clinical trials.",
    icon: Microscope,
  },
  {
    title: "Public Health Officer",
    description: "Work in government or non-profit organizations on public health initiatives and policy development.",
    icon: Users,
  },
  {
    title: "Medical Consultant",
    description: "Provide expert advice to hospitals, pharmaceutical companies, and healthcare organizations.",
    icon: Briefcase,
  },
];

export const faqs = [
  {
    question: "Can we do MBBS in Bulgaria without NEET?",
    answer: "No, the NEET (National Eligibility cum Entrance Test) is mandatory for Indian students wishing to study MBBS in Bulgaria, as specified by the National Medical Commission (NMC).",
  },
  {
    question: "Do universities in Bulgaria provide accommodation?",
    answer: "Yes, most universities provide accommodation for international students, which can include dormitories, hostels, or student apartments.",
  },
  {
    question: "What is the typical salary for an MBBS doctor in Bulgaria?",
    answer: "The salary for a doctor in Bulgaria typically ranges from BGN 77,766 to BGN 148,973 annually. This can vary based on specialization and experience.",
  },
];
