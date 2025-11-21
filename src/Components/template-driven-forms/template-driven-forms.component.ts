import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-template-driven-forms',
  imports: [FormsModule,CommonModule],
  templateUrl: './template-driven-forms.component.html',
  styleUrl: './template-driven-forms.component.css'
})
export class TemplateDrivenFormsComponent {

  formData={
    email:'',
    password:''
  }

  onSubmit(form:any)
  {
    console.log(form.value)
    alert('Form submitted successfully')
  }

}
