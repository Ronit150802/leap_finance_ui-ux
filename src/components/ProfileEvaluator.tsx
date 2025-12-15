import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { UserProfile } from '../App';

interface Props {
  onComplete: (profile: UserProfile) => void;
  existingProfile: UserProfile | null;
}

const STEPS = [
  'Study Level',
  'Academic Record',
  'Budget',
  'Preferences',
  'Timeline',
  'Goals'
];

export function ProfileEvaluator({ onComplete, existingProfile }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<UserProfile>>(
    existingProfile || {
      studyLevel: '',
      gpa: '',
      major: '',
      backlogs: '0',
      budget: '',
      preferences: {
        countries: [],
        programType: ''
      },
      timeline: '',
      goals: ''
    }
  );

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updatePreference = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      preferences: { ...prev.preferences!, [field]: value }
    }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.studyLevel !== '';
      case 1:
        return formData.gpa && formData.major;
      case 2:
        return formData.budget !== '';
      case 3:
        return formData.preferences?.countries && formData.preferences.countries.length > 0;
      case 4:
        return formData.timeline !== '';
      case 5:
        return formData.goals !== '';
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else if (canProceed()) {
      onComplete(formData as UserProfile);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleCountry = (country: string) => {
    const current = formData.preferences?.countries || [];
    const updated = current.includes(country)
      ? current.filter(c => c !== country)
      : [...current, country];
    updatePreference('countries', updated);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          {STEPS.map((step, index) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors ${
                    index <= currentStep
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-200 text-neutral-500'
                  }`}
                >
                  {index + 1}
                </div>
                <span className={`text-xs mt-2 text-center ${
                  index === currentStep ? 'text-neutral-900' : 'text-neutral-500'
                }`}>
                  {step}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div className={`h-0.5 flex-1 -mt-6 ${
                  index < currentStep ? 'bg-neutral-900' : 'bg-neutral-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-neutral-50 rounded-2xl p-8 min-h-[400px]">
        {/* Step 1: Study Level */}
        {currentStep === 0 && (
          <div>
            <h2 className="mb-2">Study Level</h2>
            <p className="text-neutral-600 mb-8">Select your desired level of study</p>
            <div className="space-y-3">
              {['Undergraduate', 'Masters', 'MBA', 'PhD'].map(level => (
                <button
                  key={level}
                  onClick={() => updateField('studyLevel', level)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    formData.studyLevel === level
                      ? 'border-neutral-900 bg-white'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Academic Record */}
        {currentStep === 1 && (
          <div>
            <h2 className="mb-2">Academic Record</h2>
            <p className="text-neutral-600 mb-8">Enter your academic details</p>
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-neutral-700 mb-2">
                  GPA / Percentage
                </label>
                <input
                  type="text"
                  value={formData.gpa}
                  onChange={(e) => updateField('gpa', e.target.value)}
                  placeholder="e.g., 8.1 or 75%"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-neutral-900"
                />
              </div>
              
              <div>
                <label className="block text-sm text-neutral-700 mb-2">
                  Major / Field of Study
                </label>
                <input
                  type="text"
                  value={formData.major}
                  onChange={(e) => updateField('major', e.target.value)}
                  placeholder="e.g., Computer Science"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">
                  Backlogs
                </label>
                <input
                  type="number"
                  value={formData.backlogs}
                  onChange={(e) => updateField('backlogs', e.target.value)}
                  placeholder="0"
                  min="0"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-neutral-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-700 mb-2">
                    IELTS Score (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.ielts || ''}
                    onChange={(e) => updateField('ielts', e.target.value)}
                    placeholder="e.g., 7.5"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-700 mb-2">
                    TOEFL Score (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.toefl || ''}
                    onChange={(e) => updateField('toefl', e.target.value)}
                    placeholder="e.g., 100"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-700 mb-2">
                    GRE Score (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.gre || ''}
                    onChange={(e) => updateField('gre', e.target.value)}
                    placeholder="e.g., 320"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-700 mb-2">
                    GMAT Score (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.gmat || ''}
                    onChange={(e) => updateField('gmat', e.target.value)}
                    placeholder="e.g., 700"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-neutral-900"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Budget */}
        {currentStep === 2 && (
          <div>
            <h2 className="mb-2">Budget</h2>
            <p className="text-neutral-600 mb-8">Select your annual budget range</p>
            <div className="space-y-3">
              {[
                { label: 'Under $20,000', value: 'under-20k' },
                { label: '$20,000 - $40,000', value: '20k-40k' },
                { label: '$40,000 - $60,000', value: '40k-60k' },
                { label: 'Above $60,000', value: 'above-60k' }
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => updateField('budget', option.value)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    formData.budget === option.value
                      ? 'border-neutral-900 bg-white'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Preferences */}
        {currentStep === 3 && (
          <div>
            <h2 className="mb-2">Preferences</h2>
            <p className="text-neutral-600 mb-8">Choose your preferred countries and program type</p>
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-neutral-700 mb-3">
                  Preferred Countries (Select all that apply)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['USA', 'UK', 'Canada', 'Australia', 'Germany', 'Singapore'].map(country => (
                    <button
                      key={country}
                      onClick={() => toggleCountry(country)}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        formData.preferences?.countries?.includes(country)
                          ? 'border-neutral-900 bg-white'
                          : 'border-neutral-200 bg-white hover:border-neutral-400'
                      }`}
                    >
                      {country}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-3">
                  Program Type
                </label>
                <div className="space-y-3">
                  {['Research-Focused', 'Course-Based', 'Professional', 'Flexible'].map(type => (
                    <button
                      key={type}
                      onClick={() => updatePreference('programType', type)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        formData.preferences?.programType === type
                          ? 'border-neutral-900 bg-white'
                          : 'border-neutral-200 bg-white hover:border-neutral-400'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Timeline */}
        {currentStep === 4 && (
          <div>
            <h2 className="mb-2">Timeline</h2>
            <p className="text-neutral-600 mb-8">When do you plan to start?</p>
            <div className="space-y-3">
              {[
                { label: 'Fall 2026 (September 2026)', value: 'fall-2026' },
                { label: 'Spring 2027 (January 2027)', value: 'spring-2027' },
                { label: 'Fall 2027 (September 2027)', value: 'fall-2027' },
                { label: 'Flexible / Exploring', value: 'flexible' }
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => updateField('timeline', option.value)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    formData.timeline === option.value
                      ? 'border-neutral-900 bg-white'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 6: Goals */}
        {currentStep === 5 && (
          <div>
            <h2 className="mb-2">Goals</h2>
            <p className="text-neutral-600 mb-8">What are your primary objectives?</p>
            <textarea
              value={formData.goals}
              onChange={(e) => updateField('goals', e.target.value)}
              placeholder="Describe your career goals, research interests, or what you hope to achieve..."
              rows={8}
              className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-neutral-900 resize-none"
            />
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors ${
            currentStep === 0
              ? 'text-neutral-400 cursor-not-allowed'
              : 'text-neutral-900 hover:bg-neutral-100'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors ${
            canProceed()
              ? 'bg-neutral-900 text-white hover:bg-neutral-800'
              : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
          }`}
        >
          {currentStep === STEPS.length - 1 ? 'Get Recommendations' : 'Next'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
