import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Post } from './post.interface';
import { PostService } from './post.service';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private postService = inject(PostService);
  posts$: Observable<Post[]> = this.postService.getPosts();
}
