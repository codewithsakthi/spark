import { Student, EventType, EventStatus, AchievementType } from './types';

export const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    registerNumber: '258002',
    name: 'N.Nazika Taj',
    photoUrl: 'https://picsum.photos/200/200?random=101',
    batch: '2025-2027',
    attendance: 94,
    gpa: 9.2,
    email: 'nazika.taj@vista.edu',
    phone: '+91 98765 43210',
    academicTrend: [
      { testName: 'Test 1', score: 88, classAverage: 78 },
      { testName: 'Test 2', score: 92, classAverage: 76 },
      { testName: 'Model', score: 95, classAverage: 80 },
    ],
    skills: [
      { subject: 'Coding', A: 92, B: 70, fullMark: 100 },
      { subject: 'Theory', A: 95, B: 85, fullMark: 100 },
      { subject: 'Practical', A: 88, B: 75, fullMark: 100 },
      { subject: 'Soft Skills', A: 85, B: 80, fullMark: 100 },
    ],
    events: [
      { id: 'e1', name: 'Paper Presentation', date: '2024-03-15', type: EventType.INTERNAL, status: EventStatus.WINNER }
    ],
    achievements: [
      { id: 'a1', title: 'Academic Excellence', category: AchievementType.HONOR, issuer: 'College', date: '2024-04-01' }
    ],
    personalDetails: {
      dob: '2002-05-15',
      bloodGroup: 'O+',
      admissionCategory: 'Counselling',
      scholarship: true,
      address: {
        street: '12, Main St',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zip: '600001'
      },
      guardian: {
        name: 'Parent',
        relation: 'Father',
        phone: '+91 99999 00001'
      },
      emergencyContact: '+91 99999 00001',
      socials: {
        linkedin: 'linkedin.com/in/nazika'
      }
    }
  },
  {
    id: '2',
    registerNumber: '258326',
    name: 'S.Dharani',
    photoUrl: 'https://picsum.photos/200/200?random=102',
    batch: '2025-2027',
    attendance: 88,
    gpa: 8.5,
    email: 'dharani.s@vista.edu',
    phone: '+91 98765 43211',
    academicTrend: [
      { testName: 'Test 1', score: 75, classAverage: 78 },
      { testName: 'Test 2', score: 82, classAverage: 76 },
      { testName: 'Model', score: 85, classAverage: 80 },
    ],
    skills: [
      { subject: 'Coding', A: 80, B: 70, fullMark: 100 },
      { subject: 'Theory', A: 85, B: 85, fullMark: 100 },
      { subject: 'Practical', A: 90, B: 75, fullMark: 100 },
      { subject: 'Soft Skills', A: 75, B: 80, fullMark: 100 },
    ],
    events: [
      { id: 'e2', name: 'Code Debugging', date: '2024-02-10', type: EventType.INTERNAL, status: EventStatus.PARTICIPANT }
    ],
    achievements: [],
    personalDetails: {
      dob: '2002-08-20',
      bloodGroup: 'B+',
      admissionCategory: 'Management',
      scholarship: false,
      address: {
        street: '45, Lake Rd',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zip: '600002'
      },
      guardian: {
        name: 'Parent',
        relation: 'Mother',
        phone: '+91 99999 00002'
      },
      emergencyContact: '+91 99999 00002',
      socials: {}
    }
  },
  {
    id: '3',
    registerNumber: '258313',
    name: 'K.Suvetha',
    photoUrl: 'https://picsum.photos/200/200?random=103',
    batch: '2025-2027',
    attendance: 96,
    gpa: 9.5,
    email: 'suvetha.k@vista.edu',
    phone: '+91 98765 43212',
    academicTrend: [
      { testName: 'Test 1', score: 92, classAverage: 78 },
      { testName: 'Test 2', score: 96, classAverage: 76 },
      { testName: 'Model', score: 98, classAverage: 80 },
    ],
    skills: [
      { subject: 'Coding', A: 98, B: 70, fullMark: 100 },
      { subject: 'Theory', A: 92, B: 85, fullMark: 100 },
      { subject: 'Practical', A: 95, B: 75, fullMark: 100 },
      { subject: 'Soft Skills', A: 88, B: 80, fullMark: 100 },
    ],
    events: [
      { id: 'e3', name: 'Hackathon', date: '2024-01-20', type: EventType.EXTERNAL, status: EventStatus.WINNER },
      { id: 'e4', name: 'Quiz', date: '2024-02-15', type: EventType.INTERNAL, status: EventStatus.WINNER }
    ],
    achievements: [
      { id: 'a2', title: 'Best Coder', category: AchievementType.CERTIFICATION, issuer: 'HackerRank', date: '2023-11-10' }
    ],
    personalDetails: {
      dob: '2002-01-10',
      bloodGroup: 'A+',
      admissionCategory: 'Counselling',
      scholarship: true,
      address: {
        street: '88, Park Ave',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zip: '600003'
      },
      guardian: {
        name: 'Parent',
        relation: 'Father',
        phone: '+91 99999 00003'
      },
      emergencyContact: '+91 99999 00003',
      socials: {
        github: 'github.com/suvetha'
      }
    }
  },
  {
    id: '4',
    registerNumber: '258005',
    name: 'R. Monisha',
    photoUrl: 'https://picsum.photos/200/200?random=104',
    batch: '2025-2027',
    attendance: 72,
    gpa: 7.8,
    email: 'monisha.r@vista.edu',
    phone: '+91 98765 43213',
    academicTrend: [
      { testName: 'Test 1', score: 70, classAverage: 78 },
      { testName: 'Test 2', score: 75, classAverage: 76 },
      { testName: 'Model', score: 78, classAverage: 80 },
    ],
    skills: [
      { subject: 'Coding', A: 75, B: 70, fullMark: 100 },
      { subject: 'Theory', A: 78, B: 85, fullMark: 100 },
      { subject: 'Practical', A: 80, B: 75, fullMark: 100 },
      { subject: 'Soft Skills', A: 90, B: 80, fullMark: 100 },
    ],
    events: [
      { id: 'e5', name: 'Debate', date: '2024-03-05', type: EventType.INTERNAL, status: EventStatus.RUNNER_UP }
    ],
    achievements: [],
    personalDetails: {
      dob: '2002-11-05',
      bloodGroup: 'O-',
      admissionCategory: 'Management',
      scholarship: false,
      address: {
        street: '10, River View',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zip: '600004'
      },
      guardian: {
        name: 'Parent',
        relation: 'Mother',
        phone: '+91 99999 00004'
      },
      emergencyContact: '+91 99999 00004',
      socials: {}
    }
  },
  {
    id: '5',
    registerNumber: '258324',
    name: 'K.Vivekasrilalshmi',
    photoUrl: 'https://picsum.photos/200/200?random=105',
    batch: '2025-2027',
    attendance: 91,
    gpa: 8.9,
    email: 'viveka.k@vista.edu',
    phone: '+91 98765 43214',
    academicTrend: [
      { testName: 'Test 1', score: 85, classAverage: 78 },
      { testName: 'Test 2', score: 88, classAverage: 76 },
      { testName: 'Model', score: 90, classAverage: 80 },
    ],
    skills: [
      { subject: 'Coding', A: 88, B: 70, fullMark: 100 },
      { subject: 'Theory', A: 90, B: 85, fullMark: 100 },
      { subject: 'Practical', A: 85, B: 75, fullMark: 100 },
      { subject: 'Soft Skills', A: 85, B: 80, fullMark: 100 },
    ],
    events: [
      { id: 'e6', name: 'Workshop on AI', date: '2024-02-28', type: EventType.INTERNAL, status: EventStatus.PARTICIPANT }
    ],
    achievements: [
       { id: 'a3', title: 'Class Rep', category: AchievementType.LEADERSHIP, issuer: 'Department', date: '2023-08-01' }
    ],
    personalDetails: {
      dob: '2002-03-25',
      bloodGroup: 'AB+',
      admissionCategory: 'Counselling',
      scholarship: true,
      address: {
        street: '22, Hill Top',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zip: '600005'
      },
      guardian: {
        name: 'Parent',
        relation: 'Father',
        phone: '+91 99999 00005'
      },
      emergencyContact: '+91 99999 00005',
      socials: {
        linkedin: 'linkedin.com/in/viveka'
      }
    }
  },
  {
    id: '6',
    registerNumber: '258312',
    name: 'Sakthivel',
    photoUrl: 'https://picsum.photos/200/200?random=106',
    batch: '2025-2027',
    attendance: 82,
    gpa: 8.1,
    email: 'sakthivel@vista.edu',
    phone: '+91 98765 43215',
    academicTrend: [
      { testName: 'Test 1', score: 78, classAverage: 78 },
      { testName: 'Test 2', score: 80, classAverage: 76 },
      { testName: 'Model', score: 84, classAverage: 80 },
    ],
    skills: [
      { subject: 'Coding', A: 78, B: 70, fullMark: 100 },
      { subject: 'Theory', A: 75, B: 85, fullMark: 100 },
      { subject: 'Practical', A: 92, B: 75, fullMark: 100 },
      { subject: 'Soft Skills', A: 70, B: 80, fullMark: 100 },
    ],
    events: [
      { id: 'e7', name: 'Sports Meet', date: '2024-01-25', type: EventType.INTERNAL, status: EventStatus.WINNER },
      { id: 'e8', name: 'Tech Symposium', date: '2024-03-10', type: EventType.EXTERNAL, status: EventStatus.PARTICIPANT }
    ],
    achievements: [
        { id: 'a4', title: 'Best Athlete', category: AchievementType.HONOR, issuer: 'Sports Dept', date: '2024-01-25' }
    ],
    personalDetails: {
      dob: '2001-12-12',
      bloodGroup: 'B-',
      admissionCategory: 'Management',
      scholarship: false,
      address: {
        street: '55, Beach Rd',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zip: '600006'
      },
      guardian: {
        name: 'Parent',
        relation: 'Father',
        phone: '+91 99999 00006'
      },
      emergencyContact: '+91 99999 00006',
      socials: {}
    }
  },
  {
    id: '7',
    registerNumber: '258316',
    name: 'Nandha Siva',
    photoUrl: 'https://picsum.photos/200/200?random=107',
    batch: '2025-2027',
    attendance: 89,
    gpa: 8.7,
    email: 'nandha.siva@vista.edu',
    phone: '+91 98765 43216',
    academicTrend: [
      { testName: 'Test 1', score: 82, classAverage: 78 },
      { testName: 'Test 2', score: 86, classAverage: 76 },
      { testName: 'Model', score: 88, classAverage: 80 },
    ],
    skills: [
      { subject: 'Coding', A: 85, B: 70, fullMark: 100 },
      { subject: 'Theory', A: 82, B: 85, fullMark: 100 },
      { subject: 'Practical', A: 88, B: 75, fullMark: 100 },
      { subject: 'Soft Skills', A: 90, B: 80, fullMark: 100 },
    ],
    events: [
        { id: 'e9', name: 'Photography Contest', date: '2024-02-20', type: EventType.INTERNAL, status: EventStatus.RUNNER_UP }
    ],
    achievements: [],
    personalDetails: {
      dob: '2002-06-30',
      bloodGroup: 'A-',
      admissionCategory: 'Counselling',
      scholarship: false,
      address: {
        street: '77, Temple St',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zip: '600007'
      },
      guardian: {
        name: 'Parent',
        relation: 'Father',
        phone: '+91 99999 00007'
      },
      emergencyContact: '+91 99999 00007',
      socials: {
        instagram: 'instagram.com/nandha'
      }
    }
  }
];