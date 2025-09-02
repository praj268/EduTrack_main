import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  BookOpen, 
  CheckCircle, 
  Circle, 
  Calendar, 
  Flame, 
  Target,
  Clock,
  NotebookPen,
  ExternalLink,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { 
  doc, 
  getDoc, 
  collection, 
  query, 
  where, 
  getDocs, 
  setDoc, 
  updateDoc,
  orderBy 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { LearningPlan, Progress, UserNote } from '../types/learning';

export function Dashboard() {
  const [searchParams] = useSearchParams();
  const [learningPlan, setLearningPlan] = useState<LearningPlan | null>(null);
  const [progress, setProgress] = useState<Record<number, Progress>>({});
  const [notes, setNotes] = useState<Record<number, UserNote>>({});
  const [activeNoteDay, setActiveNoteDay] = useState<number | null>(null);
  const [noteContent, setNoteContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentStreak, setCurrentStreak] = useState(0);
  
  const { currentUser } = useAuth();
  const planId = searchParams.get('plan');

  useEffect(() => {
    if (!currentUser || !planId) return;
    loadDashboardData();
  }, [currentUser, planId]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load learning plan
      const planDoc = await getDoc(doc(db, `users/${currentUser!.uid}/learningPlans`, planId!));
      if (planDoc.exists()) {
        const planData = { id: planDoc.id, ...planDoc.data() } as LearningPlan;
        // Convert Firestore timestamps to Date objects
        planData.startDate = planDoc.data().startDate.toDate();
        planData.createdAt = planDoc.data().createdAt.toDate();
        setLearningPlan(planData);
      }

      // Load progress
      const progressQuery = query(
        collection(db, `users/${currentUser!.uid}/progress`),
        where('planId', '==', planId!),
        orderBy('day', 'asc')
      );
      const progressSnapshot = await getDocs(progressQuery);
      const progressData: Record<number, Progress> = {};
      progressSnapshot.forEach((doc) => {
        const data = doc.data() as Progress;
        if (data.completedAt) {
          data.completedAt = data.completedAt.toDate();
        }
        progressData[data.day] = { id: doc.id, ...data };
      });
      setProgress(progressData);

      // Load notes
      const notesQuery = query(
        collection(db, `users/${currentUser!.uid}/notes`),
        where('planId', '==', planId!)
      );
      const notesSnapshot = await getDocs(notesQuery);
      const notesData: Record<number, UserNote> = {};
      notesSnapshot.forEach((doc) => {
        const data = doc.data() as UserNote;
        data.updatedAt = data.updatedAt.toDate();
        notesData[data.day] = { id: doc.id, ...data };
      });
      setNotes(notesData);

      // Calculate streak
      calculateStreak(progressData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStreak = (progressData: Record<number, Progress>) => {
    const completedDays = Object.values(progressData)
      .filter(p => p.completed)
      .sort((a, b) => b.day - a.day);
    
    let streak = 0;
    let currentDay = Math.max(...Object.keys(progressData).map(Number), 0);
    
    for (const day of completedDays) {
      if (day.day === currentDay) {
        streak++;
        currentDay--;
      } else {
        break;
      }
    }
    
    setCurrentStreak(streak);
  };

  const toggleTaskComplete = async (day: number) => {
    if (!currentUser || !planId) return;

    try {
      const isCompleted = progress[day]?.completed || false;
      const newProgress: Partial<Progress> = {
        userId: currentUser.uid,
        planId: planId,
        day,
        completed: !isCompleted,
        completedAt: !isCompleted ? new Date() : undefined,
        streak: currentStreak + (!isCompleted ? 1 : -1)
      };

      if (progress[day]) {
        await updateDoc(doc(db, `users/${currentUser.uid}/progress`, progress[day].id), newProgress);
      } else {
        const newDoc = doc(collection(db, `users/${currentUser.uid}/progress`));
        await setDoc(newDoc, { id: newDoc.id, ...newProgress });
      }

      // Update local state
      setProgress(prev => ({
        ...prev,
        [day]: { 
          id: progress[day]?.id || '',
          userId: currentUser.uid,
          planId: planId,
          day,
          completed: !isCompleted,
          completedAt: !isCompleted ? new Date() : undefined,
          streak: currentStreak + (!isCompleted ? 1 : -1)
        }
      }));

      // Recalculate streak
      calculateStreak({
        ...progress,
        [day]: { 
          id: progress[day]?.id || '',
          userId: currentUser.uid,
          planId: planId,
          day,
          completed: !isCompleted,
          completedAt: !isCompleted ? new Date() : undefined,
          streak: currentStreak + (!isCompleted ? 1 : -1)
        }
      });
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  const saveNote = async (day: number) => {
    if (!currentUser || !planId || !noteContent.trim()) return;

    try {
      const noteData: Partial<UserNote> = {
        userId: currentUser.uid,
        planId: planId,
        day,
        content: noteContent.trim(),
        updatedAt: new Date()
      };

      if (notes[day]) {
        await updateDoc(doc(db, `users/${currentUser.uid}/notes`, notes[day].id), noteData);
      } else {
        const newDoc = doc(collection(db, `users/${currentUser.uid}/notes`));
        await setDoc(newDoc, { id: newDoc.id, ...noteData });
      }

      // Update local state
      setNotes(prev => ({
        ...prev,
        [day]: {
          id: notes[day]?.id || '',
          userId: currentUser.uid,
          planId: planId,
          day,
          content: noteContent.trim(),
          updatedAt: new Date()
        }
      }));

      setNoteContent('');
      setActiveNoteDay(null);
    } catch (error) {
      console.error('Error saving note:', error);
    }
  };

  const openNoteEditor = (day: number) => {
    setActiveNoteDay(day);
    setNoteContent(notes[day]?.content || '');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your learning dashboard...</p>
        </div>
      </div>
    );
  }

  if (!learningPlan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Learning plan not found</p>
        </div>
      </div>
    );
  }

  const completedDays = Object.values(progress).filter(p => p.completed).length;
  const progressPercentage = (completedDays / learningPlan.duration) * 100;
  const daysRemaining = learningPlan.duration - completedDays;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-6 lg:mb-0">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {learningPlan.subject} Learning Journey
                </h1>
                <p className="text-gray-600">
                  Started on {learningPlan.startDate.toLocaleDateString()} • {learningPlan.duration} days total
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="bg-blue-50 rounded-2xl p-4 flex items-center space-x-3">
                  <Target className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-blue-600 font-medium">Progress</p>
                    <p className="text-2xl font-bold text-blue-900">{completedDays}/{learningPlan.duration}</p>
                  </div>
                </div>
                
                <div className="bg-orange-50 rounded-2xl p-4 flex items-center space-x-3">
                  <Flame className="w-8 h-8 text-orange-600" />
                  <div>
                    <p className="text-sm text-orange-600 font-medium">Streak</p>
                    <p className="text-2xl font-bold text-orange-900">{currentStreak} days</p>
                  </div>
                </div>
                
                <div className="bg-green-50 rounded-2xl p-4 flex items-center space-x-3">
                  <Clock className="w-8 h-8 text-green-600" />
                  <div>
                    <p className="text-sm text-green-600 font-medium">Remaining</p>
                    <p className="text-2xl font-bold text-green-900">{daysRemaining} days</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                <span className="text-sm font-medium text-gray-700">{Math.round(progressPercentage)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Learning Plan */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <span>Daily Learning Plan</span>
          </h2>

          <div className="space-y-4">
            {learningPlan.syllabus.map((item) => {
              const isCompleted = progress[item.day]?.completed || false;
              const hasNote = notes[item.day]?.content;
              
              return (
                <div 
                  key={item.day}
                  className={`border rounded-2xl p-6 transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-gray-50 border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <button
                        onClick={() => toggleTaskComplete(item.day)}
                        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-colors ${
                          isCompleted
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-gray-300 hover:border-blue-500'
                        }`}
                      >
                        {isCompleted && <CheckCircle className="w-6 h-6" />}
                        {!isCompleted && <Circle className="w-6 h-6 text-transparent" />}
                      </button>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                            Day {item.day}
                          </span>
                          <h3 className={`text-lg font-semibold ${
                            isCompleted ? 'text-green-900 line-through' : 'text-gray-900'
                          }`}>
                            {item.topic}
                          </h3>
                        </div>
                        
                        {item.description && (
                          <p className="text-gray-600 mb-4">{item.description}</p>
                        )}

                        {/* Sample Resources */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          <a
                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(item.topic + ' tutorial')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-red-600 hover:text-red-700 text-sm bg-red-50 px-3 py-1 rounded-full transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>YouTube Tutorial</span>
                          </a>
                          <a
                            href={`https://www.google.com/search?q=${encodeURIComponent(item.topic + ' documentation guide')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded-full transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>Documentation</span>
                          </a>
                        </div>

                        {/* Notes Section */}
                        <div className="border-t pt-4">
                          {hasNote && activeNoteDay !== item.day && (
                            <div className="mb-3">
                              <div className="bg-white p-3 rounded-lg border border-gray-200">
                                <p className="text-gray-700 text-sm">{notes[item.day].content}</p>
                                <button
                                  onClick={() => openNoteEditor(item.day)}
                                  className="text-blue-600 hover:text-blue-700 text-xs mt-2"
                                >
                                  Edit note
                                </button>
                              </div>
                            </div>
                          )}
                          
                          {activeNoteDay === item.day ? (
                            <div className="space-y-3">
                              <textarea
                                value={noteContent}
                                onChange={(e) => setNoteContent(e.target.value)}
                                placeholder="Add your notes for this topic..."
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                rows={3}
                              />
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => saveNote(item.day)}
                                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                  Save Note
                                </button>
                                <button
                                  onClick={() => {
                                    setActiveNoteDay(null);
                                    setNoteContent('');
                                  }}
                                  className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => openNoteEditor(item.day)}
                              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 text-sm transition-colors"
                            >
                              <NotebookPen className="w-4 h-4" />
                              <span>{hasNote ? 'Edit notes' : 'Add notes'}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Consistency Tracker */}
        <div className="mt-8 bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <span>Consistency Tracker</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-2xl">
              <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-900">{completedDays}</p>
              <p className="text-sm text-blue-600">Days Completed</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-2xl">
              <Flame className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-900">{currentStreak}</p>
              <p className="text-sm text-green-600">Current Streak</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-2xl">
              <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-900">{Math.round(progressPercentage)}%</p>
              <p className="text-sm text-purple-600">Completion</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-2xl">
              <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-orange-900">{daysRemaining}</p>
              <p className="text-sm text-orange-600">Days Left</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6">
            <p className="text-center text-gray-600">
              {currentStreak > 0 
                ? `🔥 Amazing! You've completed ${currentStreak} days in a row. Keep the momentum going!`
                : "Start your learning streak today! Complete a lesson to begin tracking your consistency."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}