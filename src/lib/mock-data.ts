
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
    name: 'Dr. Sarah Mitchell',
    specialty: 'Cardiologist',
    location: 'Downtown Medical Center',
    availability: 'Mon, Wed, Fri',
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/doc1/400/400',
    experience: '12 years'
  },
  {
    id: 'd2',
    name: 'Dr. James Wilson',
    specialty: 'Dermatologist',
    location: 'Westside Health Plaza',
    availability: 'Tue, Thu',
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/doc2/400/400',
    experience: '8 years'
  },
  {
    id: 'd3',
    name: 'Dr. Elena Rodriguez',
    specialty: 'Neurologist',
    location: 'Central General Hospital',
    availability: 'Mon-Fri',
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/doc3/400/400',
    experience: '15 years'
  },
  {
    id: 'd4',
    name: 'Dr. Michael Chen',
    specialty: 'Pediatrician',
    location: 'Sunnyvale Children\'s Clinic',
    availability: 'Wed, Sat',
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/doc4/400/400',
    experience: '10 years'
  }
];

export const hospitals: Hospital[] = [
  {
    id: 'h1',
    name: 'Central General Hospital',
    location: '123 Health Blvd, Metro City',
    type: 'Public',
    rating: 4.5,
    imageUrl: 'https://picsum.photos/seed/hosp1/800/600'
  },
  {
    id: 'h2',
    name: 'St. Mary\'s Medical Center',
    location: '456 Wellness Ave, North District',
    type: 'Private',
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/hosp2/800/600'
  }
];
