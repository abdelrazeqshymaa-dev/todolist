import { NonNullAssert } from "@angular/compiler";

export interface Todo {
  id: number;
  title: string;
  description: string;
  is_completed: boolean;
  due_at?: string|null ;
  created_at: string;
  updated_at: string;
}

export interface TodoResponse {
  success: boolean;
  data: Todo[];
}
 export  interface DeleteResponse {
  success: boolean;
  message: string;
}

 