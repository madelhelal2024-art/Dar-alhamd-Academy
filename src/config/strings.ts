/** All UI copy in one place (no hard-coded strings in components). English-only LMS. */
export const strings = {
  siteName: 'Dar Alhamd Academy',
  productName: 'Dar Alhamd LMS',
  logoAlt: 'Dar Alhamd Academy logo',
  skipLink: 'Skip to main content',
  previewNotice:
    'Preview shell: sign-in, data and content are not connected yet. Nothing here is real learner data.',
  nav: {
    label: 'Dashboard navigation',
    signOut: 'Back to sign-in',
    publicSite: 'Dar Alhamd website',
  },
  login: {
    title: 'Sign in',
    description: 'Sign in to the Dar Alhamd learning platform.',
    heading: 'Sign in to your account',
    email: 'Email address',
    password: 'Password',
    submit: 'Sign in',
    notConnected: 'Sign-in is not connected yet. Accounts are created by the academy.',
    previewHeading: 'Preview the dashboards',
  },
  roles: {
    student: 'Student',
    instructor: 'Instructor',
    admin: 'Admin',
  },
  emptyDefault: 'Nothing here yet.',
  notFound: {
    title: 'Page not found',
    body: 'This page does not exist in the learning platform.',
    back: 'Back to sign-in',
  },
} as const;
