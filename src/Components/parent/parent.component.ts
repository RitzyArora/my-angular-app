import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  //parent to child
  parentUserName='Alice'

  // employeeInformation={
  //   name:'Alice',
  //   designation:'SDE',
  //   salary:20000
  // }


  //child to parent
  receiveMessage:string=''
  receiveUserNameMessage(userNameMessage:string)
  {
    this.receiveMessage=userNameMessage
  }

}
