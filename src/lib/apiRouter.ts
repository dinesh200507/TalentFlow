import { db } from './database';
import { seedData } from './seedData';
import { Job, Candidate, Assessment, AssessmentResponse, PaginatedResponse } from '../types';

const randomDelay = () => new Promise((r) => setTimeout(r, 200 + Math.random() * 1000));
const shouldFail = (rate = 0.08) => Math.random() < rate;

async function ensureSeeded() {
  const jobsCount = await db.jobs.count();
  if (jobsCount === 0) {
    await seedData();
  }
}

function paginate<T>(items: T[], page = 1, pageSize = 20): PaginatedResponse<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return { data: items.slice(start, end), total, page, pageSize, totalPages };
}

function json(data: any, init?: ResponseInit) {
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
}

export function installFetchMock() {
  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
    const method = (init?.method || 'GET').toUpperCase();

    if (!url.startsWith('/api/')) {
      return originalFetch(input as any, init);
    }

    try {
      await ensureSeeded();
      await randomDelay();

      const u = new URL(url, window.location.origin);
      const path = u.pathname.replace('/api', '');

      // Jobs
      if (path === '/jobs' && method === 'GET') {
        const search = u.searchParams.get('search')?.toLowerCase() || '';
        const status = u.searchParams.get('status') || '';
        const page = parseInt(u.searchParams.get('page') || '1', 10);
        const pageSize = parseInt(u.searchParams.get('pageSize') || '20', 10);
        const sort = u.searchParams.get('sort') || 'order';

        let jobs = await db.jobs.toArray();
        if (search) jobs = jobs.filter(j => j.title.toLowerCase().includes(search));
        if (status) jobs = jobs.filter(j => j.status === status);
        if (sort === 'order') jobs.sort((a, b) => a.order - b.order);
        if (sort === 'title') jobs.sort((a, b) => a.title.localeCompare(b.title));
        return json(paginate(jobs, page, pageSize));
      }

      if (path === '/jobs' && method === 'POST') {
        if (shouldFail(0.1)) return json({ message: 'Random failure' }, { status: 500 });
        const body = init?.body ? JSON.parse(init.body as string) : {};
        const now = new Date();
        const job: Job = {
          id: crypto.randomUUID(),
          title: body.title,
          slug: body.slug,
          status: body.status || 'active',
          tags: body.tags || [],
          order: body.order ?? (await db.jobs.count()) + 1,
          description: body.description,
          location: body.location,
          createdAt: now,
          updatedAt: now,
        };
        // Unique slug validation
        const existing = await db.jobs.where('slug').equals(job.slug).first();
        if (existing) return json({ message: 'Slug must be unique' }, { status: 409 });
        await db.jobs.add(job);
        return json(job, { status: 201 });
      }

      if (path.startsWith('/jobs/') && method === 'PATCH') {
        const id = path.split('/')[2];
        const body = init?.body ? JSON.parse(init.body as string) : {};
        const job = await db.jobs.get(id);
        if (!job) return json({ message: 'Not found' }, { status: 404 });
        const updated: Job = { ...job, ...body, updatedAt: new Date() };
        if (body.slug && body.slug !== job.slug) {
          const existing = await db.jobs.where('slug').equals(body.slug).first();
          if (existing) return json({ message: 'Slug must be unique' }, { status: 409 });
        }
        await db.jobs.put(updated);
        return json(updated);
      }

      if (path === '/jobs/reorder' && method === 'PATCH') {
        const body = init?.body ? JSON.parse(init.body as string) : {};
        if (shouldFail(0.1)) return json({ message: 'Reorder failed' }, { status: 500 });
        // Simple reorder by swapping orders
        const from = await db.jobs.where('order').equals(body.fromOrder).first();
        const to = await db.jobs.where('order').equals(body.toOrder).first();
        if (!from || !to) return json({ message: 'Invalid order values' }, { status: 400 });
        await db.transaction('rw', db.jobs, async () => {
          await db.jobs.update(from.id, { order: body.toOrder });
          await db.jobs.update(to.id, { order: body.fromOrder });
        });
        return json({ ok: true });
      }

      // Candidates
      if (path === '/candidates' && method === 'GET') {
        const search = u.searchParams.get('search')?.toLowerCase() || '';
        const stage = u.searchParams.get('stage') || '';
        const page = parseInt(u.searchParams.get('page') || '1', 10);
        const pageSize = parseInt(u.searchParams.get('pageSize') || '50', 10);
        let candidates = await db.candidates.toArray();
        if (search) candidates = candidates.filter(c => c.name.toLowerCase().includes(search) || c.email.toLowerCase().includes(search));
        if (stage) candidates = candidates.filter(c => c.stage === stage);
        candidates.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        return json(paginate(candidates, page, pageSize));
      }

      if (path.startsWith('/candidates/') && !path.endsWith('/timeline') && method === 'GET') {
        const id = path.split('/')[2];
        const candidate = await db.candidates.get(id);
        if (!candidate) return json({ message: 'Not found' }, { status: 404 });
        return json(candidate);
      }

      if (path.startsWith('/candidates/') && method === 'PATCH') {
        if (shouldFail(0.08)) return json({ message: 'Update failed' }, { status: 500 });
        const id = path.split('/')[2];
        const body = init?.body ? JSON.parse(init.body as string) : {};
        const candidate = await db.candidates.get(id);
        if (!candidate) return json({ message: 'Not found' }, { status: 404 });
        const updated: Candidate = { ...candidate, ...body, updatedAt: new Date() };
        await db.candidates.put(updated);
        return json(updated);
      }

      if (path.endsWith('/timeline') && method === 'GET') {
        const id = path.split('/')[2];
        const items = await db.candidateTimelines.where('candidateId').equals(id).toArray();
        items.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        return json(items);
      }

      // Assessments
      if (path.startsWith('/assessments/') && method === 'GET' && !path.endsWith('/submit')) {
        const jobId = path.split('/')[2];
        const assessment = await db.assessments.where('jobId').equals(jobId).first();
        return json(assessment || null);
      }

      if (path.startsWith('/assessments/') && method === 'PUT') {
        if (shouldFail(0.08)) return json({ message: 'Save failed' }, { status: 500 });
        const jobId = path.split('/')[2];
        const payload = init?.body ? JSON.parse(init.body as string) : {};
        const now = new Date();
        const existing = await db.assessments.where('jobId').equals(jobId).first();
        const toSave: Assessment = existing
          ? { ...existing, ...payload, updatedAt: now }
          : { id: crypto.randomUUID(), createdAt: now, updatedAt: now, ...payload, jobId };
        await db.assessments.put(toSave);
        return json(toSave);
      }

      if (path.endsWith('/submit') && method === 'POST') {
        if (shouldFail(0.08)) return json({ message: 'Submit failed' }, { status: 500 });
        const jobId = path.split('/')[2];
        const body = init?.body ? JSON.parse(init.body as string) : {};
        const assessment = await db.assessments.where('jobId').equals(jobId).first();
        if (!assessment) return json({ message: 'Assessment not found' }, { status: 404 });
        const response: AssessmentResponse = {
          id: crypto.randomUUID(),
          assessmentId: assessment.id,
          candidateId: body.candidateId,
          answers: body.answers || {},
          submittedAt: new Date(),
          score: body.score,
        };
        await db.assessmentResponses.add(response);
        return json(response, { status: 201 });
      }

      return json({ message: 'Not found' }, { status: 404 });
    } catch (e) {
      console.error('Mock API error', e);
      return json({ message: 'Internal error' }, { status: 500 });
    }
  };
}










