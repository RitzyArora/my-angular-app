import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private url="https://jsonplaceholder.typicode.com/posts"

  constructor(private http:HttpClient) { }

  //get all posts
  getAllPosts()
  {
    return this.http.get(`${this.url}`)
  }
  
  //create Post
  createPost(data:any)
  {
    return this.http.post(this.url,data)
  }

  //delete post
  deletePost(id:number)
  {
    return this.http.delete(`${this.url}/${id}`)
  }

  //updatePost
  updatePost(id:number,data:any)
  {
    return this.http.put(`${this.url}/${id}`,data)
  }


}
