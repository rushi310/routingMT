import { Component, OnInit, Inject } from '@angular/core';
import { Itodo } from 'src/app/shared/models/todo.model';
import { TodoService } from "../../../../core/services/todo.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { FormGroup,FormControl,Validators } from "@angular/forms";

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
 
  todoForm!: FormGroup;
  loading = false;

  constructor(
    private todoService: TodoService,
    private dialogRef: MatDialogRef<TodoFormComponent>,

    @Inject(MAT_DIALOG_DATA)
    public data: Itodo | null
  ) {}

  ngOnInit(): void {
    this.createForm();
  }

  createForm(): void {
    this.todoForm = new FormGroup({

      title: new FormControl(
        this.data?.title || '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ),

      completed: new FormControl(
        this.data?.completed ?? false
      )

    });
  }

  onSubmitTodo(): void {

    if (this.todoForm.invalid) {
      this.todoForm.markAllAsTouched();
      return;
    }

    const todo: Itodo = this.todoForm.getRawValue();

    this.loading = true;

    if (this.data?._id) {

      // Update existing Todo
      this.todoService.updateTodo(
        this.data._id,
        todo
      ).subscribe({

        next: (response) => {
          this.loading = false;
          this.dialogRef.close(response);
        },

        error: (error) => {
          console.error('Update failed:', error);
          this.loading = false;
        }

      });

    } else {

      // Create new Todo
      this.todoService.addTodo(todo).subscribe({

        next: (response) => {
          this.loading = false;
          this.dialogRef.close(response);
        },

        error: (error) => {
          console.error('Creation failed:', error);
          this.loading = false;
        }

      });

    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
