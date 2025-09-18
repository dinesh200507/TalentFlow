import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Assessment } from '../types';

const fetchAssessment = async (jobId: string): Promise<Assessment | null> => {
  const response = await fetch(`/api/assessments/${jobId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch assessment');
  }
  return response.json();
};

const saveAssessment = async (assessment: Omit<Assessment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Assessment> => {
  const response = await fetch(`/api/assessments/${assessment.jobId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(assessment)
  });
  if (!response.ok) {
    throw new Error('Failed to save assessment');
  }
  return response.json();
};

export const useAssessment = (jobId: string) => {
  return useQuery({
    queryKey: ['assessment', jobId],
    queryFn: () => fetchAssessment(jobId),
    enabled: !!jobId
  });
};

export const useSaveAssessment = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: saveAssessment,
    onSuccess: (savedAssessment) => {
      queryClient.setQueryData(['assessment', savedAssessment.jobId], savedAssessment);
    }
  });
};