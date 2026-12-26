/**
 * Constants for GLP-1 / Semaglutide Calorie & Protein Calculator
 */

import { ActivityLevel } from '@/types/common';
import { GLP1Medication, GLP1Goal } from '@/types/glp1Calculator';

// Assumptions, not trial results. A 2025 joint advisory (Mozaffarian et al.)
// reports calorie reductions of 16-39% on GLP-1 drugs; these sit inside that range.
export const MEDICATION_INFO: Record<
  GLP1Medication,
  { name: string; brandNames: string[]; appetiteReduction: number; description: string }
> = {
  semaglutide: {
    name: 'Semaglutide',
    brandNames: ['Ozempic', 'Wegovy', 'Rybelsus'],
    appetiteReduction: 0.25,
    description: 'GLP-1 receptor agonist. Most commonly prescribed for weight management.',
  },
  tirzepatide: {
    name: 'Tirzepatide',
    brandNames: ['Mounjaro', 'Zepbound'],
    appetiteReduction: 0.3,
    description: 'Dual GIP/GLP-1 receptor agonist. May produce greater weight loss.',
  },
  liraglutide: {
    name: 'Liraglutide',
    brandNames: ['Victoza', 'Saxenda'],
    appetiteReduction: 0.2,
    description: 'First-generation GLP-1 agonist. Daily injection.',
  },
};

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  lightly_active: 1.375,
  moderately_active: 1.55,
  very_active: 1.725,
  extremely_active: 1.9,
};

// The 2025 joint advisory reports proposed targets of 1.2-1.6 g/kg a day during
// weight loss, or 80-120 g a day, because body weight overestimates needs in obesity.
export const PROTEIN_TARGETS: Record<GLP1Goal, { min: number; max: number }> = {
  'weight-loss': { min: 1.2, max: 1.6 }, // g per kg body weight
  maintenance: { min: 1.0, max: 1.4 },
  'muscle-preservation': { min: 1.4, max: 1.6 },
};

export const MAX_PROTEIN_GRAMS = 120;

// Low-intake markers, not safe minimums.
export const MINIMUM_CALORIES = {
  male: 1500,
  female: 1200,
};

export const FIBER_RANGE = { min: 25, max: 35 }; // grams per day

export const NUTRIENT_PRIORITIES = [
  'Protein at every meal',
  'Fiber-rich vegetables and whole grains',
  'Healthy fats from nuts, avocado, olive oil',
  'Foods with calcium, vitamin D, iron and B12',
  'Water rather than sugary drinks',
];

export const GLP1_WARNINGS = {
  lowCalorie:
    'This is a low calorie intake. Eating this little makes it harder to get enough protein, vitamins and minerals. Talk to your prescriber or a dietitian.',
  highProtein:
    'The protein range is a proposed target, not a settled guideline. Ask your clinician first if you have kidney disease.',
  hydration:
    'Vomiting and diarrhea on GLP-1 medications can cause dehydration. Contact your prescriber if you cannot keep fluids down.',
  exercise: 'Resistance training may help limit muscle loss while you lose weight.',
  medical:
    'This calculator provides general guidance. Always follow your prescribing physician’s recommendations.',
};

export const MEDICATION_LABELS: Record<GLP1Medication, string> = {
  semaglutide: 'Semaglutide (Ozempic/Wegovy)',
  tirzepatide: 'Tirzepatide (Mounjaro/Zepbound)',
  liraglutide: 'Liraglutide (Saxenda/Victoza)',
};

export const GOAL_LABELS: Record<GLP1Goal, string> = {
  'weight-loss': 'Weight Loss',
  maintenance: 'Weight Maintenance',
  'muscle-preservation': 'Muscle Preservation',
};

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: 'Sedentary (little or no exercise)',
  lightly_active: 'Lightly Active (1-3 days/week)',
  moderately_active: 'Moderately Active (3-5 days/week)',
  very_active: 'Very Active (6-7 days/week)',
  extremely_active: 'Extremely Active (2x per day)',
};
