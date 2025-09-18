import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Candidate, CandidateTimeline, PaginationParams, PaginatedResponse } from '../types';

const fetchCandidates = async (params: PaginationParams): Promise<PaginatedResponse<Candidate>> => {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set('page', params.page.toString());
  if (params.pageSize) searchParams.set('pageSize', params.pageSize.toString());
  if (params.search) searchParams.set('search', params.search);
  if (params.stage) searchParams.set('stage', params.stage);

  const response = await fetch(`/api/candidates?${searchParams}`);
  if (!response.ok) {
    throw new Error('Failed to fetch candidates');
  }
  return response.json();
};

const fetchCandidate = async (id: string): Promise<Candidate> => {
  const response = await fetch(`/api/candidates/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch candidate');
  }
  return response.json();
};

const fetchCandidateTimeline = async (id: string): Promise<CandidateTimeline[]> => {
  const response = await fetch(`/api/candidates/${id}/timeline`);
  if (!response.ok) {
    throw new Error('Failed to fetch candidate timeline');
  }
  return response.json();
};

const updateCandidate = async ({ id, ...candidate }: Partial<Candidate> & { id: string }): Promise<Candidate> => {
  const response = await fetch(`/api/candidates/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(candidate)
  });
  if (!response.ok) {
    throw new Error('Failed to update candidate');
  }
  return response.json();
};

export const useCandidates = (params: PaginationParams = {}) => {
  return useQuery({
    queryKey: ['candidates', params],
    queryFn: () => fetchCandidates(params)
  });
};

export const useCandidate = (id: string) => {
  return useQuery({
    queryKey: ['candidate', id],
    queryFn: () => fetchCandidate(id),
    enabled: !!id
  });
};

export const useCandidateTimeline = (id: string) => {
  return useQuery({
    queryKey: ['candidateTimeline', id],
    queryFn: () => fetchCandidateTimeline(id),
    enabled: !!id
  });
};

export const useUpdateCandidate = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateCandidate,
    onSuccess: (updatedCandidate) => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      queryClient.setQueryData(['candidate', updatedCandidate.id], updatedCandidate);
      queryClient.invalidateQueries({ queryKey: ['candidateTimeline', updatedCandidate.id] });
    }
  });
};