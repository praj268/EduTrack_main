import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Clock, Calendar, ArrowRight, ArrowLeft } from 'lucide-react';
import { subjects } from '../data/subjects';
import { generateSyllabus } from '../data/syllabusTemplates';
import { useAuth } from '../contexts/AuthContext';
import { doc, setDoc, collection } from 'firebase/firestore';
import { db } from '../config/firebase';
import { LearningPlan } from '../types/learning';

export function SetDuration() {
  const [searchParams] = useSearchParams();
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [customDuration, setCustomDuration] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const subjectId = searchParams.get('subject');
  
  const subject = subjects.find(s => s.id === subjectId);
  
  useEffect(() => {
    if (!subject) {
      navigate('/');
    }
  }, [subject, navigate]);

  const presetDurations = [
    { days: 7, label: '7 Days', description: 'Intensive learning' },
    { days: 15, label: '15 Days', description: 'Balanced pace' },
    { days: 30, label: '30 Days', description: 'Comprehensive study' }
  ];

  const handleDurationSelect = (days: number) => {
    setSelectedDuration(days);
    setCustomDuration('');
  };

  const handleCustomDurationChange = (value: string) => {
    const days = parseInt(value);
    if (days > 0 && days <= 365) {
      setCustomDuration(value);
      setSelectedDuration(days);
    } else {
      setCustomDuration(value);
      setSelectedDuration(null);
    }
  };

  const handleStartLearning = async () => {
    if (!selectedDuration || !subject || !currentUser) return;

    try {
      setLoading(true);
      
      // Generate syllabus based on subject and duration
      const syllabus = generateSyllabus(subject.id, selectedDuration);
      
      // Create learning plan
      const planRef = doc(collection(db, `users/${currentUser.uid}/learningPlans`));
      const learningPlan: Omit<LearningPlan, 'id'> = {
        userId: currentUser.uid,
        subject: subject.name,
        duration: selectedDuration,
        startDate: new Date(),
        syllabus,
        createdAt: new Date()
      };
      
      await setDoc(planRef, learningPlan);
      
      // Navigate to dashboard with the plan ID
      navigate(`/dashboard?plan=${planRef.id}`);
    } catch (error) {
      console.error('Error creating learning plan:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!subject) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to subjects</span>
        </button>

        <div className="text-center mb-12">
          <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${subject.color} flex items-center justify-center shadow-lg`}>
            <div className="text-white text-2xl font-bold">
              {subject.name.charAt(0)}
            </div>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            In how many days do you want to complete <span className="text-blue-600">{subject.name}</span>?
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose a duration that fits your schedule and learning pace
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          {/* Preset Duration Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {presetDurations.map((option) => (
              <button
                key={option.days}
                onClick={() => handleDurationSelect(option.days)}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                  selectedDuration === option.days
                    ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-center mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    selectedDuration === option.days ? 'bg-blue-500' : 'bg-gray-100'
                  }`}>
                    <Calendar className={`w-6 h-6 ${
                      selectedDuration === option.days ? 'text-white' : 'text-gray-600'
                    }`} />
                  </div>
                </div>
                
                <h3 className={`text-xl font-bold mb-2 ${
                  selectedDuration === option.days ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  {option.label}
                </h3>
                
                <p className="text-gray-600 text-sm">
                  {option.description}
                </p>
              </button>
            ))}
          </div>

          {/* Custom Duration Input */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Clock className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">Custom Duration</h3>
            </div>
            
            <div className="flex items-center space-x-4">
              <input
                type="number"
                min="1"
                max="365"
                value={customDuration}
                onChange={(e) => handleCustomDurationChange(e.target.value)}
                placeholder="Enter number of days"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-gray-600 font-medium">days</span>
            </div>
            
            {customDuration && (parseInt(customDuration) < 1 || parseInt(customDuration) > 365) && (
              <p className="text-red-500 text-sm mt-2">
                Please enter a duration between 1 and 365 days
              </p>
            )}
          </div>

          {/* Duration Preview */}
          {selectedDuration && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Learning Plan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Subject:</span>
                  <span className="ml-2 font-semibold text-gray-900">{subject.name}</span>
                </div>
                <div>
                  <span className="text-gray-600">Duration:</span>
                  <span className="ml-2 font-semibold text-gray-900">{selectedDuration} days</span>
                </div>
                <div>
                  <span className="text-gray-600">Start Date:</span>
                  <span className="ml-2 font-semibold text-gray-900">{new Date().toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="text-gray-600">Estimated End:</span>
                  <span className="ml-2 font-semibold text-gray-900">
                    {new Date(Date.now() + selectedDuration * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Start Learning Button */}
          <button
            onClick={handleStartLearning}
            disabled={!selectedDuration || loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <span>Start Learning Journey</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}