import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-bootstrapdemo',
  imports: [MatButtonModule,MatCardModule],
  templateUrl: './bootstrapdemo.component.html',
  styleUrl: './bootstrapdemo.component.css'
})
export class BootstrapdemoComponent {

}
