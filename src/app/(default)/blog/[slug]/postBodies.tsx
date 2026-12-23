import React from 'react';
import dynamic from 'next/dynamic';

/**
 * Lazy post bodies by slug. Kept apart from the post shell so the shell can be
 * tested with a stand-in body instead of loading every post.
 *
 * No `loading` option: it adds a Suspense boundary, which ships the fallback in
 * <main> and hides the post at the end of the HTML.
 */
export const POST_BODIES: Record<string, React.ComponentType<Record<string, never>>> = {
  'measuring-body-fat': dynamic(() => import('@/app/blog/measuring-body-fat/content')),
  'tdee-explained': dynamic(() => import('@/app/blog/tdee-explained/content')),
  'understanding-absi': dynamic(() => import('@/app/blog/understanding-absi/content')),
  'understanding-body-fat-percentage': dynamic(
    () => import('@/app/blog/understanding-body-fat-percentage/content')
  ),
  'waist-to-hip-ratio-guide': dynamic(() => import('@/app/blog/waist-to-hip-ratio-guide/content')),
  'calorie-deficit-myths': dynamic(() => import('@/app/blog/calorie-deficit-myths/content')),
  'best-smart-scales-body-composition': dynamic(
    () => import('@/app/blog/best-smart-scales-body-composition/content')
  ),
  'best-fitness-trackers-calorie-tracking': dynamic(
    () => import('@/app/blog/best-fitness-trackers-calorie-tracking/content')
  ),
  'best-kitchen-scales-portion-control': dynamic(
    () => import('@/app/blog/best-kitchen-scales-portion-control/content')
  ),
  'best-fitness-apps-macro-tracking': dynamic(
    () => import('@/app/blog/best-fitness-apps-macro-tracking/content')
  ),
  'meal-delivery-services-weight-loss': dynamic(
    () => import('@/app/blog/meal-delivery-services-weight-loss/content')
  ),
  'best-supplements-fitness-goals': dynamic(
    () => import('@/app/blog/best-supplements-fitness-goals/content')
  ),
  'best-home-gym-equipment-beginners': dynamic(
    () => import('@/app/blog/best-home-gym-equipment-beginners/content')
  ),
  'best-running-shoes-weight-loss': dynamic(
    () => import('@/app/blog/best-running-shoes-weight-loss/content')
  ),
  'best-resistance-bands-strength-training': dynamic(
    () => import('@/app/blog/best-resistance-bands-strength-training/content')
  ),
  'best-body-tape-measures-composition': dynamic(
    () => import('@/app/blog/best-body-tape-measures-composition/content')
  ),
  'best-protein-bars-on-the-go': dynamic(
    () => import('@/app/blog/best-protein-bars-on-the-go/content')
  ),
  'best-foam-rollers-recovery': dynamic(
    () => import('@/app/blog/best-foam-rollers-recovery/content')
  ),
  'best-adjustable-dumbbells-home-gym': dynamic(
    () => import('@/app/blog/best-adjustable-dumbbells-home-gym/content')
  ),
  'best-water-bottles-hydration-tracking': dynamic(
    () => import('@/app/blog/best-water-bottles-hydration-tracking/content')
  ),
  'best-jump-ropes-cardio-weight-loss': dynamic(
    () => import('@/app/blog/best-jump-ropes-cardio-weight-loss/content')
  ),
  'best-pull-up-bars-home-fitness': dynamic(
    () => import('@/app/blog/best-pull-up-bars-home-fitness/content')
  ),
  'best-kettlebells-full-body-workouts': dynamic(
    () => import('@/app/blog/best-kettlebells-full-body-workouts/content')
  ),
  'best-workout-headphones-gym': dynamic(
    () => import('@/app/blog/best-workout-headphones-gym/content')
  ),
  'best-blender-bottles-protein-shakes': dynamic(
    () => import('@/app/blog/best-blender-bottles-protein-shakes/content')
  ),
  'best-heart-rate-monitors-training': dynamic(
    () => import('@/app/blog/best-heart-rate-monitors-training/content')
  ),
  'best-treadmills-home-weight-loss': dynamic(
    () => import('@/app/blog/best-treadmills-home-weight-loss/content')
  ),
  'best-pre-workout-supplements-energy': dynamic(
    () => import('@/app/blog/best-pre-workout-supplements-energy/content')
  ),
  'best-rowing-machines-full-body': dynamic(
    () => import('@/app/blog/best-rowing-machines-full-body/content')
  ),
  'best-creatine-supplements-muscle-gain': dynamic(
    () => import('@/app/blog/best-creatine-supplements-muscle-gain/content')
  ),
  'best-weight-benches-home-gym': dynamic(
    () => import('@/app/blog/best-weight-benches-home-gym/content')
  ),
  'best-exercise-bikes-weight-loss': dynamic(
    () => import('@/app/blog/best-exercise-bikes-weight-loss/content')
  ),
  'best-yoga-mats-home-workouts': dynamic(
    () => import('@/app/blog/best-yoga-mats-home-workouts/content')
  ),
  'best-ab-rollers-core-training': dynamic(
    () => import('@/app/blog/best-ab-rollers-core-training/content')
  ),
  'best-barbell-weight-sets-home-gym': dynamic(
    () => import('@/app/blog/best-barbell-weight-sets-home-gym/content')
  ),
  'best-compression-gear-recovery': dynamic(
    () => import('@/app/blog/best-compression-gear-recovery/content')
  ),
  'best-massage-guns-recovery': dynamic(
    () => import('@/app/blog/best-massage-guns-recovery/content')
  ),
  'best-meal-prep-containers-weight-loss': dynamic(
    () => import('@/app/blog/best-meal-prep-containers-weight-loss/content')
  ),
  'best-workout-gloves-weightlifting': dynamic(
    () => import('@/app/blog/best-workout-gloves-weightlifting/content')
  ),
  'best-gym-bags-workout-gear': dynamic(
    () => import('@/app/blog/best-gym-bags-workout-gear/content')
  ),
  'best-fitness-trackers-kids': dynamic(
    () => import('@/app/blog/best-fitness-trackers-kids/content')
  ),
  'best-sleep-trackers-recovery': dynamic(
    () => import('@/app/blog/best-sleep-trackers-recovery/content')
  ),
  'cardio-vs-weights-fat-loss': dynamic(
    () => import('@/app/blog/cardio-vs-weights-fat-loss/content')
  ),
  'counting-calories-vs-tracking-macros': dynamic(
    () => import('@/app/blog/counting-calories-vs-tracking-macros/content')
  ),
  'heart-rate-zones-explained-training': dynamic(
    () => import('@/app/blog/heart-rate-zones-explained-training/content')
  ),
  'how-fast-can-you-build-muscle': dynamic(
    () => import('@/app/blog/how-fast-can-you-build-muscle/content')
  ),
  'how-to-measure-body-fat-at-home': dynamic(
    () => import('@/app/blog/how-to-measure-body-fat-at-home/content')
  ),
  'treadmill-vs-exercise-bike-calories': dynamic(
    () => import('@/app/blog/treadmill-vs-exercise-bike-calories/content')
  ),
  'adjustable-dumbbells-vs-barbell-home-gym': dynamic(
    () => import('@/app/blog/adjustable-dumbbells-vs-barbell-home-gym/content')
  ),
  'smart-scale-vs-body-fat-calipers': dynamic(
    () => import('@/app/blog/smart-scale-vs-body-fat-calipers/content')
  ),
  // GLP-1 Niche Hub
  'complete-guide-glp1-weight-loss': dynamic(
    () => import('@/app/blog/complete-guide-glp1-weight-loss/content')
  ),
  'glp1-side-effects-what-to-expect': dynamic(
    () => import('@/app/blog/glp1-side-effects-what-to-expect/content')
  ),
  'ozempic-vs-wegovy-vs-mounjaro-comparison': dynamic(
    () => import('@/app/blog/ozempic-vs-wegovy-vs-mounjaro-comparison/content')
  ),
  // ACFT Niche Hub
  'complete-acft-guide': dynamic(() => import('@/app/blog/complete-acft-guide/content')),
  'acft-training-plan-event-breakdown': dynamic(
    () => import('@/app/blog/acft-training-plan-event-breakdown/content')
  ),
  'acft-scoring-standards-what-you-need': dynamic(
    () => import('@/app/blog/acft-scoring-standards-what-you-need/content')
  ),
  // Educational Deep Guides
  'science-of-tdee-energy-expenditure': dynamic(
    () => import('@/app/blog/science-of-tdee-energy-expenditure/content')
  ),
  'body-composition-beyond-bmi': dynamic(
    () => import('@/app/blog/body-composition-beyond-bmi/content')
  ),
  'evidence-based-weight-loss-guide': dynamic(
    () => import('@/app/blog/evidence-based-weight-loss-guide/content')
  ),
  'complete-guide-to-macronutrients': dynamic(
    () => import('@/app/blog/complete-guide-to-macronutrients/content')
  ),
  'heart-rate-training-science': dynamic(
    () => import('@/app/blog/heart-rate-training-science/content')
  ),
  'sleep-recovery-science': dynamic(() => import('@/app/blog/sleep-recovery-science/content')),
  'hydration-science-how-much-water': dynamic(
    () => import('@/app/blog/hydration-science-how-much-water/content')
  ),
  'calorie-counting-does-it-work': dynamic(
    () => import('@/app/blog/calorie-counting-does-it-work/content')
  ),
  'pregnancy-nutrition-guide': dynamic(
    () => import('@/app/blog/pregnancy-nutrition-guide/content')
  ),
  'metabolic-adaptation-plateaus': dynamic(
    () => import('@/app/blog/metabolic-adaptation-plateaus/content')
  ),
  'vo2-max-longevity-biomarker': dynamic(
    () => import('@/app/blog/vo2-max-longevity-biomarker/content')
  ),
  'body-surface-area-explained': dynamic(
    () => import('@/app/blog/body-surface-area-explained/content')
  ),
  'how-much-caffeine-is-too-much': dynamic(
    () => import('@/app/blog/how-much-caffeine-is-too-much/content')
  ),
  'normal-resting-heart-rate': dynamic(
    () => import('@/app/blog/normal-resting-heart-rate/content')
  ),
};
