/**
 * The three LMS roles and their sections (from the LMS scope: ST-01–04, IN-01–04, AD-01–04).
 * Every section ships empty: content and data are added later.
 */
export const roles = ['student', 'instructor', 'admin'] as const;
export type Role = (typeof roles)[number];

export type IconName =
  'home' | 'book' | 'calendar' | 'clipboard' | 'chart' | 'users' | 'bell' | 'folder' | 'shield';

export interface Section {
  /** URL segment; '' is the overview page. */
  slug: string;
  label: string;
  icon: IconName;
  emptyTitle: string;
  emptyBody: string;
}

export const sections: Record<Role, Section[]> = {
  student: [
    {
      slug: '',
      label: 'Overview',
      icon: 'home',
      emptyTitle: 'Welcome',
      emptyBody: 'Your courses, upcoming sessions and tasks will appear here.',
    },
    {
      slug: 'courses',
      label: 'My courses',
      icon: 'book',
      emptyTitle: 'No courses yet',
      emptyBody: 'Courses you are enrolled in will be listed here.',
    },
    {
      slug: 'sessions',
      label: 'Live sessions',
      icon: 'calendar',
      emptyTitle: 'No upcoming sessions',
      emptyBody: 'Scheduled live sessions will appear here in your local time.',
    },
    {
      slug: 'assignments',
      label: 'Assignments',
      icon: 'clipboard',
      emptyTitle: 'No assignments',
      emptyBody: 'Assignments, submissions and feedback will appear here.',
    },
    {
      slug: 'progress',
      label: 'Progress',
      icon: 'chart',
      emptyTitle: 'No progress yet',
      emptyBody: 'Attendance and progress will be tracked here.',
    },
    {
      slug: 'notifications',
      label: 'Notifications',
      icon: 'bell',
      emptyTitle: 'No notifications',
      emptyBody: 'Updates from your instructors and the academy will appear here.',
    },
  ],
  instructor: [
    {
      slug: '',
      label: 'Overview',
      icon: 'home',
      emptyTitle: 'Welcome',
      emptyBody: 'Your work queue, sessions and reviews will appear here.',
    },
    {
      slug: 'learners',
      label: 'Learners',
      icon: 'users',
      emptyTitle: 'No assigned learners',
      emptyBody: 'Learners assigned to you by the academy will be listed here.',
    },
    {
      slug: 'lessons',
      label: 'Lessons & materials',
      icon: 'folder',
      emptyTitle: 'No lessons yet',
      emptyBody: 'Draft and published lessons and materials will appear here.',
    },
    {
      slug: 'sessions',
      label: 'Sessions',
      icon: 'calendar',
      emptyTitle: 'No sessions scheduled',
      emptyBody: 'Individual and group sessions, with attendance, will appear here.',
    },
    {
      slug: 'reviews',
      label: 'Reviews',
      icon: 'clipboard',
      emptyTitle: 'Nothing to review',
      emptyBody: 'Submissions waiting for review and resubmissions will appear here.',
    },
    {
      slug: 'notifications',
      label: 'Notifications',
      icon: 'bell',
      emptyTitle: 'No notifications',
      emptyBody: 'Updates from learners and the academy will appear here.',
    },
  ],
  admin: [
    {
      slug: '',
      label: 'Overview',
      icon: 'home',
      emptyTitle: 'Welcome',
      emptyBody: 'Platform activity and key figures will appear here.',
    },
    {
      slug: 'users',
      label: 'Users & roles',
      icon: 'users',
      emptyTitle: 'No users yet',
      emptyBody: 'Invite students and instructors, assign roles and disable accounts here.',
    },
    {
      slug: 'courses',
      label: 'Courses & enrollments',
      icon: 'book',
      emptyTitle: 'No courses yet',
      emptyBody: 'Courses, groups and enrollments will be managed here.',
    },
    {
      slug: 'sessions',
      label: 'Sessions',
      icon: 'calendar',
      emptyTitle: 'No sessions scheduled',
      emptyBody: 'Individual and group sessions across the academy will appear here.',
    },
    {
      slug: 'reports',
      label: 'Reports',
      icon: 'chart',
      emptyTitle: 'No reports yet',
      emptyBody: 'Filtered reports and exports will be available here.',
    },
    {
      slug: 'audit',
      label: 'Audit log',
      icon: 'shield',
      emptyTitle: 'No activity recorded',
      emptyBody: 'Account, role and export actions will be recorded here.',
    },
  ],
};

export function isRole(value: string): value is Role {
  return (roles as readonly string[]).includes(value);
}

export function rolePath(role: Role, slug = ''): string {
  return slug ? `/${role}/${slug}/` : `/${role}/`;
}

export function findSection(role: Role, slug: string): Section | undefined {
  return sections[role].find((s) => s.slug === slug);
}
