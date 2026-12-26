export interface Reviewer {
  name: string;
  credentials: string;
  title: string;
  imageUrl?: string;
  bio?: string;
}

/** Content is credited to the site. Name a person or a team here only when they
 *  exist and really reviewed the page. */
export const SITE_AUTHOR: Reviewer = {
  name: 'HealthCalc',
  credentials: '',
  title: 'Written by a software engineer, not a clinician',
};
