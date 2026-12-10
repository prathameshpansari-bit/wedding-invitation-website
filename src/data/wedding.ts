export interface WeddingEventFixed {
  id: 'ganesh' | 'mehendi' | 'sangeet' | 'haldi' | 'vivah';
  date: string;
  time: string;
  venue: string;
  accentHex: string;
  surfaceHex: string;
  borderHex: string;
  featured?: boolean;
}

export const WEDDING_DETAILS = {
  shloka: '|| श्री गणेशाय नमः ||',
  coupleTitle: 'NIRMAL & DHARIYA',
  brideName: 'Nirmal',
  brideParents: ['Smt. Sangita R. Jaware', 'Shri Ravindra M. Jaware'],
  groomName: 'Dhariya',
  groomParents: ['Smt. Diptiben S. Patel', 'Shri Sanjaybhai V. Patel'],
  mainDate: 'Sunday, 17 January 2027',
  countdownTargetIso: '2027-01-17T22:00:00+05:30',
  venueName: 'J.B.R Party Plot',
  venueAddress: 'Khandosan, Tal. Visnagar, Dist. Mehsana, Gujarat, India.',
  googleMapsUrl: 'https://maps.app.goo.gl/ESPa1Y7v9Mb9NsXa8',
  closingFamily: 'The Jaware Family',
  venueIllustrationUrl: '/src/assets/images/royal_venue_courtyard_1796903685651.jpg',
} as const;

export const WEDDING_EVENTS: WeddingEventFixed[] = [
  {
    id: 'ganesh',
    date: 'Monday, 11 January 2027',
    time: '6:00 PM',
    venue: 'Chhangani Nagar, Amravati.',
    accentHex: '#B76E18',
    surfaceHex: '#FDF7EA',
    borderHex: '#E5C687',
  },
  {
    id: 'mehendi',
    date: 'Wednesday, 13 January 2027',
    time: '6:00 PM',
    venue: 'Chhangani Nagar, Amravati.',
    accentHex: '#355E3B',
    surfaceHex: '#F3F7F2',
    borderHex: '#B6CEB5',
  },
  {
    id: 'sangeet',
    date: 'Saturday, 16 January 2027',
    time: '9:00 PM',
    venue: 'J.B.R Party Plot, Khandosan, Tal. Visnagar, Dist. Mehsana, Gujarat.',
    accentHex: '#5B2C52',
    surfaceHex: '#F9F2F7',
    borderHex: '#D8B7CE',
  },
  {
    id: 'haldi',
    date: 'Sunday, 17 January 2027',
    time: '10:00 AM',
    venue: 'Mota Math Ni Vadi, Valam, Gujarat.',
    accentHex: '#B57B00',
    surfaceHex: '#FEF9E7',
    borderHex: '#EAD081',
  },
  {
    id: 'vivah',
    date: 'Sunday, 17 January 2027',
    time: '10:00 PM',
    venue: 'J.B.R Party Plot, Khandosan, Tal. Visnagar, Dist. Mehsana, Gujarat.',
    accentHex: '#6E1D2A',
    surfaceHex: '#FDF5F2',
    borderHex: '#C59B43',
    featured: true,
  },
];
