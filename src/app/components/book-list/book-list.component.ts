import { HttpClient } from '@angular/common/http';
import { afterNextRender, Component, NgModule, OnInit } from '@angular/core';
import { Book, BookPage} from '../../model/book_model';
import { BookServiceService } from '../../services/book-service.service';
import { Observable } from 'rxjs';
import { CommonModule, NgForOf, NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {FormsModule} from '@angular/forms'

@Component({
  selector: 'app-book-list',
  imports: [NgIf,RouterLink,NgForOf,CommonModule,FormsModule],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css'
})
export class BookListComponent implements OnInit  {

  books: Book[] = [];
  bookPage: BookPage | null = null;
  displayedBooks: Book[] = [];
  loading = false;
  errorMessage = '';
  searchKeyword = '';
  currentPage = 1;
  pageSize = 8;
  showNewBooks = false;
  newBooksCount = 0;

  constructor(
    private bookService: BookServiceService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Vérifier les paramètres de requête pour la recherche
    this.route.queryParams.subscribe(params => {
      if (params['search']) {
        this.searchKeyword = params['search'];
        this.searchBooks();
      } else {
        this.loadBooks();
      }
    });
  }

  // Charger tous les livres
  loadBooks(): void {
    this.loading = true;
    this.errorMessage = '';

    this.bookService.listBooks().subscribe({
      next: (data: any) => {
        // L'API retourne un objet avec docs, pas un tableau
        if (data && data.docs) {
          this.bookPage = data;
          this.books = data.docs;
          this.updateDisplayedBooks();
          this.calculateNewBooks();
        } else if (Array.isArray(data)) {
          // Si jamais l'API retourne directement un tableau
          this.books = data;
          this.displayedBooks = [...this.books];
          this.calculateNewBooks();
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des livres:', error);
        this.loading = false;
        this.errorMessage = 'Erreur lors du chargement des livres. Veuillez réessayer.';
        this.books = [];
        this.displayedBooks = [];
      }
    });
  }

  // Rechercher des livres
  searchBooks(): void {
    if (!this.searchKeyword.trim()) {
      this.loadBooks();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.currentPage = 1;

    this.bookService.searchBooks(this.searchKeyword, this.currentPage, this.pageSize).subscribe({
      next: (data: any) => {
        if (data && data.docs) {
          this.bookPage = data;
          this.books = data.docs;
          this.updateDisplayedBooks();
          this.calculateNewBooks();
        } else if (Array.isArray(data)) {
          this.books = data;
          this.displayedBooks = [...this.books];
          this.calculateNewBooks();
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors de la recherche de livres:', error);
        this.loading = false;
        this.errorMessage = 'Erreur lors de la recherche. Veuillez réessayer.';
        this.books = [];
        this.displayedBooks = [];
      }
    });
  }

  // Calculer le nombre de nouveaux livres
  calculateNewBooks(): void {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    this.newBooksCount = this.books.filter(book => {
      const publishDate = new Date(book.publishingDate);
      return publishDate > thirtyDaysAgo;
    }).length;
  }

  // Vérifier si un livre est nouveau
  isNewBook(book: Book): boolean {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const publishDate = new Date(book.publishingDate);
    return publishDate > thirtyDaysAgo;
  }

  // Basculer l'affichage des nouveautés
  toggleNewBooks(): void {
    this.showNewBooks = !this.showNewBooks;
    this.updateDisplayedBooks();
  }

  // Mettre à jour les livres affichés selon les filtres
  updateDisplayedBooks(): void {
    if (this.showNewBooks) {
      this.displayedBooks = this.books.filter(book => this.isNewBook(book));
    } else {
      this.displayedBooks = [...this.books];
    }
  }

  // Réinitialiser tous les filtres
  resetFilters(): void {
    this.searchKeyword = '';
    this.showNewBooks = false;
    this.currentPage = 1;
    this.loadBooks();
  }

  // Pagination
  goToPage(page: number): void {
    this.currentPage = page;
    if (this.searchKeyword.trim()) {
      this.searchBooks();
    } else {
      this.loadBooks();
    }
  }

  previousPage(): void {
    if (this.bookPage?.hasPrevPage) {
      this.currentPage = this.bookPage.prevPage || this.currentPage - 1;
      this.goToPage(this.currentPage);
    }
  }

  nextPage(): void {
    if (this.bookPage?.hasNextPage) {
      this.currentPage = this.bookPage.nextPage || this.currentPage + 1;
      this.goToPage(this.currentPage);
    }
  }

  // Générer les numéros de pages pour la pagination
  getPageNumbers(): number[] {
    if (!this.bookPage) return [];
    
    const totalPages = this.bookPage.totalPages;
    const currentPage = this.bookPage.page;
    const pages: number[] = [];

    // Afficher un maximum de 5 pages
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + 4);
    
    // Ajuster le début si on est proche de la fin
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  // Gestion d'erreur d'image
  onImageError(event: any): void {
    event.target.src = 'assets/default-book.jpg';
  }

}
