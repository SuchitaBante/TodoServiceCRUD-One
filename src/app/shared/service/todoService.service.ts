import { Injectable } from "@angular/core";
import { Itodo } from "../models/Itodo";
import { Observable, of, Subject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class TodoService {


  todoArr: Array<Itodo> = [{
    id: '101',
    taskName: 'Learn Angular',
    isCompleted: true
  },
  {
    id: '102',
    taskName: 'Practice TypeScript',
    isCompleted: false
  },
  {
    id: '103',
    taskName: 'Create Todo CRUD',
    isCompleted: true
  },
  {
    id: '104',
    taskName: 'Complete Assignment',
    isCompleted: false
  }
  ];

   editTodoSub$ : Subject<Itodo> = new Subject<Itodo>()
  constructor() { }



 fetchAllTodos():Observable<Itodo[]>{
  return of (this.todoArr)
 }
 createTodo(todo: Itodo): Observable<{ msg: string; data: Itodo }> {
  this.todoArr.push(todo);

  return of({
    msg: 'The Todo Is Added Successfully...!!',
    data: todo
  });
}

updateTodo(todo: Itodo): Observable<any> {
  const index = this.todoArr.findIndex(t => t.id === todo.id);

  if (index !== -1) {
    this.todoArr[index] = todo;
  }

  return of({
    msg: 'Updated Successfully',
    data: todo
  });
}
deleteTodo(id: string): Observable<{ msg: string }> {
  this.todoArr = this.todoArr.filter(todo => todo.id !== id);

  return of({
    msg: 'Todo Deleted Successfully'
  });
}
}

  