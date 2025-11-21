import { Component } from '@angular/core';
import { ApiService } from '../../Services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-http-demo',
  imports: [CommonModule],
  templateUrl: './http-demo.component.html',
  styleUrl: './http-demo.component.css'
})
export class HttpDemoComponent {
  data:any

  constructor(private apiService:ApiService){}

  getAllPosts()
  {
    this.apiService.getAllPosts().subscribe({
      next:(response:any)=>{
        this.data=response
      },
      error:(err)=>{console.log('Error occured',err)}
    })
  }

  createPost()
  {
    const newPost={title:'Alice in wonderland',body:'Good book',userId:8}
    this.apiService.createPost(newPost).subscribe({
      next:(response:any)=>{
        this.data=[response]
        console.log(this.data)
      },
      error:(err)=>{console.log('Error occured',err)}
    })
  }

  deletePost(id:number)
  {
    this.apiService.deletePost(id).subscribe({
      next:(response:any)=>{
        console.log(response)
      },
      error:(err)=>{console.log('Error occured',err)}
    })
  }

updatePost()
  {
    const newPost={title:'Alice in wonderland',body:'Good book',userId:8}
    this.apiService.updatePost(1,newPost).subscribe({
      next:(response:any)=>{
        this.data=[response]
        console.log(this.data)
      },
      error:(err)=>{console.log('Error occured',err)}
    })
  }  

}
