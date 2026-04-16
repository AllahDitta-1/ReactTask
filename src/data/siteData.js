export const stats = [
  { value: '1,000+', label: 'Healthcare Providers' },
  { value: '98%', label: 'Patient Satisfaction' },
  { value: '98%', label: 'Reduced No-Shows' },
  { value: '$1M', label: 'Revenue Generated' },
]

export const serviceCards = [
  {
    id: 'service-urgent-care',
    title: 'Urgent care',
    description:
      'Get immediate medical attention from licensed professionals without leaving home. Our urgent care online consultations provide fast, convenient, and reliable care for non-life threatening conditions.',
    icon: 'urgent',
    tone: 'green',
    layout: 'lg:col-start-1 lg:row-start-1',
  },
  {
    id: 'service-primary-care',
    title: 'Primary Care',
    description:
      'Connect with experienced primary care providers from the comfort of your home. Receive expert guidance, routine check-ups, preventive care, and personalized health plans tailored to your daily wellness goals. Our primary care consultations help you manage common illnesses, monitor long-term health, review symptoms early, and stay on track with trusted medical support whenever you need it.',
    icon: 'primary',
    tone: 'white',
    layout: 'lg:col-start-2 lg:row-span-2',
  },
  {
    id: 'service-stress-and-mental-health',
    title: 'Stress and Mental Health',
    description:
      "Our online Stress and Mental Health consultations provide personalized support for managing anxiety, depression, stress, and other emotional challenges. Connect with licensed mental health professionals from the comfort of your home and receive expert guidance, coping strategies, and therapeutic interventions tailored to your unique needs. Whether you're facing daily stressors, major life changes, or persistent mental health concerns, our compassionate team is here to help you regain balance, build resilience, and improve your overall well-being - all through a secure, convenient online platform.",
    icon: 'mental',
    tone: 'white',
    layout: 'lg:col-start-3 lg:row-start-1',
  },
  {
    id: 'service-chronic-care',
    title: 'Chronic care',
    description:
      'Receive continuous, personalized care for chronic conditions from the comfort of your home. Our expert providers monitor, guide, and adjust your treatment plan.',
    icon: 'chronic',
    tone: 'white',
    layout: 'lg:col-start-1 lg:row-start-2',
  },
  {
    id: 'service-prescriptions',
    title: 'Prescriptions',
    description:
      'Get expert medical advice from licensed professionals, receive prescriptions digitally, safely, conveniently, and delivered directly to you without the need for in-person visits.',
    icon: 'prescription',
    tone: 'white',
    layout: 'lg:col-start-3 lg:row-start-2',
  },
]

export const journeySteps = [
  {
    title: 'Choose Medical Specialist',
    description:
      'Select the right specialist for your health needs with ease and confidence.',
    icon: 'doctor',
    active: true,
  },
  {
    title: 'Choose Consultation Service',
    description:
      'Select the right specialist for your health needs with ease and confidence.',
    icon: 'calendar',
  },
  {
    title: 'Make an Appointment',
    description:
      'Select the right specialist for your health needs with ease and confidence.',
    icon: 'headset',
  },
  {
    title: 'Get Your Prescription',
    description:
      'Select the right specialist for your health needs with ease and confidence.',
    icon: 'rx',
  },
  {
    title: 'Get Diagnosed',
    description:
      'Select the right specialist for your health needs with ease and confidence.',
    icon: 'stethoscope',
  },
]

export const platformSteps = [
  {
    title: 'Smarter Clinical Workflows That Simplify Your Day',
    icon: 'stethoscope',
  },
  {
    title: 'Integrated Billing & Claims for Faster Payments',
    icon: 'claims',
  },
  {
    title: 'Automated Scheduling for a Full Calendar',
    icon: 'schedule',
  },
  {
    title: 'Reputation Tools for Patient Growth and Loyalty',
    icon: 'automation',
  },
  {
    title: 'One Platform, Simplifying Private Healthcare',
    icon: 'database',
  },
]

export const doctors = [
  {
    name: 'Dr. James Lee, MD',
    role: 'Head of Cardiologist',
    image: '/figma/doctor-james.png',
  },
  {
    name: 'Dr. John Smith, MD',
    role: 'Emergency Medicine Physician',
    image: '/figma/doctor-john.png',
  },
  {
    name: 'Dr. Susan Bones, MD',
    role: 'Board-certified Physician',
    image: '/figma/doctor-susan.png',
  },
]

export const faqs = [
  {
    question: 'How do I book an appointment online?',
    answer:
      'UX design stands for User Experience design. It is the process of designing digital or physical products that are easy to use, intuitive, and enjoyable for the user.',
  },
  {
    question: 'What types of medical services do you offer?',
    answer:
      'We provide urgent care, primary care, chronic care, stress and mental health support, prescriptions, and specialist consultations designed for digital-first access.',
  },
  {
    question: 'What types of medical services do you offer?',
    answer:
      'Our online consultations connect patients to trusted healthcare professionals while keeping scheduling, prescriptions, and follow-up support in one clear workflow.',
  },
  {
    question: 'What types of medical services do you offer?',
    answer:
      'Services are structured so patients can choose a specialist, book quickly, receive guidance, and continue care without unnecessary in-person friction.',
  },
]

export const footerServices = [
  { label: 'Urgent care', href: '#service-urgent-care' },
  { label: 'Primary care', href: '#service-primary-care' },
  { label: 'Chronic Care', href: '#service-chronic-care' },
  {
    label: 'Stress and Mental Health',
    href: '#service-stress-and-mental-health',
  },
  { label: 'Prescriptions', href: '#service-prescriptions' },
]

export const footerLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Support', href: '#faq' },
  { label: 'Our Team', href: '#doctors' },
  { label: 'Terms & Conditions', href: '#legal' },
  { label: 'FAQs', href: '#faq' },
]

export const navItems = [
  { href: '#services', label: 'Services', accent: true, withChevron: true },
  { href: '#doctors', label: 'Join as doctors' },
  { href: '#about', label: 'About us' },
  { href: '#testimonials', label: 'Blogs' },
  { href: '#contact', label: 'Contact Us' },
]
