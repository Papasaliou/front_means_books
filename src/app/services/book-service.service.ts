import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book, BookPage } from '../model/book_model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookServiceService {
  private readonly baseUrl = "http://localhost:8085";
  constructor(private httpClient:HttpClient  ) { }

  public searchBooks(keyword:string, page:number, size:number):Observable<Array<BookPage>>{
    return this.httpClient.get<Array<BookPage>>(this.baseUrl+"/books-search?kw="+keyword+"&page="+page+"&size="+size)
  }

  public listBooks():Observable<Array<BookPage>>{
    return this.httpClient.get<Array<BookPage>>(this.baseUrl+"/books")
  }

  public saveBook(book:Book):Observable<Book>{
    return this.httpClient.post<Book>(this.baseUrl+"/books",book)
  }

  // Obtenir un livre par ID
  public getBookById(id: string): Observable<Book> {
    const url = `${this.baseUrl}/books/${id}`;
    return this.httpClient.get<Book>(url);
  }

  // Mettre à jour un livre existant
  public updateBook(book: Book): Observable<Book> {
    const url = `${this.baseUrl}/books/${book._id}`;
    return this.httpClient.put<Book>(url, book);
  }

  // Supprimer un livre
  public deleteBook(id: string): Observable<any> {
    const url = `${this.baseUrl}/books/${id}`;
    return this.httpClient.delete(url);
  }
}
