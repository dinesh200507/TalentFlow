import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { X } from 'lucide-react';
import { Job } from '../../types';
import { useCreateJob, useUpdateJob } from '../../hooks/useJobs';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Modal } from '../ui/Modal';

interface JobFormProps {
  job?: Job | null;
  onClose: () => void;
}

const schema = yup.object({
  title: yup.string().required('Title is required'),
  slug: yup.string().required('Slug is required'),
  status: yup.string().oneOf(['active', 'archived']).required(),
  description: yup.string(),
  location: yup.string(),
  tags: yup.string()
});

type FormData = yup.InferType<typeof schema>;

export const JobForm: React.FC<JobFormProps> = ({ job, onClose }) => {
  const createJobMutation = useCreateJob();
  const updateJobMutation = useUpdateJob();

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: job?.title || '',
      slug: job?.slug || '',
      status: job?.status || 'active',
      description: job?.description || '',
      location: job?.location || '',
      tags: job?.tags.join(', ') || ''
    }
  });

  const title = watch('title');

  // Auto-generate slug from title
  React.useEffect(() => {
    if (title && !job) {
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      setValue('slug', slug);
    }
  }, [title, setValue, job]);

  const onSubmit = async (data: FormData) => {
    try {
      const jobData = {
        ...data,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(Boolean) : [],
        order: job?.order || 0
      };

      if (job) {
        await updateJobMutation.mutateAsync({ id: job.id, ...jobData });
      } else {
        await createJobMutation.mutateAsync(jobData);
      }
      
      onClose();
    } catch (error) {
      console.error('Failed to save job:', error);
    }
  };

  const isLoading = createJobMutation.isPending || updateJobMutation.isPending;

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={job ? 'Edit Job' : 'Create New Job'}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Job Title"
            {...register('title')}
            error={errors.title?.message}
            placeholder="e.g. Senior Frontend Developer"
          />
          
          <Input
            label="URL Slug"
            {...register('slug')}
            error={errors.slug?.message}
            placeholder="e.g. senior-frontend-developer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Status"
            {...register('status')}
            error={errors.status?.message}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'archived', label: 'Archived' }
            ]}
          />
          
          <Input
            label="Location"
            {...register('location')}
            error={errors.location?.message}
            placeholder="e.g. San Francisco, CA or Remote"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            {...register('description')}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe the role, responsibilities, and requirements..."
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>

        <Input
          label="Tags"
          {...register('tags')}
          error={errors.tags?.message}
          placeholder="e.g. React, TypeScript, Remote, Senior"
          help="Separate tags with commas"
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isLoading}>
            {job ? 'Update Job' : 'Create Job'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};