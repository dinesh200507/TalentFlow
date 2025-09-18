import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, MapPin, Calendar, Archive, ArchiveRestore, Edit, ExternalLink, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Job } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { format } from 'date-fns';

interface SortableJobCardProps {
  job: Job;
  onEdit: (job: Job) => void;
  onArchive: (job: Job) => void;
  isUpdating: boolean;
  candidateCount?: number;
}

export const SortableJobCard: React.FC<SortableJobCardProps> = ({
  job,
  onEdit,
  onArchive,
  isUpdating,
  candidateCount = 0
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: job.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`group hover:shadow-large transition-all duration-300 ${
        isDragging ? 'opacity-50 scale-95' : 'hover:-translate-y-1'
      }`}
      hover
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab hover:cursor-grabbing text-secondary-400 hover:text-secondary-600 mt-1 transition-colors"
          >
            <GripVertical className="w-5 h-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3 mb-3">
              <Link
                to={`/jobs/${job.id}`}
                className="text-xl font-bold text-secondary-900 hover:text-primary-600 transition-colors group-hover:scale-105"
              >
                {job.title}
              </Link>
              <Badge 
                variant={job.status === 'active' ? 'success' : 'default'} 
                size="md"
                dot
              >
                {job.status}
              </Badge>
            </div>

            {job.description && (
              <p className="text-secondary-600 mb-4 line-clamp-2 leading-relaxed">{job.description}</p>
            )}

            <div className="flex flex-wrap items-center gap-6 text-sm text-secondary-500 mb-4">
              {job.location && (
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {job.location}
                </div>
              )}
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Created {format(new Date(job.createdAt), 'MMM d, yyyy')}
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2" />
                {candidateCount} candidates
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <Badge key={tag} variant="info" size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <Link to={`/jobs/${job.id}`}>
            <Button 
              variant="ghost" 
              size="sm" 
              leftIcon={<ExternalLink className="w-4 h-4" />}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              View
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(job)}
            leftIcon={<Edit className="w-4 h-4" />}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onArchive(job)}
            isLoading={isUpdating}
            leftIcon={job.status === 'active' ? <Archive className="w-4 h-4" /> : <ArchiveRestore className="w-4 h-4" />}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {job.status === 'active' ? 'Archive' : 'Restore'}
          </Button>
        </div>
      </div>
    </Card>
  );
};