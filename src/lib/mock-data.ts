
export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  location: string;
  availability: string;
  rating: number;
  imageUrl: string;
  experience: string;
};

export type Hospital = {
  id: string;
  name: string;
  location: string;
  type: string;
  rating: number;
  imageUrl: string;
  description: string;
};

export const doctors: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Arul Selvan',
    specialty: 'Neurologist',
    location: 'KG Hospital, Coimbatore',
    availability: 'Mon, Wed, Fri',
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/dr_arul/400/400',
    experience: '22 years'
  },
  {
    id: 'd2',
    name: 'Dr. Nirmala Chandrasekar',
    specialty: 'Pediatrician',
    location: 'PSG Hospitals, Peelamedu',
    availability: 'Tue, Thu, Sat',
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/dr_nirmala/400/400',
    experience: '15 years'
  },
  {
    id: 'd3',
    name: 'Dr. Madan Mohan',
    specialty: 'Cardiologist',
    location: 'KMCH, Avinashi Road',
    availability: 'Mon-Sat',
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/dr_madan/400/400',
    experience: '18 years'
  },
  {
    id: 'd4',
    name: 'Dr. Senthil Kumar',
    specialty: 'Orthopedic Surgeon',
    location: 'GKNM Hospital, Coimbatore',
    availability: 'Wed, Fri',
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/dr_senthil/400/400',
    experience: '12 years'
  }
];

export const hospitals: Hospital[] = [
  {
    id: 'h1',
    name: 'PSG Hospitals',
    location: 'Avinashi Road, Peelamedu, Coimbatore',
    type: 'Multi-specialty',
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/psg_hospital/1200/800',
    description: 'A leading 1800-bed teaching hospital providing affordable multi-specialty care since 1989.'
  },
  {
    id: 'h2',
    name: 'Kovai Medical Center and Hospital (KMCH)',
    location: 'Avinashi Road, Coimbatore',
    type: 'Private Tertiary Care',
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/kmch_hospital/1200/800',
    description: 'Known for multi-organ transplants and high-end diagnostic technology on the city arterial road.'
  },
  {
    id: 'h3',
    name: 'KG Hospital',
    location: 'Arts College Road, Coimbatore',
    type: 'Multi-specialty',
    rating: 4.6,
    imageUrl: 'https://picsum.photos/seed/kg_hospital/1200/800',
    description: 'A pioneer in cardiac care and emergency medicine in the heart of Coimbatore.'
  },
  {
    id: 'h4',
    name: 'G. Kuppuswamy Naidu Memorial Hospital (GKNM)',
    location: 'Pappanaickenpalayam, Coimbatore',
    type: 'Private Non-profit',
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/gknm_hospital/1200/800',
    description: 'Specializes in world-class cardiology, pediatrics, and oncology with a patient-first mission.'
  }
];
