'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { jsPDF } from 'jspdf';
import AuthSavedResultsProviders from '@/components/providers/AuthSavedResultsProviders';
import Breadcrumb from '@/components/Breadcrumb';
import { useSavedResults } from '@/context/SavedResultsContext';
import { useLocale } from '@/context/LocaleContext';
import { CALCULATOR_METRICS, extractMetricValue } from '@/constants/calculatorMetrics';
import { createLogger } from '@/utils/logger';
import { estimateMetricPercentile } from '@/utils/metricPercentiles';
import { latestTwoByDate } from '@/utils/latestByDate';
import { formatDisplayDate, formatNumber, formatOrdinal } from '@/utils/formatNumber';

interface ReportSectionConfig {
  id: string;
  title: string;
  description: string;
  calculatorSlugs: string[];
}

interface ReportRow {
  calculatorSlug: string;
  label: string;
  unit?: string;
  latestValue: number;
  previousValue?: number;
  trendDelta?: number;
  percentile?: number;
  healthyRangeText: string;
  lastUpdated: string;
}

interface ReportSection extends ReportSectionConfig {
  rows: ReportRow[];
}

const logger = createLogger({ component: 'ReportPageClient' });

const REPORT_SECTIONS: ReportSectionConfig[] = [
  {
    id: 'body',
    title: 'Body Composition',
    description: 'Weight status, fat profile, and body composition signals.',
    calculatorSlugs: ['bmi', 'body-fat', 'lean-body-mass', 'ffmi', 'ideal-weight'],
  },
  {
    id: 'nutrition',
    title: 'Nutrition',
    description: 'Calorie and macro targets connected to your current goals.',
    calculatorSlugs: ['macro', 'protein', 'calorie-deficit', 'tdee', 'bmr'],
  },
  {
    id: 'cardio',
    title: 'Cardiovascular Fitness',
    description: 'Heart and endurance markers that influence long-term health.',
    calculatorSlugs: ['vo2-max', 'resting-heart-rate', 'max-heart-rate'],
  },
  {
    id: 'hydration',
    title: 'Hydration & Recovery',
    description: 'Hydration and recovery metrics supporting day-to-day performance.',
    calculatorSlugs: ['water-intake', 'sleep'],
  },
];

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return formatDisplayDate(date);
}

function formatValue(value: number): string {
  return formatNumber(value, Number.isInteger(value) ? 0 : 1);
}

function toHealthyRangeText(slug: string, value: number): string {
  const metric = CALCULATOR_METRICS[slug];
  const range = metric?.healthyRange;
  if (!range) return 'No fixed range';

  if (value < range.min) {
    return `Below target (${range.min}-${range.max})`;
  }

  if (value > range.max) {
    return `Above target (${range.min}-${range.max})`;
  }

  return `In target (${range.min}-${range.max})`;
}

function ensurePdfSpace(doc: jsPDF, y: number, neededHeight: number, margin: number): number {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y + neededHeight <= pageHeight - margin) {
    return y;
  }

  doc.addPage();
  return margin;
}

function drawWrappedPdfText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight = 13
): number {
  const linesRaw = doc.splitTextToSize(text, maxWidth);
  const lines = Array.isArray(linesRaw) ? linesRaw : [linesRaw];
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

async function exportReportPdf(
  summary: {
    totalEntries: number;
    calculatorsTracked: number;
    generatedAt: string;
  },
  sections: ReportSection[]
): Promise<void> {
  const { jsPDF: JsPdfClass } = await import('jspdf');
  const doc = new JsPdfClass({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const margin = 44;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - margin * 2;

  let y = margin;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(15, 23, 42);
  doc.text('HealthCalc Report', margin, y);
  y += 28;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(71, 85, 105);
  y = drawWrappedPdfText(
    doc,
    `Generated ${formatDate(summary.generatedAt)} | ${summary.totalEntries} saved entries | ${summary.calculatorsTracked} calculators tracked`,
    margin,
    y,
    contentWidth,
    14
  );
  y += 14;

  for (const section of sections) {
    y = ensurePdfSpace(doc, y, 72, margin);

    doc.setDrawColor(203, 213, 225);
    doc.line(margin, y - 8, pageWidth - margin, y - 8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.setTextColor(15, 23, 42);
    doc.text(section.title, margin, y + 12);
    y += 30;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    y = drawWrappedPdfText(doc, section.description, margin, y, contentWidth, 13);
    y += 8;

    if (section.rows.length === 0) {
      y = ensurePdfSpace(doc, y, 22, margin);
      doc.setTextColor(100, 116, 139);
      doc.text('No saved metrics in this section yet.', margin, y);
      y += 18;
      continue;
    }

    for (const row of section.rows) {
      y = ensurePdfSpace(doc, y, 56, margin);

      const latestValue = `${formatValue(row.latestValue)}${row.unit ? ` ${row.unit}` : ''}`;
      const trendValue =
        typeof row.trendDelta === 'number'
          ? `${row.trendDelta >= 0 ? '+' : ''}${formatValue(row.trendDelta)}${row.unit ? ` ${row.unit}` : ''}`
          : 'No prior value';
      const percentileText =
        typeof row.percentile === 'number' ? formatOrdinal(row.percentile) : 'Unavailable';

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      y = drawWrappedPdfText(doc, `${row.label}: ${latestValue}`, margin, y, contentWidth);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(51, 65, 85);
      y = drawWrappedPdfText(
        doc,
        `Trend: ${trendValue} | Percentile (est.): ${percentileText} | Status: ${row.healthyRangeText} | Updated: ${formatDate(row.lastUpdated)}`,
        margin + 10,
        y + 2,
        contentWidth - 10,
        12
      );
      y += 8;
    }
  }

  y = ensurePdfSpace(doc, y, 48, margin);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  drawWrappedPdfText(
    doc,
    'Educational use only. Review with a licensed healthcare professional before changing treatment, nutrition, or training plans.',
    margin,
    y,
    contentWidth,
    11
  );

  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text(`Page ${page} of ${pageCount}`, pageWidth - margin, pageHeight - 18, {
      align: 'right',
    });
  }

  const dateStamp = new Date().toISOString().slice(0, 10);
  doc.save(`healthcheck-report-${dateStamp}.pdf`);
}

const REPORT_STARTER_CALCULATORS = [
  { slug: '/bmi', name: 'BMI Calculator', description: 'Body mass index and healthy weight range' },
  {
    slug: '/body-fat',
    name: 'Body Fat Calculator',
    description: 'Body fat percentage from tape measurements',
  },
  {
    slug: '/tdee',
    name: 'TDEE Calculator',
    description: 'Daily calories burned at your activity level',
  },
  {
    slug: '/blood-pressure',
    name: 'Blood Pressure Calculator',
    description: 'Where a reading sits against clinical categories',
  },
] as const;

function ReportPageClientContent(): React.JSX.Element {
  const { savedResults } = useSavedResults();
  const { localizePath } = useLocale();
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfError, setPdfError] = useState('');

  const reportRowsBySection = useMemo<ReportSection[]>(() => {
    const groupedBySlug = new Map<string, { value: number; date: string; isChild: boolean }[]>();

    for (const result of savedResults) {
      const value = extractMetricValue(result.calculatorType, result.data);
      if (value === undefined) continue;

      const current = groupedBySlug.get(result.calculatorType) ?? [];
      current.push({ value, date: result.date, isChild: result.data.isChild === true });
      groupedBySlug.set(result.calculatorType, current);
    }

    return REPORT_SECTIONS.map(section => {
      const rows: ReportRow[] = [];

      for (const slug of section.calculatorSlugs) {
        const points = groupedBySlug.get(slug);
        if (!points || points.length === 0) continue;

        const [latest, previous] = latestTwoByDate(points);
        if (!latest) continue;
        const metric = CALCULATOR_METRICS[slug];

        rows.push({
          calculatorSlug: slug,
          label: metric?.label ?? slug,
          unit: metric?.unit,
          latestValue: latest.value,
          previousValue: previous?.value,
          trendDelta: previous ? latest.value - previous.value : undefined,
          // The population figures and target ranges here are for adults.
          percentile: latest.isChild ? undefined : estimateMetricPercentile(slug, latest.value),
          healthyRangeText: latest.isChild
            ? 'Judged by age percentile'
            : toHealthyRangeText(slug, latest.value),
          lastUpdated: latest.date,
        });
      }

      return {
        ...section,
        rows,
      };
    });
  }, [savedResults]);

  const summary = useMemo(() => {
    const uniqueCalculators = new Set(savedResults.map(result => result.calculatorType));
    return {
      totalEntries: savedResults.length,
      calculatorsTracked: uniqueCalculators.size,
      generatedAt: new Date().toISOString(),
    };
  }, [savedResults]);

  const hasData = summary.totalEntries > 0;

  const handleDownloadPdf = async () => {
    if (!hasData || isDownloadingPdf) return;

    setIsDownloadingPdf(true);
    setPdfError('');
    try {
      await exportReportPdf(summary, reportRowsBySection);
    } catch (error) {
      logger.logError('Failed to export report PDF', error);
      setPdfError('Couldn’t create the PDF. Try again, or use your browser’s Print → Save as PDF.');
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl print:max-w-none">
      <div className="print:hidden">
        <Breadcrumb />
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-3xl font-bold">Printable Health Report</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Snapshot generated from your saved calculator results.
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Percentiles are population estimates for context, not diagnostic thresholds.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={!hasData || isDownloadingPdf}
            className="ui-btn-primary"
          >
            {isDownloadingPdf ? 'Generating PDF…' : 'Download PDF'}
          </button>
          <p role="status" className={pdfError ? 'self-center text-sm text-red-600' : 'sr-only'}>
            {pdfError}
          </p>
          <Link href={localizePath('/saved-results')} className="ui-btn-soft">
            Back to Dashboard
          </Link>
        </div>
      </div>

      {!hasData ? (
        /* The footer is pinned to the bottom of a min-h-screen shell, so a
           three-line empty state left several hundred pixels of blank page
           above it and the report read as truncated. Giving the empty state
           somewhere to send the reader fills that space with something worth
           reading instead of padding it out. */
        <div className="mb-4">
          <div className="border-t-4 border-ink pt-3">
            <h2 className="facts-title">No Saved Data Yet</h2>
            <p className="mb-4 mt-2 max-w-2xl">
              Every calculator has a Save button under its result. Save two or three and this page
              turns them into one summary you can print.
            </p>
            <Link href={localizePath('/saved-results')} className="ui-btn-primary">
              Go to Saved Results
            </Link>
          </div>

          <div className="mt-12">
            <h3 className="facts-title mb-3">Start with One of These</h3>
            <ul className="facts-list">
              {REPORT_STARTER_CALCULATORS.map(calculator => (
                <li key={calculator.slug}>
                  <Link
                    href={localizePath(calculator.slug)}
                    className="facts-link facts-link--split"
                  >
                    <span className="font-extrabold">{calculator.name}</span>
                    <span className="text-ink-2">{calculator.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <>
          <dl className="mb-12 max-w-md border-t-4 border-ink">
            {[
              ['Total entries', summary.totalEntries],
              ['Calculators tracked', summary.calculatorsTracked],
              ['Generated', formatDate(summary.generatedAt)],
            ].map(([label, value]) => (
              <div key={label} className="facts-row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-12">
            {reportRowsBySection.map(section => (
              <section key={section.id} className="border-t-[10px] border-ink pt-3">
                <h2 className="facts-title">{section.title}</h2>
                <p className="mb-3 mt-1 text-ink-2">{section.description}</p>

                {section.rows.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No saved metrics in this section yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b-4 border-ink">
                          <th className="py-2 pr-3">Metric</th>
                          <th className="py-2 pr-3">Latest</th>
                          <th className="py-2 pr-3">Trend</th>
                          <th className="py-2 pr-3">Percentile (est.)</th>
                          <th className="py-2 pr-3">Status</th>
                          <th className="py-2">Updated</th>
                        </tr>
                      </thead>
                      <tbody>
                        {section.rows.map(row => (
                          <tr
                            key={row.calculatorSlug}
                            className="border-b border-ink align-top tabular-nums"
                          >
                            <td className="py-2 pr-3 font-extrabold">{row.label}</td>
                            <td className="py-2 pr-3">
                              {formatValue(row.latestValue)}
                              {row.unit ? ` ${row.unit}` : ''}
                            </td>
                            <td className="py-2 pr-3">
                              {typeof row.trendDelta === 'number'
                                ? `${row.trendDelta >= 0 ? '+' : ''}${formatValue(row.trendDelta)}`
                                : 'None yet'}
                            </td>
                            <td className="py-2 pr-3">
                              {typeof row.percentile === 'number'
                                ? formatOrdinal(row.percentile)
                                : 'None yet'}
                            </td>
                            <td className="py-2 pr-3">{row.healthyRangeText}</td>
                            <td className="py-2">{formatDate(row.lastUpdated)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>
        </>
      )}

      <p className="mt-6 text-xs text-gray-500 print:mt-8">
        Educational use only. Review with a licensed healthcare professional before changing
        treatment, nutrition, or training plans.
      </p>
    </div>
  );
}

export default function ReportPageClient(): React.JSX.Element {
  return (
    <AuthSavedResultsProviders>
      <ReportPageClientContent />
    </AuthSavedResultsProviders>
  );
}
