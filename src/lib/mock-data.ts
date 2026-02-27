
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
};

export const doctors: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Arul Selvan',
    specialty: 'Neurologist',
    location: 'KG Hospital, Coimbatore',
    availability: 'Mon, Wed, Fri',
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/doc1/400/400',
    experience: '22 years'
  },
  {
    id: 'd2',
    name: 'Dr. Nirmala Chandrasekar',
    specialty: 'Pediatrician',
    location: 'PSG Hospitals, Peelamedu',
    availability: 'Tue, Thu, Sat',
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/doc2/400/400',
    experience: '15 years'
  },
  {
    id: 'd3',
    name: 'Dr. Madan Mohan',
    specialty: 'Cardiologist',
    location: 'KMCH, Avinashi Road',
    availability: 'Mon-Sat',
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/doc3/400/400',
    experience: '18 years'
  },
  {
    id: 'd4',
    name: 'Dr. Senthil Kumar',
    specialty: 'Orthopedic Surgeon',
    location: 'GKNM Hospital, Coimbatore',
    availability: 'Wed, Fri',
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/doc4/400/400',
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
    imageUrl: 'https://picsum.photos/seed/psg/800/600'
  },
  {
    id: 'h2',
    name: 'Kovai Medical Center and Hospital (KMCH)',
    location: 'Avinashi Road, Coimbatore',
    type: 'Private',
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/kmch/800/600'
  },
  {
    id: 'h3',
    name: 'KG Hospital',
    location: 'Arts College Road, Coimbatore',
    type: 'Multi-specialty',
    rating: 4.6,
    imageUrl: 'https://picsum.photos/seed/kgh/800/600'
  },
  {
    id: 'h4',
    name: 'G. Kuppuswamy Naidu Memorial Hospital (GKNM)',
    location: 'Pappanaickenpalayam, Coimbatore',
    type: 'Private',
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/gknm/800/600'
  }
];
