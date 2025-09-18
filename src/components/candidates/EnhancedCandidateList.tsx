import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  DndContext, 
  DragOverlay,
  closestCenter, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverEvent
} from '@dnd-kit/core';
import {
  arrayMove,
} from '@dnd-kit/sortable';
import {
  useDroppable,
} from '@dnd-kit/core';
import {
  useDraggable,
} from '@dnd-kit/core';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  Star,
  MessageCircle
} from 'lucide-react';
import { AnimatedCard } from '../ui/AnimatedCard';
import { PageTransition } from '../ui/PageTransition';
import { Modal } from '../ui/Modal';

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  stage: 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  jobId: string;
  jobTitle: string;
  experience: string;
  skills: string[];
  rating: number;
  notes?: string;
  appliedAt: string;
  lastActivity: string;
  resumeUrl?: string;
}

const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    stage: 'applied',
    jobId: '1',
    jobTitle: 'Senior Frontend Developer',
    experience: '5 years',
    skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
    rating: 4.5,
    notes: 'Strong portfolio, good communication skills',
    appliedAt: '2024-01-15',
    lastActivity: '2024-01-15',
    resumeUrl: '/resumes/john-smith.pdf'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 234-5678',
    location: 'New York, NY',
    stage: 'screening',
    jobId: '1',
    jobTitle: 'Senior Frontend Developer',
    experience: '7 years',
    skills: ['Vue.js', 'Python', 'Docker', 'Kubernetes'],
    rating: 4.8,
    notes: 'Excellent technical skills, team player',
    appliedAt: '2024-01-14',
    lastActivity: '2024-01-16',
    resumeUrl: '/resumes/sarah-johnson.pdf'
  },
  {
    id: '3',
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    phone: '+1 (555) 345-6789',
    location: 'Austin, TX',
    stage: 'interview',
    jobId: '2',
    jobTitle: 'Product Manager',
    experience: '6 years',
    skills: ['Product Strategy', 'Analytics', 'Leadership', 'Agile'],
    rating: 4.3,
    notes: 'Great leadership experience, strategic thinker',
    appliedAt: '2024-01-13',
    lastActivity: '2024-01-17',
    resumeUrl: '/resumes/mike-chen.pdf'
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+1 (555) 456-7890',
    location: 'Seattle, WA',
    stage: 'offer',
    jobId: '3',
    jobTitle: 'UX Designer',
    experience: '4 years',
    skills: ['Figma', 'Sketch', 'User Research', 'Prototyping'],
    rating: 4.7,
    notes: 'Creative designer with strong user focus',
    appliedAt: '2024-01-12',
    lastActivity: '2024-01-18',
    resumeUrl: '/resumes/emily-davis.pdf'
  },
  {
    id: '5',
    name: 'David Wilson',
    email: 'david.wilson@email.com',
    phone: '+1 (555) 567-8901',
    location: 'Chicago, IL',
    stage: 'hired',
    jobId: '4',
    jobTitle: 'Backend Engineer',
    experience: '8 years',
    skills: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL'],
    rating: 4.9,
    notes: 'Exceptional technical skills, culture fit',
    appliedAt: '2024-01-11',
    lastActivity: '2024-01-19',
    resumeUrl: '/resumes/david-wilson.pdf'
  },
  {
    id: '6',
    name: 'Lisa Brown',
    email: 'lisa.brown@email.com',
    phone: '+1 (555) 678-9012',
    location: 'Denver, CO',
    stage: 'rejected',
    jobId: '1',
    jobTitle: 'Senior Frontend Developer',
    experience: '3 years',
    skills: ['Angular', 'JavaScript', 'CSS', 'HTML'],
    rating: 3.2,
    notes: 'Not enough experience for senior role',
    appliedAt: '2024-01-10',
    lastActivity: '2024-01-20',
    resumeUrl: '/resumes/lisa-brown.pdf'
  }
];

const stages = [
  { id: 'applied', title: 'Applied', color: 'bg-blue-500' },
  { id: 'screening', title: 'Screening', color: 'bg-yellow-500' },
  { id: 'interview', title: 'Interview', color: 'bg-green-500' },
  { id: 'offer', title: 'Offer', color: 'bg-purple-500' },
  { id: 'hired', title: 'Hired', color: 'bg-green-600' },
  { id: 'rejected', title: 'Rejected', color: 'bg-red-500' }
];

interface DraggableCandidateCardProps {
  candidate: Candidate;
  onEdit: (candidate: Candidate) => void;
  onDelete: (candidate: Candidate) => void;
  onView: (candidate: Candidate) => void;
}

const DraggableCandidateCard: React.FC<DraggableCandidateCardProps> = ({ 
  candidate, 
  onEdit, 
  onDelete, 
  onView 
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: candidate.id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < Math.floor(rating) 
            ? 'text-yellow-400 fill-current' 
            : i < rating 
            ? 'text-yellow-400 fill-current opacity-50' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={`bg-white rounded-lg shadow-md border border-gray-200 p-4 cursor-grab active:cursor-grabbing ${
        isDragging ? 'opacity-50 shadow-xl' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-sm">
              {candidate.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 text-sm">{candidate.name}</h4>
            <p className="text-xs text-gray-500">{candidate.jobTitle}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {renderStars(candidate.rating)}
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center space-x-2 text-xs text-gray-600">
          <Mail className="w-3 h-3" />
          <span className="truncate">{candidate.email}</span>
        </div>
        {candidate.phone && (
          <div className="flex items-center space-x-2 text-xs text-gray-600">
            <Phone className="w-3 h-3" />
            <span>{candidate.phone}</span>
          </div>
        )}
        {candidate.location && (
          <div className="flex items-center space-x-2 text-xs text-gray-600">
            <MapPin className="w-3 h-3" />
            <span>{candidate.location}</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {candidate.skills.slice(0, 3).map((skill, index) => (
          <span
            key={index}
            className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
          >
            {skill}
          </span>
        ))}
        {candidate.skills.length > 3 && (
          <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
            +{candidate.skills.length - 3}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onView(candidate);
            }}
            className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
          >
            <Eye className="w-3 h-3" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(candidate);
            }}
            className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
          >
            <Edit className="w-3 h-3" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(candidate);
            }}
            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
          >
            <Trash2 className="w-3 h-3" />
          </motion.button>
        </div>
        <span className="text-xs text-gray-500">
          {new Date(candidate.appliedAt).toLocaleDateString()}
        </span>
      </div>
    </motion.div>
  );
};

interface DroppableStageProps {
  stage: { id: string; title: string; color: string };
  candidates: Candidate[];
  onEdit: (candidate: Candidate) => void;
  onDelete: (candidate: Candidate) => void;
  onView: (candidate: Candidate) => void;
}

const DroppableStage: React.FC<DroppableStageProps> = ({ 
  stage, 
  candidates, 
  onEdit, 
  onDelete, 
  onView 
}) => {
  const { isOver, setNodeRef } = useDroppable({
    id: stage.id,
  });

  return (
    <div className="w-full lg:flex-1 lg:min-w-0">
      <div className="bg-gray-50 rounded-lg p-4 h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${stage.color}`}></div>
            <h3 className="font-medium text-gray-900 text-sm lg:text-base">{stage.title}</h3>
          </div>
          <span className="text-xs lg:text-sm text-gray-500 bg-white px-2 py-1 rounded-full">
            {candidates.length}
          </span>
        </div>
        
        <div
          ref={setNodeRef}
          className={`min-h-64 lg:min-h-96 space-y-3 transition-colors ${
            isOver ? 'bg-blue-50 rounded-lg p-2' : ''
          }`}
        >
          <AnimatePresence>
            {candidates.map((candidate) => (
              <DraggableCandidateCard
                key={candidate.id}
                candidate={candidate}
                onEdit={onEdit}
                onDelete={onDelete}
                onView={onView}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export const EnhancedCandidateList: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterJob, setFilterJob] = useState<string>('all');
  const [activeCandidate, setActiveCandidate] = useState<Candidate | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);
  const [viewingCandidate, setViewingCandidate] = useState<Candidate | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const candidate = candidates.find(c => c.id === event.active.id);
    setActiveCandidate(candidate || null);
  };

  const handleDragOver = (event: DragOverEvent) => {
    // Handle drag over logic if needed
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCandidate(null);

    if (over && active.id !== over.id) {
      const candidateId = active.id as string;
      const newStage = over.id as string;

      setCandidates((prevCandidates) =>
        prevCandidates.map((candidate) =>
          candidate.id === candidateId
            ? { ...candidate, stage: newStage as any }
            : candidate
        )
      );
    }
  };

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterJob === 'all' || candidate.jobId === filterJob;
    return matchesSearch && matchesFilter;
  });

  const candidatesByStage = stages.reduce((acc, stage) => {
    acc[stage.id] = filteredCandidates.filter(candidate => candidate.stage === stage.id);
    return acc;
  }, {} as Record<string, Candidate[]>);

  const handleCreateCandidate = () => {
    setShowCreateModal(true);
  };

  const handleEditCandidate = (candidate: Candidate) => {
    setEditingCandidate(candidate);
  };

  const handleDeleteCandidate = (candidate: Candidate) => {
    setCandidates(prev => prev.filter(c => c.id !== candidate.id));
  };

  const handleViewCandidate = (candidate: Candidate) => {
    setViewingCandidate(candidate);
  };

  const uniqueJobs = Array.from(new Set(candidates.map(c => c.jobId))).map(id => {
    const candidate = candidates.find(c => c.jobId === id);
    return { id, title: candidate?.jobTitle || 'Unknown Job' };
  });

  return (
    <PageTransition>
      <div className="space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between"
            >
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Candidates</h1>
                <p className="text-gray-600 mt-2">Manage your candidate pipeline with drag-and-drop stages</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCreateCandidate}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Candidate</span>
              </motion.button>
            </motion.div>

            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <AnimatedCard>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search candidates..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Filter className="w-4 h-4 text-gray-400" />
                    <select
                      value={filterJob}
                      onChange={(e) => setFilterJob(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Jobs</option>
                      {uniqueJobs.map(job => (
                        <option key={job.id} value={job.id}>{job.title}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </AnimatedCard>
            </motion.div>

            {/* Kanban Board */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col lg:flex-row gap-4 lg:gap-6 overflow-x-auto pb-4"
            >
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
              >
                {stages.map((stage) => (
                  <DroppableStage
                    key={stage.id}
                    stage={stage}
                    candidates={candidatesByStage[stage.id] || []}
                    onEdit={handleEditCandidate}
                    onDelete={handleDeleteCandidate}
                    onView={handleViewCandidate}
                  />
                ))}
                
                <DragOverlay>
                  {activeCandidate ? (
                    <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 rotate-3 transform">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium text-sm">
                            {activeCandidate.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 text-sm">{activeCandidate.name}</h4>
                          <p className="text-xs text-gray-500">{activeCandidate.jobTitle}</p>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </DragOverlay>
              </DndContext>
            </motion.div>

            {/* Create/Edit Candidate Modal */}
            <Modal
              isOpen={showCreateModal || !!editingCandidate}
              onClose={() => {
                setShowCreateModal(false);
                setEditingCandidate(null);
              }}
              title={editingCandidate ? 'Edit Candidate' : 'Add New Candidate'}
              size="lg"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      defaultValue={editingCandidate?.name || ''}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      defaultValue={editingCandidate?.email || ''}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                      type="tel"
                      defaultValue={editingCandidate?.phone || ''}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      type="text"
                      defaultValue={editingCandidate?.location || ''}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Position</label>
                    <select
                      defaultValue={editingCandidate?.jobId || ''}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Job</option>
                      {uniqueJobs.map(job => (
                        <option key={job.id} value={job.id}>{job.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stage</label>
                    <select
                      defaultValue={editingCandidate?.stage || 'applied'}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {stages.map(stage => (
                        <option key={stage.id} value={stage.id}>{stage.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                  <input
                    type="text"
                    defaultValue={editingCandidate?.experience || ''}
                    placeholder="e.g., 5 years"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma separated)</label>
                  <input
                    type="text"
                    defaultValue={editingCandidate?.skills.join(', ') || ''}
                    placeholder="e.g., React, TypeScript, Node.js"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <textarea
                    defaultValue={editingCandidate?.notes || ''}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      setEditingCandidate(null);
                    }}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {editingCandidate ? 'Update Candidate' : 'Add Candidate'}
                  </motion.button>
                </div>
              </div>
            </Modal>

            {/* View Candidate Modal */}
            <Modal
              isOpen={!!viewingCandidate}
              onClose={() => setViewingCandidate(null)}
              title={viewingCandidate?.name || ''}
              size="lg"
            >
              {viewingCandidate && (
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">
                        {viewingCandidate.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-semibold text-gray-900">{viewingCandidate.name}</h2>
                      <p className="text-gray-600">{viewingCandidate.jobTitle}</p>
                      <div className="flex items-center space-x-1 mt-2">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(viewingCandidate.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : i < viewingCandidate.rating 
                                ? 'text-yellow-400 fill-current opacity-50' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-500 ml-1">({viewingCandidate.rating})</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Contact Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="break-all">{viewingCandidate.email}</span>
                        </div>
                        {viewingCandidate.phone && (
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span>{viewingCandidate.phone}</span>
                          </div>
                        )}
                        {viewingCandidate.location && (
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span>{viewingCandidate.location}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Application Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>Applied: {new Date(viewingCandidate.appliedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span>Experience: {viewingCandidate.experience}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                            {stages.find(s => s.id === viewingCandidate.stage)?.title}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {viewingCandidate.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {viewingCandidate.notes && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Notes</h4>
                      <p className="text-gray-600 text-sm">{viewingCandidate.notes}</p>
                    </div>
                  )}

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      onClick={() => setViewingCandidate(null)}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      Close
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setEditingCandidate(viewingCandidate);
                        setViewingCandidate(null);
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Edit Candidate
                    </motion.button>
                  </div>
                </div>
              )}
            </Modal>
      </div>
    </PageTransition>
  );
};
