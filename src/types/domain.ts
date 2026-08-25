export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiError {
  success: false;
  error: {
    message: string;
    code?: string;
    details?: unknown;
  };
}

export type ProjectStatus = 'completed' | 'in-progress' | 'archived';

export type ProficiencyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
