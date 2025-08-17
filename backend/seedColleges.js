import mongoose from 'mongoose';
import College from './models/college.js';

const colleges = [
  {
    name: 'Indian Institute of Technology Bombay',
    location: 'Mumbai',
    courses: [],
    photo: '/images/IIT-Bombay.webp',
    url: 'https://example.com/college-1',
    nirfRank: 3,
    type: 'IIT',
  },
  {
    name: 'National Institute of Technology Trichy',
    location: 'Tiruchirappalli',
    courses: [],
    photo: '/images/NIT-Trichy.webp',
    url: 'https://example.com/college-2',
    nirfRank: 8,
    type: 'NIT',
  },
  {
    name: 'Birla Institute of Technology and Science Pilani',
    location: 'Pilani',
    courses: [],
    photo: '/images/BITS-Pilani.webp',
    url: 'https://example.com/college-3',
    nirfRank: 25,
    type: 'BITS',
  },
  {
    name: 'Indian Institute of Information Technology Allahabad',
    location: 'Allahabad',
    courses: [],
    photo: '/images/IIIT-Allahabad.webp',
    url: 'https://example.com/college-4',
    nirfRank: 40,
    type: 'IIIT',
  },
  {
    name: 'National Institute of Technology Surathkal',
    location: 'Surathkal',
    courses: [],
    photo: '/images/NIT-Karnataka.webp',
    url: 'https://example.com/college-5',
    nirfRank: 10,
    type: 'NIT',
  },
  {
    name: 'Indian Institute of Technology Delhi',
    location: 'New Delhi',
    courses: [],
    photo: '/images/IIT-Delhi.webp',
    url: 'https://example.com/college-6',
    nirfRank: 2,
    type: 'IIT',
  },
  {
    name: 'Birla Institute of Technology and Science Goa',
    location: 'Goa',
    courses: [],
    photo: '/images/BITS-Goa.webp',
    url: 'https://example.com/college-7',
    nirfRank: 30,
    type: 'BITS',
  },
  {
    name: 'Indian Institute of Information Technology Hyderabad',
    location: 'Hyderabad',
    courses: [],
    photo: '/images/IIIT-Hyderbad.webp',
    url: 'https://example.com/college-8',
    nirfRank: 55,
    type: 'IIIT',
  },
  {
    name: 'National Institute of Technology Warangal',
    location: 'Warangal',
    courses: [],
    photo: '/images/NIT-WARANGAL.webp',
    url: 'https://example.com/college-9',
    nirfRank: 21,
    type: 'NIT',
  },
  {
    name: 'Indian Institute of Technology Madras',
    location: 'Chennai',
    courses: [],
    photo: '/images/IIT-Madras.webp',
    url: 'https://example.com/college-10',
    nirfRank: 1,
    type: 'IIT',
  },
];

async function seed() {
  await mongoose.connect('mongodb+srv://mokshil55:aabb@clg-data.ct6wbnc.mongodb.net/?retryWrites=true&w=majority&appName=clg-data');
  await College.deleteMany({}); // Clear existing data
  await College.insertMany(colleges);
  console.log('Database seeded!');
  await mongoose.disconnect();
}

seed(); 