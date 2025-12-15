import { UserProfile } from '../App';
import { generateRecommendations } from '../utils/recommendationEngine';
import { TrendingUp, Target, Zap } from 'lucide-react';

interface Props {
  profile: UserProfile;
}

export function Recommendations({ profile }: Props) {
  const recommendations = generateRecommendations(profile);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Safe':
        return <Target className="w-5 h-5" />;
      case 'Target':
        return <TrendingUp className="w-5 h-5" />;
      case 'Ambitious':
        return <Zap className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Safe':
        return 'bg-green-50 border-green-200 text-green-900';
      case 'Target':
        return 'bg-blue-50 border-blue-200 text-blue-900';
      case 'Ambitious':
        return 'bg-purple-50 border-purple-200 text-purple-900';
      default:
        return 'bg-neutral-50 border-neutral-200 text-neutral-900';
    }
  };

  const getMatchColor = (match: string) => {
    switch (match) {
      case 'Strong':
        return 'text-green-700';
      case 'Good':
        return 'text-blue-700';
      case 'Reach':
        return 'text-purple-700';
      default:
        return 'text-neutral-700';
    }
  };

  const categories = ['Safe', 'Target', 'Ambitious'];

  return (
    <div>
      <h2 className="mb-2">Your University Recommendations</h2>
      <p className="text-neutral-600 mb-8">
        Based on your profile, here are personalized matches across three categories
      </p>

      <div className="space-y-8">
        {categories.map(category => {
          const categoryRecs = recommendations.filter(r => r.category === category);
          
          return (
            <div key={category}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg ${getCategoryColor(category)}`}>
                  {getCategoryIcon(category)}
                </div>
                <div>
                  <h3 className="text-lg">{category} Schools</h3>
                  <p className="text-sm text-neutral-600">
                    {category === 'Safe' && 'Strong likelihood of admission'}
                    {category === 'Target' && 'Well-matched to your profile'}
                    {category === 'Ambitious' && 'Competitive reach schools'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {categoryRecs.map((rec, index) => (
                  <div
                    key={index}
                    className="bg-white border border-neutral-200 rounded-xl p-6 hover:border-neutral-400 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4>{rec.university}</h4>
                        <p className="text-neutral-600 text-sm mt-1">{rec.program}</p>
                        <p className="text-neutral-500 text-sm">{rec.location}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-sm ${getMatchColor(rec.matchLevel)}`}>
                          {rec.matchLevel} Match
                        </div>
                        <div className="text-neutral-900 mt-1">
                          ${rec.tuition.toLocaleString()}/year
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-neutral-600">GPA Band Fit</span>
                          <span className="text-neutral-900">{rec.factors.gpaBandFit}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-neutral-600">Program Strength</span>
                          <span className="text-neutral-900">{rec.factors.programStrength}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-neutral-600">Competition Level</span>
                          <span className="text-neutral-900">{rec.factors.competition}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-neutral-600">Budget Fit</span>
                          <span className="text-neutral-900">{rec.factors.budgetFit}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-neutral-600">ROI Rating</span>
                          <span className="text-neutral-900">{rec.factors.roi}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-neutral-600">Test Score Req</span>
                          <span className="text-neutral-900">{rec.factors.testScoreReq}</span>
                        </div>
                      </div>
                    </div>

                    {rec.highlights && rec.highlights.length > 0 && (
                      <div className="pt-4 border-t border-neutral-100">
                        <div className="flex flex-wrap gap-2">
                          {rec.highlights.map((highlight, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
