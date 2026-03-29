import { Program, Destination, TimelineStep, Notification } from './types';

export const PROGRAMS: Program[] = [
  {
    id: '1',
    university: 'University of Oxford',
    title: 'MSc in Advanced Computer Science',
    degreeType: 'Master',
    tuition: '£35,000/yr',
    intake: 'Oct 2024',
    students: ['JD', 'AL', '+12'],
  },
  {
    id: '2',
    university: 'Harvard Business School',
    title: 'Master of Business Administration (MBA)',
    degreeType: 'Master',
    tuition: '$74,000/yr',
    intake: 'Aug 2024',
    isElite: true,
  },
  {
    id: '3',
    university: 'University of Toronto',
    title: 'Bachelor of Applied Science in Engineering',
    degreeType: 'Bachelor',
    tuition: 'CAD 60,000/yr',
    intake: 'Sept 2024',
    tags: ['Top Ranked Research'],
  },
  {
    id: '4',
    university: 'Technical University Munich',
    title: 'Computer Science',
    degreeType: 'Bachelor',
    tuition: '€0/yr',
    intake: 'Oct 2024',
    tags: ['Open'],
  },
  {
    id: '5',
    university: 'London Business School',
    title: 'MBA - Global Finance',
    degreeType: 'Master',
    tuition: '£45,000/yr',
    intake: 'Sept 2024',
    tags: ['Limited Slots'],
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'uk',
    name: 'UK',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7daSmrO02JmlWCnR-jVTDdAMwo0K5Sp5oL14McN_JQvfyGlu7X6g_8j5_Q2A6TMvpmAqahHG57IKRK843riYcPJjwc3Ef9HwXago25dQbJdJ1TJIVGo9Iy2k_NqbNiVm_Cd12cbwYFWi0hZpOB2NxU5jraBvoOruMr37QUCwUdWsnkzKDCVwUwJh9kQPtcrNWI1l4lnMkH4I43fn5kZN16lYuILTT_0Q16i245v-ZRAG_0XCJ_MHuJl3MIIszDUI2UdKy8mP39pQs',
    universityCount: '160+',
    visaInfo: '2yr Post-Study Visa',
    description: 'The UK remains a global leader in higher education, offering a rich heritage of academic prestige combined with innovative teaching methods.'
  },
  {
    id: 'usa',
    name: 'USA',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9FX721RiPlBokbtx5HvlGtZmOuH2CvyE-idtaoQKNwjTcUP36-Dj0rjW1ts8KppiAGa4ukiD0napHnfuFdoiliP4uQ0jwWugnY5KJWNutysQAFTSy2L6xBM6zTEJbFk-7Of30H205awlaLUu9E1_zmpdqRGCEPcREn71PfMgVPvpf18urx5vDmr7esBRbl4i4QgtRw-1uCbEA9JjB412_ANNwxmHauru8d4B3IAXJMi1vfQckjnTkyyCudiSMmrdpYDbwL6OtAg6A',
    universityCount: '250+',
    description: 'The ultimate destination for research, technology, and diverse campus life.'
  },
  {
    id: 'canada',
    name: 'Canada',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWQItzJTuP9uqkuvhyATGkwnY8kfDHK_r7zi6ssbdAzG_22keOF9cFaN4gaIQx7C9zQwOvzY_O1I_Kj-Nr5D_pfpT1PqbNRy4BkTd1WShCNox3csr9Hk3_U2goQ_K2CLIZJybaH6Kk3UUOZOMiTTtMx3YffaJ9skf9NnNiiKw7i0gZLawIVN9GHfVtoDPYHvGLb5BRkQcsM1WGHQRVR34BVC_VqthZ0zYzw6Mp77zb3oqymzDgeH7ojMwa5KmoueqXI5rLV0ko4pPE',
    universityCount: '90+',
    description: 'Known for its high quality of life, welcoming culture, and post-grad work permits.'
  },
  {
    id: 'australia',
    name: 'Australia',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNz5eMYvYL0j2anO3flqTE1scGD119bi0qXXLWwEt18ummKojCpKO4A_N96WVCrSB9uQCo6Xq5n3B-MrhpYUG4w7EdLpfVQV_k8UjahZ8RTIYC1tiXeiPMvczYBrI3CAjcyG003gugQYrqkgrEjI77nfYlwuDZyKWz4XumLiC2UUixcb8W9e_WapPMZq74NsCmTEHlxRFsmvyvR0xDNNb0_AMdalqAoH9o_coDd-w3Zad67TmiDNpekQQBx5insR0XSl1Pwa-woaK7',
    universityCount: '40+',
    description: 'World-class education with a focus on innovation, set in a stunning natural environment.'
  },
  {
    id: 'germany',
    name: 'Germany',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUhleU1DMIsa8iQlMQTG3EcmmQ_FKli8pDmaVcDdyV9FfqQYfTyBXe9iNcMawk1NWK74jPog3uo1y7bxBRnw13cFBcyVfdt-WkcdHXFMNhaNk6iLA_2kF2aphzL9BxVRwXKThKVuAPr785opb04Cpg6ZCydsdYHIADMSBqTwJ2mnup-oSp3qog_QI8NIZZs6UydKnn_lODlJG5lVMJcMutB2YRTNTycRFq9H_4nH6_jXRk6jUN3b4xWfdoNAFs-s_U25piEWXo6iaf',
    universityCount: '120+',
    description: 'The hub for engineering and design with many low-tuition or free public university programs.'
  }
];

export const APPLICATION_JOURNEY: TimelineStep[] = [
  { id: '1', title: 'Applied', date: 'Nov 12, 2023', status: 'completed' },
  { id: '2', title: 'Under Review', date: 'Dec 05, 2023', status: 'completed' },
  { id: '3', title: 'Offer Received', description: 'Congratulations! Conditional offer sent.', status: 'active', icon: 'school' },
  { id: '4', title: 'Visa Pending', description: 'Awaiting documentation', status: 'pending', icon: 'pending' }
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'University of Edinburgh',
    content: 'requested your final semester English proficiency proof.',
    time: '2 hours ago',
    type: 'mail'
  },
  {
    id: '2',
    title: 'Pollock Halls',
    content: 'Housing application window is now open.',
    time: 'Yesterday',
    type: 'assignment'
  }
];
