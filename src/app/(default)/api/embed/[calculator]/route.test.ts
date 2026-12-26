/**
 * @vitest-environment jsdom
 */
import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { defined } from '@/test-utils/defined';
import { GET } from './route';
import { MIFFLIN_BMR_JS } from './mifflinBmrJs';
import { calculateNavyMethodBodyFat } from '@/utils/calculators/bodyFat';
import { calculateBMR } from '@/utils/calculators/tdee';

function makeRequest(path: string): NextRequest {
  return new NextRequest(`http://localhost${path}`, { method: 'GET' });
}

function makeParams(calculator: string): { params: Promise<{ calculator: string }> } {
  return { params: Promise.resolve({ calculator }) };
}

describe('GET /api/embed/[calculator]', () => {
  it('returns embeddable HTML for supported calculators', async () => {
    const res = await GET(makeRequest('/api/embed/bmi'), makeParams('bmi'));
    const html = await res.text();

    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toContain('text/html');
    // Framing/CSP headers are enforced by middleware in production.
    expect(res.headers.get('X-Frame-Options')).toBeNull();
    expect(res.headers.get('Content-Security-Policy')).toBeNull();
    expect(res.headers.get('Cache-Control')).toContain('max-age=3600');
    expect(html).toContain('<title>BMI Calculator - HealthCalc</title>');
    expect(html).toContain('Powered by <a href="https://www.healthcalc.xyz/bmi"');
    expect(html).toContain('background: #f0f0f3;');
  });

  it('uses dark theme styles when theme=dark', async () => {
    const res = await GET(makeRequest('/api/embed/bmi?theme=dark'), makeParams('bmi'));
    const html = await res.text();

    expect(res.status).toBe(200);
    expect(html).toContain('background: #1a1a2e;');
  });

  it('falls back to light theme for unknown theme values', async () => {
    const res = await GET(makeRequest('/api/embed/bmi?theme=retro'), makeParams('bmi'));
    const html = await res.text();

    expect(res.status).toBe(200);
    expect(html).toContain('background: #f0f0f3;');
    expect(html).not.toContain('background: #1a1a2e;');
  });

  it('returns 404 and escapes calculator name for unsupported calculators', async () => {
    const calculator = '<img src=x onerror=alert(1)>';
    const res = await GET(makeRequest('/api/embed/does-not-exist'), makeParams(calculator));
    const html = await res.text();

    expect(res.status).toBe(404);
    expect(res.headers.get('Content-Type')).toContain('text/html');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
    expect(html).toContain('Use one of: bmi, tdee, body-fat, calorie-deficit');
  });

  it('keeps the embedded BMR snippet in sync with the canonical implementation', () => {
    const evaluateSnippet = (gender: string, age: number, height: number, weight: number): number =>
      new Function('gender', 'age', 'height', 'weight', `${MIFFLIN_BMR_JS}\nreturn bmr;`)(
        gender,
        age,
        height,
        weight
      ) as number;

    const samples: Array<['male' | 'female', number, number, number]> = [
      ['male', 30, 175, 70],
      ['female', 45, 160, 58],
      ['male', 64, 182, 95],
      ['female', 19, 168, 49],
    ];

    for (const [gender, age, height, weight] of samples) {
      expect(evaluateSnippet(gender, age, height, weight)).toBeCloseTo(
        calculateBMR(gender, age, weight, height),
        6
      );
    }
  });

  it.each([
    // 90 cm waist, 38 cm neck, 175 cm tall: 495 / 1.05172 - 450 = 20.7
    { gender: 'male', waist: 90, neck: 38, height: 175, hip: undefined, expected: 20.7 },
    // 76 cm waist, 33 cm neck, 98 cm hips, 165 cm tall: 495 / 1.03354 - 450 = 28.9
    { gender: 'female', waist: 76, neck: 33, height: 165, hip: 98, expected: 28.9 },
  ] as const)(
    'gives the same Navy body fat as the site for a $gender',
    async ({ gender, waist, neck, height, hip, expected }) => {
      const res = await GET(makeRequest('/api/embed/body-fat'), makeParams('body-fat'));
      const html = await res.text();
      document.documentElement.innerHTML = html;
      const fields = { gender, waist, neck, height, hip: hip ?? '' };
      for (const [id, value] of Object.entries(fields)) {
        document.querySelector<HTMLInputElement | HTMLSelectElement>(`#${id}`)!.value =
          String(value);
      }

      const script = defined(/<script>([\s\S]*?)<\/script>/.exec(html)?.[1]);
      const result = new Function(`${script}\nreturn calculate();`)() as { value: string };

      expect(result.value).toBe(`${expected}%`);
      expect(calculateNavyMethodBodyFat(gender, waist, neck, height, hip)).toBeCloseTo(expected, 1);
    }
  );
});
