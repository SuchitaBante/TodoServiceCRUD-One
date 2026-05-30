import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/Itodo';
import { TodoService } from '../../service/todoService.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  @ViewChild('todoForm') todoForm!: NgForm;

  isInEditMode: boolean = false;
  editTodo!: Itodo;

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
  
    this.todoService.editTodoSub$.subscribe({
      next: (data) => {
        this.editTodo = data;

        if (this.todoForm) {
          this.todoForm.form.patchValue(data);
        }

        this.isInEditMode = true;
      }
    });
  }

  
  onTodoSubmit() {
    if (this.todoForm.valid) {

      const todoObj: Itodo = {
        ...this.todoForm.value,
        id: Date.now().toString()
      };

      this.todoService.createTodo(todoObj);

      this.todoForm.reset();
    }
  }

  
  onUpdate() {
    if (this.todoForm.valid) {

      const updatedTodo: Itodo = {
        ...this.todoForm.value,
        id: this.editTodo.id
      };

      this.todoService.updateTodo(updatedTodo).subscribe({
        next: (res) => {
          console.log(res);
          this.todoForm.reset();
          this.isInEditMode = false;
        },
        error: (err) => {
          console.log(err);
        }
      });
    }
  }
}