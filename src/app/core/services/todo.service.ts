import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Itodo } from "../../shared/models/todo.model";
@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private apiUrl = 'https://backend-184i.onrender.com/api/todos';

  constructor(private http: HttpClient) {}

  // Fetch all todos
  getTodos(): Observable<Itodo[]> {
    return this.http.get<Itodo[]>(this.apiUrl);
  }

  // Create a todo
  addTodo(todo: Itodo): Observable<Itodo> {
    return this.http.post<Itodo>(this.apiUrl, todo);
  }


  updateTodo(id: string, todo: Itodo): Observable<Itodo> {
  return this.http.put<Itodo>(
    `${this.apiUrl}/${id}`,
    todo
  );
}
deleteTodo(id: string): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}
