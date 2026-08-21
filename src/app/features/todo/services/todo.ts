import { Todo } from './../../model/todo.model';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DeleteResponse } from './../../model/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

 private http = inject(HttpClient);

  private readonly baseUrl = 'https://huma-volve.com/api';

  // GET: /todos
  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(
      `${this.baseUrl}/todos`
    );
  }

  // GET: /todos/{id}
  getTodoById(id: number): Observable<Todo> {
    return this.http.get<Todo>(
      `${this.baseUrl}/todos/${id}`
    );
  }

  // POST: /todos
  createTodo(todo: Partial<Todo>): Observable<Todo> {
    return this.http.post<Todo>(
      `${this.baseUrl}/todos`,
      todo
    );
  }

  // PUT: /todos/{id}
  updateTodo(id: number, todo: Todo): Observable<Todo> {
    return this.http.put<Todo>(
      `${this.baseUrl}/todos/${id}`,
      todo
    );
  }

  // PATCH: /todos/{id}
  patchTodo(id: number, todo: Partial<Todo>): Observable<Todo> {
    return this.http.patch<Todo>(
      `${this.baseUrl}/todos/${id}`,
      todo
    );
  }

  // DELETE: /todos/{id}
 deleteTodo(id: number): Observable<DeleteResponse> {
  return this.http.delete<DeleteResponse>(
    `${this.baseUrl}/todos/${id}`
  );
}
}

