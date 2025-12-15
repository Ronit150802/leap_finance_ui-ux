import { UserProfile } from '../App';
import { Edit2 } from 'lucide-react';

interface Props {
  profile: UserProfile;
  onEdit: () => void;
}

export function ProfileSummary({ profile, onEdit }: Props) {
  const getBudgetLabel = (budget: string) => {
    const budgetMap: Record<string, string> = {
      'under-20k': 'Under $20,000',
      '20k-40k': '$20,000 - $40,000',
      '40k-60k': '$40,000 - $60,000',
      'above-60k': 'Above $60,000'
    };
    return budgetMap[budget] || budget;
  };

  const getTimelineLabel = (timeline: string) => {
    const timelineMap: Record<string, string> = {
      'fall-2026': 'Fall 2026',
      'spring-2027': 'Spring 2027',
      'fall-2027': 'Fall 2027',
      'flexible': 'Flexible'
    };
    return timelineMap[timeline] || timeline;
  };

  return (
    <div className="bg-neutral-50 rounded-2xl p-8">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="mb-1">Profile Summary</h2>
          <p className="text-neutral-600">Your academic and preference details</p>
        </div>
        <button
          onClick={onEdit}
          className="flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-lg hover:border-neutral-900 transition-colors"
        >
          <Edit2 className="w-4 h-4" />
          Edit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Academic Information */}
        <div className="space-y-4">
          <div>
            <div className="text-sm text-neutral-600 mb-1">Study Level</div>
            <div className="text-neutral-900">{profile.studyLevel}</div>
          </div>
          
          <div>
            <div className="text-sm text-neutral-600 mb-1">GPA / Percentage</div>
            <div className="text-neutral-900">{profile.gpa}</div>
          </div>
          
          <div>
            <div className="text-sm text-neutral-600 mb-1">Major</div>
            <div className="text-neutral-900">{profile.major}</div>
          </div>
          
          <div>
            <div className="text-sm text-neutral-600 mb-1">Backlogs</div>
            <div className="text-neutral-900">{profile.backlogs}</div>
          </div>

          {(profile.ielts || profile.toefl || profile.gre || profile.gmat) && (
            <div>
              <div className="text-sm text-neutral-600 mb-2">Test Scores</div>
              <div className="space-y-1">
                {profile.ielts && (
                  <div className="text-sm">
                    <span className="text-neutral-600">IELTS:</span>{' '}
                    <span className="text-neutral-900">{profile.ielts}</span>
                  </div>
                )}
                {profile.toefl && (
                  <div className="text-sm">
                    <span className="text-neutral-600">TOEFL:</span>{' '}
                    <span className="text-neutral-900">{profile.toefl}</span>
                  </div>
                )}
                {profile.gre && (
                  <div className="text-sm">
                    <span className="text-neutral-600">GRE:</span>{' '}
                    <span className="text-neutral-900">{profile.gre}</span>
                  </div>
                )}
                {profile.gmat && (
                  <div className="text-sm">
                    <span className="text-neutral-600">GMAT:</span>{' '}
                    <span className="text-neutral-900">{profile.gmat}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Preferences and Goals */}
        <div className="space-y-4">
          <div>
            <div className="text-sm text-neutral-600 mb-1">Budget</div>
            <div className="text-neutral-900">{getBudgetLabel(profile.budget)}</div>
          </div>
          
          <div>
            <div className="text-sm text-neutral-600 mb-1">Preferred Countries</div>
            <div className="flex flex-wrap gap-2">
              {profile.preferences.countries.map(country => (
                <span
                  key={country}
                  className="px-3 py-1 bg-white border border-neutral-300 rounded-lg text-sm"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <div className="text-sm text-neutral-600 mb-1">Program Type</div>
            <div className="text-neutral-900">{profile.preferences.programType}</div>
          </div>
          
          <div>
            <div className="text-sm text-neutral-600 mb-1">Timeline</div>
            <div className="text-neutral-900">{getTimelineLabel(profile.timeline)}</div>
          </div>
          
          <div>
            <div className="text-sm text-neutral-600 mb-1">Goals</div>
            <div className="text-neutral-900 text-sm leading-relaxed">
              {profile.goals}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
