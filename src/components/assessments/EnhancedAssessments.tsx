import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Eye, 
  Trash2, 
  Copy,
  Play,
  Settings,
  Clock,
  Users,
  CheckCircle,
  X,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  FileText,
  Code,
  Brain,
  Target
} from 'lucide-react';
import { AnimatedCard } from '../ui/AnimatedCard';
import { PageTransition } from '../ui/PageTransition';
import { Modal } from '../ui/Modal';

interface Question {
  id: string;
  type: 'multiple-choice' | 'text' | 'code' | 'rating';
  question: string;
  options?: string[];
  correctAnswer?: string | number;
  points: number;
  timeLimit?: number; // in minutes
}

interface Assessment {
  id: string;
  title: string;
  description: string;
  jobId?: string;
  jobTitle?: string;
  questions: Question[];
  totalPoints: number;
  estimatedTime: number; // in minutes
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'active' | 'archived';
  completedCount: number;
}

const mockAssessments: Assessment[] = [
  {
    id: '1',
    title: 'Frontend Developer Assessment',
    description: 'Technical assessment for frontend developer candidates',
    jobId: '1',
    jobTitle: 'Senior Frontend Developer',
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        question: 'What is the main purpose of React hooks?',
        options: ['To manage state', 'To handle side effects', 'Both A and B', 'To create components'],
        correctAnswer: 2,
        points: 10,
        timeLimit: 5
      },
      {
        id: 'q2',
        type: 'code',
        question: 'Write a function that returns the factorial of a given number.',
        points: 20,
        timeLimit: 15
      }
    ],
    totalPoints: 30,
    estimatedTime: 20,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    status: 'active',
    completedCount: 12
  },
  {
    id: '2',
    title: 'Product Manager Assessment',
    description: 'Assessment for product management role',
    jobId: '2',
    jobTitle: 'Product Manager',
    questions: [
      {
        id: 'q3',
        type: 'text',
        question: 'Describe your approach to prioritizing features in a product roadmap.',
        points: 25,
        timeLimit: 10
      },
      {
        id: 'q4',
        type: 'rating',
        question: 'Rate your experience with agile methodologies (1-5 scale)',
        points: 5,
        timeLimit: 2
      }
    ],
    totalPoints: 30,
    estimatedTime: 12,
    createdAt: '2024-01-14',
    updatedAt: '2024-01-14',
    status: 'draft',
    completedCount: 0
  }
];

const questionTypes = [
  { id: 'multiple-choice', label: 'Multiple Choice', icon: CheckCircle },
  { id: 'text', label: 'Text Response', icon: FileText },
  { id: 'code', label: 'Code Challenge', icon: Code },
  { id: 'rating', label: 'Rating Scale', icon: Target }
];

interface AssessmentCardProps {
  assessment: Assessment;
  onEdit: (assessment: Assessment) => void;
  onView: (assessment: Assessment) => void;
  onDelete: (assessment: Assessment) => void;
  onDuplicate: (assessment: Assessment) => void;
}

const AssessmentCard: React.FC<AssessmentCardProps> = ({
  assessment,
  onEdit,
  onView,
  onDelete,
  onDuplicate
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-xl shadow-lg border border-gray-100 p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{assessment.title}</h3>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(assessment.status)}`}>
              {assessment.status}
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-3">{assessment.description}</p>
          
          {assessment.jobTitle && (
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
              <span className="font-medium">For:</span>
              <span>{assessment.jobTitle}</span>
            </div>
          )}

          <div className="grid grid-cols-2 lg:flex lg:items-center lg:space-x-6 gap-2 lg:gap-0 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <FileText className="w-4 h-4" />
              <span>{assessment.questions.length} questions</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{assessment.estimatedTime} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{assessment.completedCount} completed</span>
            </div>
            <div className="flex items-center space-x-1">
              <Target className="w-4 h-4" />
              <span>{assessment.totalPoints} points</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-1 lg:space-x-2 ml-2 lg:ml-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onView(assessment)}
            className="p-1.5 lg:p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="View Assessment"
          >
            <Eye className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDuplicate(assessment)}
            className="p-1.5 lg:p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
            title="Duplicate Assessment"
          >
            <Copy className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(assessment)}
            className="p-1.5 lg:p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            title="Edit Assessment"
          >
            <Edit className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(assessment)}
            className="p-1.5 lg:p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete Assessment"
          >
            <Trash2 className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
          </motion.button>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>Updated {new Date(assessment.updatedAt).toLocaleDateString()}</span>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-3 py-1 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
        >
          <Play className="w-3 h-3 inline mr-1" />
          Preview
        </motion.button>
      </div>
    </motion.div>
  );
};

interface QuestionEditorProps {
  question: Question;
  onUpdate: (question: Question) => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}

const QuestionEditor: React.FC<QuestionEditorProps> = ({
  question,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown
}) => {
  const [localQuestion, setLocalQuestion] = useState(question);

  const handleUpdate = (updates: Partial<Question>) => {
    const updated = { ...localQuestion, ...updates };
    setLocalQuestion(updated);
    onUpdate(updated);
  };

  const addOption = () => {
    const newOptions = [...(localQuestion.options || []), ''];
    handleUpdate({ options: newOptions });
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...(localQuestion.options || [])];
    newOptions[index] = value;
    handleUpdate({ options: newOptions });
  };

  const removeOption = (index: number) => {
    const newOptions = (localQuestion.options || []).filter((_, i) => i !== index);
    handleUpdate({ options: newOptions });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <GripVertical className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-600">
            {questionTypes.find(t => t.id === localQuestion.type)?.label}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {onMoveUp && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onMoveUp}
              className="p-1 text-gray-400 hover:text-gray-600 rounded"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
          )}
          {onMoveDown && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onMoveDown}
              className="p-1 text-gray-400 hover:text-gray-600 rounded"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onDelete}
            className="p-1 text-gray-400 hover:text-red-600 rounded"
          >
            <X className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
          <textarea
            value={localQuestion.question}
            onChange={(e) => handleUpdate({ question: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your question..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Points</label>
            <input
              type="number"
              value={localQuestion.points}
              onChange={(e) => handleUpdate({ points: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time Limit (min)</label>
            <input
              type="number"
              value={localQuestion.timeLimit || ''}
              onChange={(e) => handleUpdate({ timeLimit: parseInt(e.target.value) || undefined })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="0"
            />
          </div>
        </div>

        {localQuestion.type === 'multiple-choice' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Options</label>
            <div className="space-y-2">
              {localQuestion.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`correct-${localQuestion.id}`}
                    checked={localQuestion.correctAnswer === index}
                    onChange={() => handleUpdate({ correctAnswer: index })}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={`Option ${index + 1}`}
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeOption(index)}
                    className="p-1 text-red-400 hover:text-red-600 rounded"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                </div>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={addOption}
                className="px-3 py-2 text-sm text-blue-600 hover:text-blue-700 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
              >
                + Add Option
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const EnhancedAssessments: React.FC = () => {
  const [assessments, setAssessments] = useState<Assessment[]>(mockAssessments);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingAssessment, setEditingAssessment] = useState<Assessment | null>(null);
  const [viewingAssessment, setViewingAssessment] = useState<Assessment | null>(null);
  const [isBuilderMode, setIsBuilderMode] = useState(false);

  const filteredAssessments = assessments.filter(assessment => {
    const matchesSearch = assessment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assessment.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || assessment.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleCreateAssessment = () => {
    setShowCreateModal(true);
  };

  const handleEditAssessment = (assessment: Assessment) => {
    setEditingAssessment(assessment);
    setIsBuilderMode(true);
  };

  const handleViewAssessment = (assessment: Assessment) => {
    setViewingAssessment(assessment);
  };

  const handleDeleteAssessment = (assessment: Assessment) => {
    setAssessments(prev => prev.filter(a => a.id !== assessment.id));
  };

  const handleDuplicateAssessment = (assessment: Assessment) => {
    const duplicated = {
      ...assessment,
      id: Date.now().toString(),
      title: `${assessment.title} (Copy)`,
      status: 'draft' as const,
      completedCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setAssessments(prev => [...prev, duplicated]);
  };

  const handleSaveAssessment = (assessment: Assessment) => {
    if (editingAssessment) {
      setAssessments(prev => prev.map(a => 
        a.id === assessment.id ? { ...assessment, updatedAt: new Date().toISOString() } : a
      ));
    } else {
      const newAssessment = {
        ...assessment,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setAssessments(prev => [...prev, newAssessment]);
    }
    setEditingAssessment(null);
    setIsBuilderMode(false);
    setShowCreateModal(false);
  };

  const handleAddQuestion = (type: string) => {
    if (!editingAssessment) return;

    const newQuestion: Question = {
      id: `q${Date.now()}`,
      type: type as any,
      question: '',
      points: 10,
      timeLimit: 5,
      ...(type === 'multiple-choice' && { options: ['', ''], correctAnswer: 0 })
    };

    const updatedAssessment = {
      ...editingAssessment,
      questions: [...editingAssessment.questions, newQuestion]
    };
    setEditingAssessment(updatedAssessment);
  };

  const handleUpdateQuestion = (questionId: string, updates: Partial<Question>) => {
    if (!editingAssessment) return;

    const updatedAssessment = {
      ...editingAssessment,
      questions: editingAssessment.questions.map(q => 
        q.id === questionId ? { ...q, ...updates } : q
      )
    };
    setEditingAssessment(updatedAssessment);
  };

  const handleDeleteQuestion = (questionId: string) => {
    if (!editingAssessment) return;

    const updatedAssessment = {
      ...editingAssessment,
      questions: editingAssessment.questions.filter(q => q.id !== questionId)
    };
    setEditingAssessment(updatedAssessment);
  };

  if (isBuilderMode && editingAssessment) {
    return (
      <PageTransition>
        <div className="space-y-8">
              {/* Builder Header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setIsBuilderMode(false);
                      setEditingAssessment(null);
                    }}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">Assessment Builder</h1>
                    <p className="text-gray-600">{editingAssessment.title}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSaveAssessment(editingAssessment)}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    Save Assessment
                  </motion.button>
                </div>
              </motion.div>

              {/* Assessment Details */}
              <AnimatedCard>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={editingAssessment.title}
                        onChange={(e) => setEditingAssessment({
                          ...editingAssessment,
                          title: e.target.value
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={editingAssessment.status}
                        onChange={(e) => setEditingAssessment({
                          ...editingAssessment,
                          status: e.target.value as any
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="draft">Draft</option>
                        <option value="active">Active</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={editingAssessment.description}
                      onChange={(e) => setEditingAssessment({
                        ...editingAssessment,
                        description: e.target.value
                      })}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </AnimatedCard>

              {/* Questions */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">Questions</h2>
                  <div className="flex items-center space-x-2">
                    {questionTypes.map((type) => (
                      <motion.button
                        key={type.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAddQuestion(type.id)}
                        className="flex items-center space-x-2 px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <type.icon className="w-4 h-4" />
                        <span>{type.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <AnimatePresence>
                    {editingAssessment.questions.map((question, index) => (
                      <QuestionEditor
                        key={question.id}
                        question={question}
                        onUpdate={(updates) => handleUpdateQuestion(question.id, updates)}
                        onDelete={() => handleDeleteQuestion(question.id)}
                        onMoveUp={index > 0 ? () => {
                          // Move question up logic
                        } : undefined}
                        onMoveDown={index < editingAssessment.questions.length - 1 ? () => {
                          // Move question down logic
                        } : undefined}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
        </div>
      </PageTransition>
    );
  }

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
                <h1 className="text-3xl font-bold text-gray-900">Assessments</h1>
                <p className="text-gray-600 mt-2">Create and manage candidate assessments</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCreateAssessment}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Create Assessment</span>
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
                      placeholder="Search assessments..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Filter className="w-4 h-4 text-gray-400" />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>
              </AnimatedCard>
            </motion.div>

            {/* Assessments Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6"
            >
              <AnimatePresence>
                {filteredAssessments.map((assessment, index) => (
                  <motion.div
                    key={assessment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <AssessmentCard
                      assessment={assessment}
                      onEdit={handleEditAssessment}
                      onView={handleViewAssessment}
                      onDelete={handleDeleteAssessment}
                      onDuplicate={handleDuplicateAssessment}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredAssessments.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No assessments found</h3>
                <p className="text-gray-600 mb-4">Create your first assessment to start evaluating candidates</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCreateAssessment}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create Assessment
                </motion.button>
              </motion.div>
            )}

            {/* Create Assessment Modal */}
            <Modal
              isOpen={showCreateModal}
              onClose={() => setShowCreateModal(false)}
              title="Create New Assessment"
              size="lg"
            >
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter assessment title..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the assessment..."
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      // Create new assessment and enter builder mode
                      const newAssessment: Assessment = {
                        id: Date.now().toString(),
                        title: 'New Assessment',
                        description: '',
                        questions: [],
                        totalPoints: 0,
                        estimatedTime: 0,
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        status: 'draft',
                        completedCount: 0
                      };
                      setEditingAssessment(newAssessment);
                      setShowCreateModal(false);
                      setIsBuilderMode(true);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create & Build
                  </motion.button>
                </div>
              </div>
            </Modal>

            {/* View Assessment Modal */}
            <Modal
              isOpen={!!viewingAssessment}
              onClose={() => setViewingAssessment(null)}
              title={viewingAssessment?.title || ''}
              size="xl"
            >
              {viewingAssessment && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                      <p className="text-gray-600">{viewingAssessment.description}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Questions:</span>
                          <span>{viewingAssessment.questions.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Total Points:</span>
                          <span>{viewingAssessment.totalPoints}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Estimated Time:</span>
                          <span>{viewingAssessment.estimatedTime} min</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Completed:</span>
                          <span>{viewingAssessment.completedCount}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Questions Preview</h4>
                    <div className="space-y-4">
                      {viewingAssessment.questions.map((question, index) => (
                        <div key={question.id} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h5 className="font-medium text-gray-900">
                              Question {index + 1} ({question.type})
                            </h5>
                            <span className="text-sm text-gray-500">{question.points} points</span>
                          </div>
                          <p className="text-gray-700 mb-3">{question.question}</p>
                          {question.type === 'multiple-choice' && question.options && (
                            <div className="space-y-1">
                              {question.options.map((option, optIndex) => (
                                <div key={optIndex} className="flex items-center space-x-2">
                                  <input
                                    type="radio"
                                    disabled
                                    checked={question.correctAnswer === optIndex}
                                    className="text-blue-600"
                                  />
                                  <span className="text-sm text-gray-600">{option}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      onClick={() => setViewingAssessment(null)}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      Close
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setEditingAssessment(viewingAssessment);
                        setViewingAssessment(null);
                        setIsBuilderMode(true);
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Edit Assessment
                    </motion.button>
                  </div>
                </div>
              )}
            </Modal>
      </div>
    </PageTransition>
  );
};
