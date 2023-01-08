export enum Status {
  DRAFT = 'draft',
  ACTIVE = 'active',
  DELETED = 'deleted'
}

export enum CourseStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published'
}

export enum LessonType {
  VIDEO = 'video',
  PDF = 'pdf',
  QUIZ = 'quiz'
}

export enum QuestionType {
  SINGLE = 'single',
  MULTIPLE = 'multiple'
}

export enum UserRole {
  ADMIN = 'admin',
  INSTRUCTOR = 'instructor',
  MEMBER = 'member'
}

export enum SessionTime {
  MORNING = 'morning', // 5 - 12 AM
  EVENING = 'evening',
  EARLY_MORNING = 'early_morning', // 5 - 8 AM
  LATE_MORNING = 'late_morning', // 11 - 12 AM
  AFTERNOON = 'afternoon', // 12 - 5 PM
  EARLY_AFTERNOON = 'early_afternoon', // 1 - 3 PM
  LATE_AFTERNOON = 'late_afternoon', // 4 - 5 PM
  NIGHT = 'night'
}
