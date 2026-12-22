'use client';

import React from 'react';
import { FFMIResult } from '@/types/ffmi';
import { FFMI_CATEGORIES } from '@/constants/ffmi';
import { formatNumber } from '@/utils/formatNumber';

interface FFMIResultDisplayProps {
  result: FFMIResult;
}

const FFMIResultDisplay: React.FC<FFMIResultDisplayProps> = ({ result }) => {
  // Get category description
  const getCategoryDescription = () => {
    const category = FFMI_CATEGORIES.find(cat => cat.name === result.category);
    return category?.description || '';
  };

  return (
    <div id="ffmi-result" className="neumorph p-6 rounded-lg animate-fade-in">
      <h2>Your FFMI Results</h2>

      <div className="facts-row facts-row--figure">
        <span>
          Adjusted FFMI
          <span className="block text-sm font-normal">Normalized to 1.8m height</span>
        </span>
        <span>{result.adjustedFFMI}</span>
      </div>
      <div className="facts-row">
        <span>Classification</span>
        <span className="facts-mark">{result.category}</span>
      </div>
      <div className="facts-row">
        <span>FFMI (Raw)</span>
        <span>{result.ffmi}</span>
      </div>
      <div className="facts-row">
        <span>Lean Mass</span>
        <span>
          {formatNumber(result.leanMass, 1)} {result.weightUnit}
        </span>
      </div>
      <div className="facts-row">
        <span>Fat Mass</span>
        <span>
          {formatNumber(result.fatMass, 1)} {result.weightUnit}
        </span>
      </div>
      <p className="border-t border-ink pt-2">{getCategoryDescription()}</p>

      <div className="mt-6 border-t-4 border-ink pt-2">
        <h3>{result.isNatural ? 'Within Natural Range' : 'Above Typical Natural Limit'}</h3>
        <p className="mt-1">{result.naturalLimit}</p>
        <p className="mt-1 text-sm">
          Natural limit (adjusted FFMI ~25) based on research by Kouri et al. (1995) comparing
          drug-free and steroid-using athletes.
        </p>
      </div>

      <div className="mt-6 border-t-4 border-ink pt-2">
        <h3 className="mb-2">Understanding Your FFMI</h3>
        <div className="space-y-2">
          <p>
            Fat-Free Mass Index (FFMI) measures muscle mass relative to height, similar to how BMI
            measures total body mass. The adjusted FFMI normalizes for height differences, making it
            a better comparison tool.
          </p>
          <p>
            {result.adjustedFFMI < 20
              ? 'Your FFMI suggests you have average or below-average muscle development. With consistent resistance training and proper nutrition, you have significant potential for muscle growth.'
              : result.adjustedFFMI < 23
                ? 'Your FFMI indicates good muscle development. You have built a solid foundation and can continue to make natural progress with dedicated training.'
                : result.adjustedFFMI < 25
                  ? 'Your FFMI shows excellent muscle development. You are approaching or at the natural muscular potential for most individuals with good genetics and training.'
                  : result.adjustedFFMI < 26
                    ? 'Your FFMI is at the upper limit of what is typically achievable naturally. While possible with exceptional genetics and years of training, this level may raise questions about natural status.'
                    : 'Your FFMI exceeds the typical natural limit established by research. This level is rarely achieved without performance-enhancing substances, though exceptional genetic outliers may exist.'}
          </p>
          <p className="facts-note mt-6">
            Note: FFMI is a statistical tool, not a definitive test. Factors like measurement
            accuracy, hydration, and individual genetics affect results. Use this as one indicator
            among many when assessing muscle development.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FFMIResultDisplay;
