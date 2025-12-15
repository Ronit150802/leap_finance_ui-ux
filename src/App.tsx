import { useState } from 'react';
import { ProfileEvaluator } from './components/ProfileEvaluator';
import { Recommendations } from './components/Recommendations';
import { ProfileSummary } from './components/ProfileSummary';
import { ExpertConsultation } from './components/ExpertConsultation';

export interface UserProfile {
  studyLevel: string;
  gpa: string;
  major: string;
  backlogs: string;
  ielts?: string;
  toefl?: string;
  gre?: string;
  gmat?: string;
  budget: string;
  preferences: {
    countries: string[];
    programType: string;
  };
  timeline: string;
  goals: string;
}

export default function App() {
  const [showEvaluator, setShowEvaluator] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [showConsultation, setShowConsultation] = useState(false);

  const handleProfileComplete = (userProfile: UserProfile) => {
    setProfile(userProfile);
    setShowEvaluator(false);
  };

  const handleEditProfile = () => {
    setShowEvaluator(true);
  };

  const handleReset = () => {
    setProfile(null);
    setShowEvaluator(true);
    setShowConsultation(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <h1 className="text-center">University Profile Evaluator</h1>
          <p className="text-center text-neutral-600 mt-2">
            Find your perfect university match
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {showEvaluator ? (
          <ProfileEvaluator 
            onComplete={handleProfileComplete}
            existingProfile={profile}
          />
        ) : profile ? (
          <div className="space-y-12">
            <ProfileSummary 
              profile={profile} 
              onEdit={handleEditProfile}
            />
            
            <Recommendations profile={profile} />
            
            <div className="text-center pt-8 border-t border-neutral-200">
              <button
                onClick={() => setShowConsultation(true)}
                className="inline-block px-8 py-3 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors"
              >
                Schedule Expert Consultation
              </button>
              <p className="text-neutral-600 mt-3 text-sm">
                Get personalized guidance from our admission experts
              </p>
            </div>

            <div className="text-center">
              <button
                onClick={handleReset}
                className="text-neutral-600 hover:text-neutral-900 text-sm"
              >
                Start New Evaluation
              </button>
            </div>
          </div>
        ) : null}
      </main>

      {/* Expert Consultation Modal */}
      {showConsultation && (
        <ExpertConsultation onClose={() => setShowConsultation(false)} />
      )}
    </div>
  );
}
