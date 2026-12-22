import React from 'react';
import ContactForm from '@/components/ContactForm';
import { getContactMailApiKey } from '@/lib/contactMail';
import { CONTACT_EMAIL } from '@/constants/contact';

export const metadata = {
  alternates: { canonical: './' },
  title: 'Contact Us | HealthCalc',
  description: 'Get in touch with the HealthCalc team for questions, feedback, or support.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-8 text-4xl font-black md:text-6xl">Contact Us</h1>

      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
        <div className="neumorph p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
          {getContactMailApiKey() ? (
            <>
              <p className="mb-6">
                Have questions, feedback, or suggestions? We’d love to hear from you! Fill out the
                form and we’ll get back to you as soon as possible.
              </p>

              <ContactForm />
            </>
          ) : (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300"
            >
              <p className="font-semibold">The contact form is unavailable right now.</p>
              <p className="mt-2 text-sm">
                Please email us at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                  {CONTACT_EMAIL}
                </a>{' '}
                instead.
              </p>
            </div>
          )}
        </div>

        <div className="facts-doc">
          <div className="neumorph mb-10">
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-1">We aim to respond within 1-2 business days.</p>
          </div>

          <div className="neumorph">
            <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-extrabold">How accurate are your calculators?</h3>
                <p className="text-ink-2">
                  Our calculators use scientifically validated formulas, but results should be
                  considered estimates. For clinical accuracy, consult healthcare professionals.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold">Do you store my personal data?</h3>
                <p className="text-ink-2">
                  Calculations run in your browser. Your measurements only reach our database if you
                  sign in and save a result.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold">Can I use your calculators for my clients?</h3>
                <p className="text-ink-2">
                  Yes, fitness professionals are welcome to use our calculators with their clients.
                  Please refer to our Terms of Service for commercial usage details.
                </p>
              </div>

              <div>
                <h3 className="font-extrabold">I found a bug or have a feature request</h3>
                <p className="text-ink-2">
                  Please use the contact form to report bugs or suggest features. We appreciate your
                  feedback and continuously work to improve our calculators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
