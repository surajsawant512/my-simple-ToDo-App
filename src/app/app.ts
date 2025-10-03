import { Component, signal } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projecttodoapp');


  todolist: any = [];

  task = "";

  add() {

    if (this.task.length <= 10) {
      this.todolist.push(this.task)


    } else {
      alert("it so large")
    }



  }
  edit(id: any) {
    let text = prompt("enter updated value", this.todolist[id])
    this.todolist[id] = text;

  }

  delet(id: any) {
    this.todolist.splice(id, 1)
  }


}
