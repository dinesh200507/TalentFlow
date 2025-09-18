import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Job, PaginationParams, PaginatedResponse } from '../types';

const fetchJobs = async (params: PaginationParams): Promise<PaginatedResponse<Job>> => {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set('page', params.page.toString());
  if (params.pageSize) searchParams.set('pageSize', params.pageSize.toString());
  if (params.search) searchParams.set('search', params.search);
  if (params.status) searchParams.set('status', params.status);
  if (params.sort) searchParams.set('sort', params.sort);

  const response = await fetch(`/api/jobs?${searchParams}`);
  if (!response.ok) {
    throw new Error('Failed to fetch jobs');
  }
  return response.json();
};

const createJob = async (job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>): Promise<Job> => {
  const response = await fetch('/api/jobs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(job)
  });
  if (!response.ok) {
    throw new Error('Failed to create job');
  }
  return response.json();
};

const updateJob = async ({ id, ...job }: Partial<Job> & { id: string }): Promise<Job> => {
  const response = await fetch(`/api/jobs/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(job)
  });
  if (!response.ok) {
    throw new Error('Failed to update job');
  }
  return response.json();
};

const reorderJobs = async ({ fromOrder, toOrder }: { fromOrder: number; toOrder: number }) => {
  const response = await fetch(`/api/jobs/reorder`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fromOrder, toOrder })
  });
  if (!response.ok) {
    throw new Error('Failed to reorder jobs');
  }
  return response.json();
};

export const useJobs = (params: PaginationParams = {}) => {
  return useQuery({
    queryKey: ['jobs', params],
    queryFn: () => fetchJobs(params)
  });
};

export const useCreateJob = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    }
  });
};

export const useUpdateJob = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    }
  });
};

export const useReorderJobs = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: reorderJobs,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
    onError: (error) => {
      console.error('Failed to reorder jobs:', error);
      // The UI should handle rollback via optimistic updates
    }
  });
};