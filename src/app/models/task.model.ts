export enum TaskStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE'
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
}

export interface TaskRequest {
  title: string;
  description?: string;
}

export interface UpdateStatusRequest {
  status: TaskStatus;
}
