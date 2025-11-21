import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReversestringPipe } from '../../Pipes/reversestring.pipe';

@Component({
  selector: 'app-pipes-demo',
  imports: [CommonModule,ReversestringPipe],
  templateUrl: './pipes-demo.component.html',
  styleUrl: './pipes-demo.component.css'
})
export class PipesDemoComponent {
name:string='alice'
today=new Date()
price=258.36
progress=0.96
employee={
  name:'Alexa',
  age:25
}
value:string='Angular'
}
