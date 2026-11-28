import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from "../../models/todo.model";
import { TodoFormComponent } from 'src/app/features/todos/components/todo-form/todo-form.component';

@Component({
  selector: 'app-todo-card',
  templateUrl: './todo-card.component.html',
  styleUrls: ['./todo-card.component.scss']
})
export class TodoCardComponent implements OnInit {
  @Input() todo!: Itodo;
  @Output() emitRemoveId$ = new EventEmitter<any>();


  constructor(private _matDialog: MatDialog) { }

  ngOnInit(): void {
  }
  onEdit(){
    let config = new MatDialogConfig();
    config.width = '400px';
    config.height = '300px';
    config.data = this.todo;
    let matRef = this._matDialog.open(TodoFormComponent,config);
    matRef.afterClosed().subscribe({
      next:res=>{
        this.todo = res;
        console.log(res)
      }
    })
  }; 
  onDelete(){

  }
}
