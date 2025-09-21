import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {
  message='';
todos=[
      {id : 1, task : "Présenter les composants Angular", state:"complete"},
    {id : 2, task : "Présenter les mécanisme de binding", state:"pending"},
    {id : 3, task : "Introduction aux directives", state:"pending"}
];
ajouter=()=>{
  if(this.message!=''){
    this.todos.push(
      {id: this.todos.length +1 , task :this.message , state:"pending"}
    ) 
  }this.message='';

}
supprimer=(id:Number)=>{
  this.todos=this.todos.filter(todo=>todo.id != id);

} 
modif: number | null=null; 
ntask=''
 modifier(id: number ) {
     let todo = this.todos.find(t => t.id === id);
    if (todo) {
      this.ntask = todo.task;   
      this.modif =id ; 
    }
     
    }
     enregistrer() {
    if (this.modif && this.ntask  !== '') {
      let todo = this.todos.find(t => t.id === this.modif);
      if (todo) {
        todo.task = this.ntask;
      }
      this.ntask = '';         //
      this.modif =null ; 
    }
  }

  } 

