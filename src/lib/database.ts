import Dexie, { Table } from 'dexie';
import { Job, Candidate, CandidateTimeline, Note, Assessment, AssessmentResponse } from '../types';

export class TalentFlowDatabase extends Dexie {
  jobs!: Table<Job>;
  candidates!: Table<Candidate>;
  candidateTimelines!: Table<CandidateTimeline>;
  notes!: Table<Note>;
  assessments!: Table<Assessment>;
  assessmentResponses!: Table<AssessmentResponse>;

  constructor() {
    super('TalentFlowDatabase');
    this.version(1).stores({
      jobs: '++id, title, slug, status, order, createdAt',
      candidates: '++id, name, email, stage, jobId, createdAt',
      candidateTimelines: '++id, candidateId, createdAt',
      notes: '++id, candidateId, createdAt',
      assessments: '++id, jobId, createdAt',
      assessmentResponses: '++id, assessmentId, candidateId, submittedAt'
    });
  }
}

export const db = new TalentFlowDatabase();

export const initializeDatabase = async () => {
  try {
    await db.open();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
  }
};