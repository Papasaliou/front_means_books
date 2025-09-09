import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { BookServiceService } from '../../services/book-service.service';
import { Book } from '../../model/book_model';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-details.component.html',
  styleUrls: ['./book-details.component.css']
})
export class BookDetailsComponent implements OnInit {
  book: Book | null = null;
  suggestions: Book[] = [];
  loading = false;
  errorMessage = '';
  bookId: string  = "";

  constructor(
    private bookService: BookServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Récupérer l'ID du livre depuis l'URL
    this.bookId = this.route.snapshot.paramMap.get('id') || "" ;
    
    if (this.bookId) {
      this.loadBookDetails(this.bookId);
      this.loadSuggestions();
    } else {
      this.errorMessage = 'ID du livre non fourni';
    }

    // Écouter les changements de route pour les suggestions
    this.route.params.subscribe(params => {
      if (params['id'] && params['id'] !== this.bookId) {
        this.bookId = params['id'];
        this.loadBookDetails(this.bookId);
        this.loadSuggestions();
      }
    });
  }

  // Charger les détails du livre
  loadBookDetails(id: string): void {
    this.loading = true;
    this.errorMessage = '';

    this.bookService.getBookById(id).subscribe({
      next: (data: Book) => {
        this.book = data;
        this.loading = false;
        
        // Mettre à jour le titre de la page
        document.title = `${data.title} - Ansar Nassiha`;
      },
      error: (error) => {
        console.error('Erreur lors du chargement du livre:', error);
        this.loading = false;
        this.errorMessage = 'Livre non trouvé ou erreur de chargement';
      }
    });
  }

  // Charger des suggestions de livres similaires
  loadSuggestions(): void {
    this.bookService.listBooks().subscribe({
      next: (data: any) => {
        if (data && data.docs) {
          // Filtrer pour exclure le livre actuel et prendre 4 suggestions aléatoirement
          const otherBooks = data.docs.filter((book: Book) => book._id !== this.bookId);
          this.suggestions = this.getRandomBooks(otherBooks, 4);
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des suggestions:', error);
        // Les suggestions ne sont pas critiques, on ne montre pas d'erreur
      }
    });
  }

  // Obtenir des livres aléatoirement
  getRandomBooks(books: Book[], count: number): Book[] {
    const shuffled = books.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  // Vérifier si un livre est nouveau (moins de 30 jours)
  isNewBook(book: Book): boolean {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const publishDate = new Date(book.publishingDate);
    return publishDate > thirtyDaysAgo;
  }

  // Obtenir le statut du livre
  getBookStatus(): string {
    if (!this.book) return 'Inconnu';
    
    if (!this.book.available) return 'Non disponible';
    if (this.book.quantity === 0) return 'Rupture de stock';
    if (this.book.quantity <= 5) return 'Stock limité';
    return 'Disponible';
  }

  // Calculer l'âge du livre en jours
  getDaysOld(): number {
    if (!this.book) return 0;
    
    const publishDate = new Date(this.book.publishingDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - publishDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  // Obtenir le temps écoulé de manière lisible
  getTimeAgo(date: Date): string {
    const publishDate = new Date(date);
    const now = new Date();
    const diffTime = now.getTime() - publishDate.getTime();
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (years > 0) {
      return `il y a ${years} ${years === 1 ? 'an' : 'ans'}`;
    } else if (months > 0) {
      return `il y a ${months} mois`;
    } else if (days > 0) {
      return `il y a ${days} ${days === 1 ? 'jour' : 'jours'}`;
    } else {
      return 'aujourd\'hui';
    }
  }

  // Supprimer le livre
  deleteBook(): void {
    if (!this.book) return;

    const confirmDelete = confirm(`Êtes-vous sûr de vouloir supprimer "${this.book.title}" ?\n\nCette action est irréversible.`);
    
    if (confirmDelete && this.book._id) {
      this.loading = true;

      this.bookService.deleteBook(this.book._id).subscribe({
        next: () => {
          alert('Livre supprimé avec succès !');
          this.router.navigate(['/livres']);
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.loading = false;
          alert('Erreur lors de la suppression du livre');
        }
      });
    }
  }

  // Copier l'ID dans le presse-papiers
  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(() => {
      // Vous pouvez ajouter une notification ici
      console.log('ID copié dans le presse-papiers');
      
      // Animation visuelle simple
      const button = event?.target as HTMLElement;
      if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="bi bi-check"></i>';
        setTimeout(() => {
          button.innerHTML = originalText;
        }, 1000);
      }
    }).catch(err => {
      console.error('Erreur lors de la copie:', err);
    });
  }

  // Partager le livre
  shareBook(): void {
    if (!this.book) return;

    const shareData = {
      title: this.book.title,
      text: `Découvrez "${this.book.title}" par ${this.book.author}`,
      url: window.location.href
    };

    if (navigator.share) {
      // API Web Share native
      navigator.share(shareData).catch(err => console.log('Erreur de partage:', err));
    } else {
      // Fallback: copier l'URL
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Lien copié dans le presse-papiers !');
      });
    }
  }

  // Ajouter à la liste de souhaits
  addToWishlist(): void {
    if (!this.book) return;

    // Implémentez votre logique de liste de souhaits ici
    console.log('Ajouté à la liste de souhaits:', this.book.title);
    alert(`"${this.book.title}" ajouté à votre liste de souhaits !`);
  }

  // Aperçu du livre
  previewBook(): void {
    if (!this.book) return;

    // Implémentez votre logique d'aperçu ici (modal, nouvelle page, etc.)
    console.log('Aperçu du livre:', this.book.title);
    alert('Fonctionnalité d\'aperçu à implémenter');
  }

  // Gestion d'erreur d'image
  onImageError(event: any): void {
    event.target.src = 'assets/default-book.jpg';
  }
}