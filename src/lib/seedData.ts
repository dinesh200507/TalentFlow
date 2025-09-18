import { Job, Candidate, Assessment, CandidateTimeline } from '../types';
import { db } from './database';

const jobTitles = [
  'Senior Frontend Developer', 'Backend Engineer', 'Full Stack Developer',
  'DevOps Engineer', 'Product Manager', 'UX/UI Designer', 'Data Scientist',
  'QA Engineer', 'Mobile Developer', 'Security Engineer', 'Marketing Manager',
  'Sales Representative', 'Customer Success Manager', 'Technical Writer',
  'Business Analyst', 'Project Manager', 'HR Generalist', 'Finance Analyst',
  'Operations Manager', 'Content Creator', 'Social Media Manager',
  'Graphic Designer', 'SEO Specialist', 'Software Architect', 'System Admin'
];

const tags = [
  'React', 'TypeScript', 'Node.js', 'Python', 'Java', 'AWS', 'Docker',
  'Kubernetes', 'GraphQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Remote',
  'Senior', 'Junior', 'Lead', 'Manager', 'Full-time', 'Part-time', 'Contract'
];

const locations = [
  'New York, NY', 'San Francisco, CA', 'Seattle, WA', 'Austin, TX',
  'Boston, MA', 'Chicago, IL', 'Los Angeles, CA', 'Denver, CO',
  'Atlanta, GA', 'Miami, FL', 'Remote', 'Hybrid'
];

const stages = ['applied', 'screen', 'tech', 'offer', 'hired', 'rejected'] as const;

const firstNames = [
  'Alice', 'Bob', 'Charlie', 'Diana', 'Edward', 'Fiona', 'George', 'Hannah',
  'Ivan', 'Julia', 'Kevin', 'Laura', 'Michael', 'Nancy', 'Oliver', 'Patricia',
  'Quinn', 'Rachel', 'Steven', 'Tina', 'Ulrich', 'Victoria', 'William', 'Xara',
  'Yusuf', 'Zoe', 'Alex', 'Blake', 'Casey', 'Drew', 'Emery', 'Finley'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker'
];

const getRandomItem = <T>(array: T[]): T => 
  array[Math.floor(Math.random() * array.length)];

const getRandomItems = <T>(array: T[], count: number): T[] => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const generateJob = (index: number): Job => ({
  id: crypto.randomUUID(),
  title: jobTitles[index % jobTitles.length],
  slug: jobTitles[index % jobTitles.length].toLowerCase().replace(/[^a-z0-9]/g, '-'),
  status: Math.random() > 0.2 ? 'active' : 'archived',
  tags: getRandomItems(tags, Math.floor(Math.random() * 4) + 1),
  order: index + 1,
  description: `Join our team as a ${jobTitles[index % jobTitles.length]}. We're looking for someone passionate about technology and innovation.`,
  location: getRandomItem(locations),
  createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000), // Random date within last 90 days
  updatedAt: new Date()
});

const generateCandidate = (jobIds: string[]): Candidate => {
  const firstName = getRandomItem(firstNames);
  const lastName = getRandomItem(lastNames);
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`;
  
  return {
    id: crypto.randomUUID(),
    name: `${firstName} ${lastName}`,
    email,
    stage: getRandomItem(stages),
    jobId: getRandomItem(jobIds),
    avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=150&h=150&fit=crop&crop=face`,
    phone: `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
    createdAt: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000), // Random date within last 60 days
    updatedAt: new Date()
  };
};

const generateAssessment = (jobId: string, title: string): Assessment => ({
  id: crypto.randomUUID(),
  jobId,
  title: `${title} Assessment`,
  description: `Technical assessment for ${title} position`,
  sections: [
    {
      id: crypto.randomUUID(),
      title: 'Technical Skills',
      description: 'Assess your technical knowledge and experience',
      questions: [
        {
          id: crypto.randomUUID(),
          type: 'single-choice',
          title: 'How many years of experience do you have?',
          required: true,
          options: ['0-1 years', '2-3 years', '4-5 years', '6+ years']
        },
        {
          id: crypto.randomUUID(),
          type: 'multi-choice',
          title: 'Which technologies are you proficient in?',
          required: true,
          options: ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'AWS']
        },
        {
          id: crypto.randomUUID(),
          type: 'short-text',
          title: 'What is your current job title?',
          required: true,
          validation: { maxLength: 100 }
        },
        {
          id: crypto.randomUUID(),
          type: 'long-text',
          title: 'Describe your most challenging project',
          required: true,
          validation: { maxLength: 1000 }
        }
      ]
    },
    {
      id: crypto.randomUUID(),
      title: 'Problem Solving',
      questions: [
        {
          id: crypto.randomUUID(),
          type: 'long-text',
          title: 'How would you approach debugging a complex issue?',
          required: true,
          validation: { maxLength: 500 }
        },
        {
          id: crypto.randomUUID(),
          type: 'numeric',
          title: 'Rate your problem-solving skills (1-10)',
          required: true,
          validation: { min: 1, max: 10 }
        },
        {
          id: crypto.randomUUID(),
          type: 'single-choice',
          title: 'Do you have leadership experience?',
          required: true,
          options: ['Yes', 'No']
        },
        {
          id: crypto.randomUUID(),
          type: 'short-text',
          title: 'If yes, describe your leadership style',
          required: false,
          conditionalLogic: {
            dependsOn: crypto.randomUUID(), // This would reference the previous question
            condition: 'equals',
            value: 'Yes'
          },
          validation: { maxLength: 200 }
        }
      ]
    },
    {
      id: crypto.randomUUID(),
      title: 'Additional Information',
      questions: [
        {
          id: crypto.randomUUID(),
          type: 'file-upload',
          title: 'Upload your portfolio or code samples',
          required: false
        },
        {
          id: crypto.randomUUID(),
          type: 'long-text',
          title: 'Why are you interested in this position?',
          required: true,
          validation: { maxLength: 800 }
        }
      ]
    }
  ],
  createdAt: new Date(),
  updatedAt: new Date()
});

export const seedData = async () => {
  try {
    console.log('Starting data seeding...');

    // Generate jobs
    const jobs = Array.from({ length: 25 }, (_, i) => generateJob(i));
    await db.jobs.bulkAdd(jobs);
    console.log('Seeded 25 jobs');

    // Generate candidates
    const jobIds = jobs.map(job => job.id);
    const candidates = Array.from({ length: 1000 }, () => generateCandidate(jobIds));
    await db.candidates.bulkAdd(candidates);
    console.log('Seeded 1000 candidates');

    // Generate timeline entries for some candidates
    const timelineEntries: CandidateTimeline[] = [];
    for (let i = 0; i < 200; i++) {
      const candidate = getRandomItem(candidates);
      timelineEntries.push({
        id: crypto.randomUUID(),
        candidateId: candidate.id,
        action: `Application submitted for ${getRandomItem(jobs).title}`,
        stage: candidate.stage,
        createdBy: 'System',
        createdAt: new Date(candidate.createdAt.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000)
      });
    }
    await db.candidateTimelines.bulkAdd(timelineEntries);
    console.log('Seeded candidate timeline entries');

    // Generate assessments for first 3 active jobs
    const activeJobs = jobs.filter(job => job.status === 'active').slice(0, 3);
    const assessments = activeJobs.map(job => generateAssessment(job.id, job.title));
    await db.assessments.bulkAdd(assessments);
    console.log('Seeded 3 assessments');

    console.log('Data seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};