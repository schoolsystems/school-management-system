// Shared TypeScript types for the School Management System
// Add your types here as features are developed

export interface User {
  id: string
  email: string
  role: 'admin' | 'teacher' | 'student' | 'parent'
  created_at: string
}

export interface Student {
  id: string
  name: string
  roll_number: string
  class_id: string
  parent_id?: string
  created_at: string
}

export interface Teacher {
  id: string
  name: string
  email: string
  subject: string
  created_at: string
}

export interface Class {
  id: string
  name: string
  grade: string
  section: string
  teacher_id?: string
  created_at: string
}
