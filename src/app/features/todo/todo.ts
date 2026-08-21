import { Todo } from './../model/todo.model';
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from './services/todo';


@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo.html'
})
export class TodoComponent implements OnInit {

  private todoService = inject(TodoService);

  // Signals
  todos = signal<Todo[]>([]);
  newTodoTitle = signal('');
  newTodoDescription = signal('');
  newTodoDueAt = signal('');
  searchTerm = signal('');
  loading = signal(false);

  // Computed Signals
  totalTasks = computed(() =>
    this.todos().length
  );

  completedTasks = computed(() =>
    this.todos().filter(todo => todo.is_completed).length
  );

  pendingTasks = computed(() =>
    this.todos().filter(todo => !todo.is_completed).length
  );

  filteredTodos = computed(() => {
    const search = this.searchTerm()
      .toLowerCase()
      .trim();

    if (!search) {
      return this.todos();
    }

    return this.todos().filter(todo =>
      (todo.title ?? '')
        .toLowerCase()
        .includes(search)
    );
  });

  ngOnInit(): void {
    this.loadTodos();
  }

  // GET ALL
  loadTodos(): void {
    this.loading.set(true);

    this.todoService.getTodos().subscribe({
      next: (response: any) => {

        console.log('API Response:', response);

        console.log('Todos:', response.data);

        console.log(
          'Todo IDs:',
          response.data?.map((todo: Todo) => todo.id)
        );

        const todos = response.data ?? response;

        this.todos.set(
          Array.isArray(todos) ? todos : []
        );

        this.loading.set(false);
      },

      error: (error) => {
        console.error(
          'Error loading todos:',
          error
        );

        this.loading.set(false);
      }
    });
  }

  // CREATE
  addTodo(): void {

    const title = this.newTodoTitle().trim();

    const description =
      this.newTodoDescription().trim();

    const dueAt =
      this.newTodoDueAt();

    if (!title) {
      return;
    }

    const newTodo: Partial<Todo> = {
      title: title,
      description: description,
      is_completed: false,
     due_at:this.newTodoDueAt()||null
    };

    console.log('Creating Todo:', newTodo);

    this.todoService.createTodo(newTodo).subscribe({

      next: (response: any) => {

        console.log(
          'Created Todo:',
          response
        );

        // Clear inputs
        this.newTodoTitle.set('');
        this.newTodoDescription.set('');
        this.newTodoDueAt.set('');

        // Reload todos from API
        this.loadTodos();
      },

      error: (error) => {

        console.error(
          'Error creating todo:',
          error
        );
      }
    });
  }

  // DELETE
  deleteTodo(id: number): void {

    if (id === undefined || id === null) {

      console.error(
        'Todo ID is undefined'
      );

      return;
    }

    this.todoService.deleteTodo(id).subscribe({

      next: () => {

        this.todos.update(currentTodos =>
          currentTodos.filter(
            todo => todo.id !== id
          )
        );
      },

      error: (error) => {

        console.error(
          'Error deleting todo:',
          error
        );
      }
    });
  }

  // COMPLETE
  completeTodo(todo: Todo): void {

    if (todo.is_completed) {
      return;
    }

    if (
      todo.id === undefined ||
      todo.id === null
    ) {

      console.error(
        'Todo ID is undefined'
      );

      return;
    }

    console.log(
      'Completing Todo ID:',
      todo.id
    );

    this.todoService.patchTodo(
      todo.id,
      {
        is_completed: true
      }
    ).subscribe({

      next: (response: any) => {

        console.log(
          'Completed Todo:',
          response
        );

        const updatedTodo =
          response.data ?? response;

        this.todos.update(currentTodos =>
          currentTodos.map(currentTodo =>
            currentTodo.id === todo.id
              ? updatedTodo
              : currentTodo
          )
        );
      },

      error: (error) => {

        console.error(
          'Error completing todo:',
          error
        );
      }
    });
  }

  // SEARCH
  onSearch(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    this.searchTerm.set(
      input.value
    );
  }
}