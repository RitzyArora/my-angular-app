import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directives-demo',
  imports: [CommonModule],
  templateUrl: './directives-demo.component.html',
  styleUrl: './directives-demo.component.css'
})
export class DirectivesDemoComponent {
//structural Directives
//*ngIf and @if
isActivated:boolean=false
message:string=''
showMessage()
{
  if(this.isActivated)
  {
    this.message="The value of isActivated variable is true"
  }
  else
  {
    this.message="The value of isActivated variable is false"
  }
}

//*ngFor and @for
//employees:string[]=['Alexa','Tim','Jerry','Tom','Kelly']
// employees=[
//   {id:1,name:'Alice'},
//   {id:2,name:'Tim'},
//   {id:3,name:'Jerry'},
//   {id:4,name:'Tom'},
//   {id:5,name:'Kelly'},
//   {id:6,name:'Kelly'}
// ]

employees=[1,2,3,4,4,5]

//*ngSwitch and @switch and @case
icecream:string="chocolate"

//ngclass
activeProfile=false
disabledProfile=true


//template reference variable usage
displayInfo(info:string)
{
  alert(`hey the information is as follows ${info}`)
}

}
