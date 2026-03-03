import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { filter, map, take, catchError } from 'rxjs/operators';
import { Post } from './post.interface';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl).pipe(
      filter((posts) => posts.length > 0),
      map((posts) => posts.filter((post) => post.userId <= 3)),
      take(1),
      catchError((error) => {
        console.error('Error fetching posts:', error);
        return of([]);
      })
    );
  }
}
