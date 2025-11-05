export const Priority = {
  Low: 1,
  Medium: 2,
  High: 3,
  Urgent: 4
} as const;

export type Priority = typeof Priority[keyof typeof Priority];

export const SortBy = {
  CreatedAt: 0,
  UpdatedAt: 1,
  Title: 2,
  IsCompleted: 3,
  DueDate: 4,
  Priority: 5
} as const;

export type SortBy = typeof SortBy[keyof typeof SortBy];

export const SortOrder = {
  Asc: 0,
  Desc: 1
} as const;

export type SortOrder = typeof SortOrder[keyof typeof SortOrder];