import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { GreetingComponent } from '../Components/greeting/greeting.component';
import { DirectivesDemoComponent } from '../Components/directives-demo/directives-demo.component';
import { ParentComponent } from '../Components/parent/parent.component';
import { BootstrapdemoComponent } from '../Components/bootstrapdemo/bootstrapdemo.component';
import { TemplateDrivenFormsComponent } from '../Components/template-driven-forms/template-driven-forms.component';
import { ReactiveFormsComponent } from '../Components/reactive-forms/reactive-forms.component';
import { AuthComponent } from '../Components/auth/auth.component';
import { HttpDemoComponent } from '../Components/http-demo/http-demo.component';
import { SignalDemoComponent } from '../Components/signal-demo/signal-demo.component';
import { ParentSignalComponent } from '../Components/parent-signal/parent-signal.component';
import { PipesDemoComponent } from '../Components/pipes-demo/pipes-demo.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterModule,PipesDemoComponent,GreetingComponent,DirectivesDemoComponent,ParentComponent,BootstrapdemoComponent,TemplateDrivenFormsComponent,ReactiveFormsComponent,AuthComponent,HttpDemoComponent,SignalDemoComponent,ParentSignalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-angular-app';
}
