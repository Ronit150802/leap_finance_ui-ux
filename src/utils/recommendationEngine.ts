import { UserProfile } from '../App';

export interface Recommendation {
  university: string;
  program: string;
  location: string;
  category: 'Safe' | 'Target' | 'Ambitious';
  matchLevel: 'Strong' | 'Good' | 'Reach';
  tuition: number;
  factors: {
    gpaBandFit: string;
    roi: string;
    programStrength: string;
    competition: string;
    budgetFit: string;
    testScoreReq: string;
  };
  highlights: string[];
}

// Mock university database
const universities = [
  // USA Universities
  {
    name: 'Stanford University',
    program: 'MS in Computer Science',
    location: 'California, USA',
    tuition: 55000,
    minGPA: 8.5,
    country: 'USA',
    competitiveness: 'very-high',
    programStrength: 'Excellent',
    roi: 'Very High'
  },
  {
    name: 'Carnegie Mellon University',
    program: 'MS in Computer Science',
    location: 'Pennsylvania, USA',
    tuition: 52000,
    minGPA: 8.3,
    country: 'USA',
    competitiveness: 'very-high',
    programStrength: 'Excellent',
    roi: 'Very High'
  },
  {
    name: 'University of Michigan',
    program: 'MS in Computer Science',
    location: 'Michigan, USA',
    tuition: 48000,
    minGPA: 7.8,
    country: 'USA',
    competitiveness: 'high',
    programStrength: 'Excellent',
    roi: 'High'
  },
  {
    name: 'Arizona State University',
    program: 'MS in Computer Science',
    location: 'Arizona, USA',
    tuition: 32000,
    minGPA: 7.0,
    country: 'USA',
    competitiveness: 'moderate',
    programStrength: 'Good',
    roi: 'Good'
  },
  {
    name: 'University of Texas Dallas',
    program: 'MS in Computer Science',
    location: 'Texas, USA',
    tuition: 28000,
    minGPA: 7.2,
    country: 'USA',
    competitiveness: 'moderate',
    programStrength: 'Good',
    roi: 'Good'
  },

  // UK Universities
  {
    name: 'University of Oxford',
    program: 'MSc in Computer Science',
    location: 'Oxford, UK',
    tuition: 42000,
    minGPA: 8.5,
    country: 'UK',
    competitiveness: 'very-high',
    programStrength: 'Excellent',
    roi: 'Very High'
  },
  {
    name: 'Imperial College London',
    program: 'MSc in Computing',
    location: 'London, UK',
    tuition: 40000,
    minGPA: 8.0,
    country: 'UK',
    competitiveness: 'very-high',
    programStrength: 'Excellent',
    roi: 'High'
  },
  {
    name: 'University of Edinburgh',
    program: 'MSc in Computer Science',
    location: 'Edinburgh, UK',
    tuition: 35000,
    minGPA: 7.5,
    country: 'UK',
    competitiveness: 'high',
    programStrength: 'Very Good',
    roi: 'Good'
  },
  {
    name: 'University of Manchester',
    program: 'MSc in Computer Science',
    location: 'Manchester, UK',
    tuition: 30000,
    minGPA: 7.0,
    country: 'UK',
    competitiveness: 'moderate',
    programStrength: 'Good',
    roi: 'Good'
  },

  // Canada Universities
  {
    name: 'University of Toronto',
    program: 'MSc in Computer Science',
    location: 'Toronto, Canada',
    tuition: 45000,
    minGPA: 8.2,
    country: 'Canada',
    competitiveness: 'very-high',
    programStrength: 'Excellent',
    roi: 'High'
  },
  {
    name: 'University of British Columbia',
    program: 'MSc in Computer Science',
    location: 'Vancouver, Canada',
    tuition: 38000,
    minGPA: 7.8,
    country: 'Canada',
    competitiveness: 'high',
    programStrength: 'Very Good',
    roi: 'Good'
  },
  {
    name: 'University of Waterloo',
    program: 'MEng in Computer Science',
    location: 'Waterloo, Canada',
    tuition: 35000,
    minGPA: 7.5,
    country: 'Canada',
    competitiveness: 'high',
    programStrength: 'Very Good',
    roi: 'Good'
  },

  // Australia Universities
  {
    name: 'University of Melbourne',
    program: 'Master of Computer Science',
    location: 'Melbourne, Australia',
    tuition: 40000,
    minGPA: 7.5,
    country: 'Australia',
    competitiveness: 'high',
    programStrength: 'Very Good',
    roi: 'Good'
  },
  {
    name: 'Australian National University',
    program: 'Master of Computing',
    location: 'Canberra, Australia',
    tuition: 38000,
    minGPA: 7.3,
    country: 'Australia',
    competitiveness: 'high',
    programStrength: 'Very Good',
    roi: 'Good'
  },

  // Germany Universities
  {
    name: 'Technical University of Munich',
    program: 'MS in Computer Science',
    location: 'Munich, Germany',
    tuition: 3000,
    minGPA: 7.5,
    country: 'Germany',
    competitiveness: 'high',
    programStrength: 'Excellent',
    roi: 'Very High'
  },
  {
    name: 'RWTH Aachen University',
    program: 'MS in Computer Science',
    location: 'Aachen, Germany',
    tuition: 2500,
    minGPA: 7.0,
    country: 'Germany',
    competitiveness: 'moderate',
    programStrength: 'Very Good',
    roi: 'High'
  },

  // Singapore Universities
  {
    name: 'National University of Singapore',
    program: 'Master of Computing',
    location: 'Singapore',
    tuition: 35000,
    minGPA: 8.0,
    country: 'Singapore',
    competitiveness: 'very-high',
    programStrength: 'Excellent',
    roi: 'High'
  },
  {
    name: 'Nanyang Technological University',
    program: 'MSc in Computer Science',
    location: 'Singapore',
    tuition: 32000,
    minGPA: 7.5,
    country: 'Singapore',
    competitiveness: 'high',
    programStrength: 'Very Good',
    roi: 'Good'
  }
];

function parseGPA(gpaString: string): number {
  // Parse GPA from various formats
  const cleanedGPA = gpaString.replace(/[^\d.]/g, '');
  const gpa = parseFloat(cleanedGPA);
  
  // Convert percentage to GPA if needed
  if (gpa > 10) {
    return (gpa / 100) * 10; // Convert percentage to 10-point scale
  }
  
  return gpa;
}

function getBudgetRange(budget: string): { min: number; max: number } {
  const budgetRanges: Record<string, { min: number; max: number }> = {
    'under-20k': { min: 0, max: 20000 },
    '20k-40k': { min: 20000, max: 40000 },
    '40k-60k': { min: 40000, max: 60000 },
    'above-60k': { min: 60000, max: 999999 }
  };
  
  return budgetRanges[budget] || { min: 0, max: 999999 };
}

function calculateMatchLevel(userGPA: number, minGPA: number, competitiveness: string): 'Strong' | 'Good' | 'Reach' {
  const gpaDiff = userGPA - minGPA;
  
  if (competitiveness === 'very-high') {
    if (gpaDiff >= 0.3) return 'Good';
    if (gpaDiff >= 0) return 'Reach';
    return 'Reach';
  } else if (competitiveness === 'high') {
    if (gpaDiff >= 0.5) return 'Strong';
    if (gpaDiff >= 0.2) return 'Good';
    return 'Reach';
  } else {
    if (gpaDiff >= 0.5) return 'Strong';
    if (gpaDiff >= 0) return 'Good';
    return 'Reach';
  }
}

function determineCategory(matchLevel: 'Strong' | 'Good' | 'Reach', competitiveness: string): 'Safe' | 'Target' | 'Ambitious' {
  if (matchLevel === 'Strong') return 'Safe';
  if (matchLevel === 'Reach' || competitiveness === 'very-high') return 'Ambitious';
  return 'Target';
}

function getBudgetFit(tuition: number, budgetRange: { min: number; max: number }): string {
  if (tuition <= budgetRange.max * 0.7) return 'Excellent';
  if (tuition <= budgetRange.max) return 'Good';
  if (tuition <= budgetRange.max * 1.2) return 'Stretch';
  return 'Over Budget';
}

function getGPABandFit(userGPA: number, minGPA: number): string {
  const diff = userGPA - minGPA;
  if (diff >= 0.5) return 'Well Above';
  if (diff >= 0.2) return 'Above Average';
  if (diff >= 0) return 'Meets Requirement';
  if (diff >= -0.2) return 'Slightly Below';
  return 'Below';
}

function getTestScoreReq(profile: UserProfile): string {
  if (profile.ielts || profile.toefl) return 'Met';
  if (profile.studyLevel === 'PhD') return 'Required';
  return 'Recommended';
}

function generateHighlights(uni: any, profile: UserProfile, budgetFit: string): string[] {
  const highlights: string[] = [];
  
  if (budgetFit === 'Excellent') highlights.push('Budget-friendly');
  if (uni.roi === 'Very High') highlights.push('Excellent ROI');
  if (uni.programStrength === 'Excellent') highlights.push('Top-ranked program');
  if (uni.country === 'Germany' && uni.tuition < 5000) highlights.push('Low tuition fees');
  if (profile.preferences.programType === 'Research-Focused' && profile.studyLevel === 'PhD') {
    highlights.push('Strong research focus');
  }
  
  return highlights;
}

export function generateRecommendations(profile: UserProfile): Recommendation[] {
  const userGPA = parseGPA(profile.gpa);
  const budgetRange = getBudgetRange(profile.budget);
  const preferredCountries = profile.preferences.countries;
  
  // Filter universities by country preference
  let filteredUniversities = universities.filter(uni => 
    preferredCountries.includes(uni.country)
  );
  
  // If no universities match country preference, use all
  if (filteredUniversities.length === 0) {
    filteredUniversities = universities;
  }
  
  // Generate recommendations with scoring
  const recommendations: Recommendation[] = filteredUniversities.map(uni => {
    const matchLevel = calculateMatchLevel(userGPA, uni.minGPA, uni.competitiveness);
    const category = determineCategory(matchLevel, uni.competitiveness);
    const budgetFit = getBudgetFit(uni.tuition, budgetRange);
    const gpaBandFit = getGPABandFit(userGPA, uni.minGPA);
    const testScoreReq = getTestScoreReq(profile);
    const highlights = generateHighlights(uni, profile, budgetFit);
    
    return {
      university: uni.name,
      program: uni.program,
      location: uni.location,
      category,
      matchLevel,
      tuition: uni.tuition,
      factors: {
        gpaBandFit,
        roi: uni.roi,
        programStrength: uni.programStrength,
        competition: uni.competitiveness === 'very-high' ? 'Very High' : uni.competitiveness === 'high' ? 'High' : 'Moderate',
        budgetFit,
        testScoreReq
      },
      highlights
    };
  });
  
  // Sort by category and match level
  const categoryOrder = { 'Safe': 0, 'Target': 1, 'Ambitious': 2 };
  const matchOrder = { 'Strong': 0, 'Good': 1, 'Reach': 2 };
  
  recommendations.sort((a, b) => {
    if (categoryOrder[a.category] !== categoryOrder[b.category]) {
      return categoryOrder[a.category] - categoryOrder[b.category];
    }
    return matchOrder[a.matchLevel] - matchOrder[b.matchLevel];
  });
  
  // Return top 9 recommendations (3 per category ideally)
  const safe = recommendations.filter(r => r.category === 'Safe').slice(0, 3);
  const target = recommendations.filter(r => r.category === 'Target').slice(0, 3);
  const ambitious = recommendations.filter(r => r.category === 'Ambitious').slice(0, 3);
  
  return [...safe, ...target, ...ambitious];
}
