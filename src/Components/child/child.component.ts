import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  //parent to child
@Input() userName!:string

//@Input() employee!:{name:string,designation:string,salary:number}

//child to parent
@Output() userNameMessageEvent=new EventEmitter<string>()


sendUserNameMessage()
{
  this.userNameMessageEvent.emit(`${this.userName} message has been emmitted`)
}
}
