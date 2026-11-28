import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoCardComponent } from './components/todo-card/todo-card.component';
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatIconModule } from "@angular/material/icon";
import { GetConfirmComponent } from './components/get-confirm/get-confirm.component';
import { MatButtonModule } from '@angular/material/button';

@NgModule({
  declarations: [
    TodoCardComponent,
    GetConfirmComponent
  ],
  imports: [
    CommonModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule
  ],
  exports:[
    TodoCardComponent,
    GetConfirmComponent
  ]
})
export class SharedModule { }
