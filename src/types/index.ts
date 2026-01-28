export type Role = 'ADMIN' | 'EMPLOYEE';
export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'DONE';

export interface JWTPayload {
  userId: number;
  role: Role;
}

export interface AuthRequest {
  name?: string;
  email: string;
  password: string;
  role?: Role;
}

export interface UserDTO {
  id: number;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}

export interface CreateCustomerDTO {
  name: string;
  email: string;
  phone: string;
  company?: string;
}

export interface UpdateCustomerDTO {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
}

export interface CreateTaskDTO {
  title: string;
  description?: string;
  assignedTo: number;
  customerId: number;
  status?: TaskStatus;
}

export interface UpdateTaskStatusDTO {
  status: TaskStatus;
}

export interface PaginatedResponse<T> {
  page: number;
  limit: number;
  totalRecords: number;
  totalPages: number;
  data: T[];
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}
