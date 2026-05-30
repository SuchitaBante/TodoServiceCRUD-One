import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { TodoService } from '../../service/todoService.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackBarService } from '../../service/snackBar';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  AllTodos!: Itodo[]
  
  constructor( private _todoService: TodoService,
  private _matDialogBox: MatDialog,
  private _snackBar: MatSnackBar) { }




  ngOnInit(): void {
    this.fetchTodos()
  }
  fetchTodos() {
    this._todoService.fetchAllTodos().subscribe({
      next: data => {
        this.AllTodos = data;
      },
      error: err => {
        console.log(err);
      }

    })
  }




  onEditTodo(todo: Itodo) {
    console.log(todo)
    this._todoService.editTodoSub$.next(todo)

  }


  onRemoveTodo(removeId: string) {

    let config = new MatDialogConfig();

    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure you want to delete this todo with id ${removeId}?`;

    let dialogRef = this._matDialogBox.open(GetConfirmationComponent, config);

    dialogRef.afterClosed().subscribe((result: boolean) => {

      if (result === true) {

        this._todoService.deleteTodo(removeId).subscribe({
          next: res => {
            this._snackBar.open(res.msg);
            this.fetchTodos();
          },
          error: err => {
            this._snackBar.open(err);
          }
        });

      }
    });
  }
}