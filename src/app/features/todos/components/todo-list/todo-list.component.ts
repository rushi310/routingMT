import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/shared/models/todo.model';
import { TodoService } from "../../../../core/services/todo.service";
import { MatDialog,MatDialogConfig } from "@angular/material/dialog";
import { TodoFormComponent } from "../todo-form/todo-form.component";
import { GetConfirmComponent } from 'src/app/shared/components/get-confirm/get-confirm.component';
@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
 
  todoArr: Itodo[] = [];

  loading = false;

  errorMessage = '';

  constructor(
    private todoService: TodoService,
    private matDialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.fetchTodos();
  }

  fetchTodos(): void {
    this.loading = true;

    this.todoService.getTodos().subscribe({
      next: (response: Itodo[]) => {
        this.todoArr = response;
        this.loading = false;
      },

      error: (error) => {
        console.error(error);
        this.errorMessage = 'Unable to fetch todos';
        this.loading = false;
      }
    });
  }

  onAdd(): void {

    const config = new MatDialogConfig();

    config.width = '400px';
    config.autoFocus = true;
    config.disableClose = true;

    const dialogRef = this.matDialog.open(
      TodoFormComponent,
      config
    );

    dialogRef.afterClosed().subscribe((todo: Itodo | undefined) => {

      if (todo) {
        this.todoArr.unshift(todo);
      }

    });
  }

onEdit(todo: Itodo): void {

  const dialogRef = this.matDialog.open(
    TodoFormComponent,
    {
      width: '400px',
      data: todo,
      disableClose: true
    }
  );

  dialogRef.afterClosed().subscribe((updatedTodo: Itodo | undefined) => {

    if (updatedTodo) {

      const index = this.todoArr.findIndex(
        item => item._id === updatedTodo._id
      );

      if (index !== -1) {
        this.todoArr[index] = updatedTodo;
      }

    }

  });
}

onDelete(todo: Itodo): void {

  if (!todo._id) {
    return;
  }

  const dialogRef = this.matDialog.open(
    GetConfirmComponent,
    {
      width: '300px',
      disableClose: true
    }
  );

  dialogRef.afterClosed().subscribe((confirmed: boolean) => {

    if (confirmed) {

      this.todoService.deleteTodo(todo._id!).subscribe({

        next: () => {

          this.todoArr = this.todoArr.filter(
            item => item._id !== todo._id
          );

          console.log('Todo deleted successfully');

        },

        error: (error) => {
          console.error('Delete failed:', error);
        }

      });

    }

  });

}


}
