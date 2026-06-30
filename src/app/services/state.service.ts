import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StateService {

  private selectedBook: any = null;

  setSelectedBook(book: any) {
    this.selectedBook = book;
  }

  getSelectedBook() {
    return this.selectedBook;
  }

  clearSelectedBook() {
    this.selectedBook = null;
  }

}
