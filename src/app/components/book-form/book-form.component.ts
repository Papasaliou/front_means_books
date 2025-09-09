import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookServiceService } from '../../services/book-service.service';
import { Book } from '../../model/book_model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.css']
})
export class BookFormComponent implements OnInit {
  bookForm: FormGroup;
  isEditMode = false;
  bookId: string | null = null;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private bookService: BookServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.bookForm = this.createForm();
  }

  ngOnInit(): void {
    // Vérifier si on est en mode édition
    this.bookId = this.route.snapshot.paramMap.get('id');
    if(this.bookId != null){
      this.isEditMode = true;
    }
    console.log("============>"+ !this.bookId);
    console.log("========>"+this.isEditMode);

    if (this.isEditMode && this.bookId) {
      this.loadBookForEdit(this.bookId);
    }
  }

  // Créer le formulaire réactif
  private createForm(): FormGroup {
    return this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      author: ['', [Validators.required, Validators.minLength(2)]],
      price: [0, [Validators.required, Validators.min(0)]],
      quantity: [0, [Validators.required, Validators.min(0)]],
      publishingDate: ['', Validators.required],
      available: [true],
      description: [''],
      imageUrl: ['']
    });
  }

  // Charger un livre pour édition
  private loadBookForEdit(id: string): void {
    this.loading = true;
    this.errorMessage = '';

    // Vous devrez ajouter cette méthode à votre service
    this.bookService.getBookById(id).subscribe({
      next: (book: Book) => {
        // Formater la date pour l'input date
        const publishingDate = new Date(book.publishingDate).toISOString().split('T')[0];
        
        this.bookForm.patchValue({
          title: book.title,
          author: book.author,
          price: book.price,
          quantity: book.quantity,
          publishingDate: publishingDate,
          available: book.available,
          description: book.description || '',
          imageUrl: book.imageUrl || ''
        });
        
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement du livre:', error);
        this.errorMessage = 'Erreur lors du chargement du livre.';
        this.loading = false;
      }
    });
  }

  // Vérifier si un champ est invalide
  isFieldInvalid(fieldName: string): boolean {
    const field = this.bookForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  // Soumettre le formulaire
  onSubmit(): void {
    if (this.bookForm.valid) {
      this.loading = true;
      this.errorMessage = '';
      this.successMessage = '';

      console.log("======>"+this.bookForm.valid)

      const formData = this.bookForm.value;
      
      // Préparer les données pour l'API
      const bookData: Partial<Book> = {
        title: formData.title,
        author: formData.author,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        publishingDate: new Date(formData.publishingDate),
        available: formData.available,
        description:formData.description,
        imageUrl: formData.imageUrl || undefined
      };

      if (this.isEditMode && this.bookId) {
        console.log("======>"+this.isEditMode +"---"+this.bookId);
        // Mode édition
        this.updateBook({ ...bookData, _id: this.bookId } as Book);
      } else {
        // Mode ajout
        this.createBook(bookData as Omit<Book, '_id' | '__v'>);
      }
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.bookForm.controls).forEach(key => {
        this.bookForm.get(key)?.markAsTouched();
      });
    }
  }

  // Créer un nouveau livre
  private createBook(bookData: Omit<Book, '_id' | '__v'>): void {
    this.bookService.saveBook(bookData as Book).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Livre ajouté avec succès !';
        
        // Rediriger vers la liste après 2 secondes
        setTimeout(() => {
          this.router.navigate(['/livres']);
        }, 2000);
      },
      error: (error) => {
        console.error('Erreur lors de la création du livre:', error);
        this.loading = false;
        this.errorMessage = 'Erreur lors de l\'ajout du livre. Veuillez réessayer.';
      }
    });
  }

  // Mettre à jour un livre existant
  private updateBook(bookData: Book): void {
    this.bookService.updateBook(bookData).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Livre mis à jour avec succès !';
        
        // Rediriger vers la liste après 2 secondes
        setTimeout(() => {
          this.router.navigate(['/livres']);
        }, 2000);
      },
      error: (error) => {
        console.error('Erreur lors de la mise à jour du livre:', error);
        this.loading = false;
        this.errorMessage = 'Erreur lors de la mise à jour du livre. Veuillez réessayer.';
      }
    });
  }

  // Supprimer un livre
  deleteBook(): void {
    if (!this.isEditMode || !this.bookId) return;

    const confirmDelete = confirm('Êtes-vous sûr de vouloir supprimer ce livre ? Cette action est irréversible.');
    
    if (confirmDelete) {
      this.loading = true;
      this.errorMessage = '';

      this.bookService.deleteBook(this.bookId).subscribe({
        next: () => {
          this.loading = false;
          this.successMessage = 'Livre supprimé avec succès !';
          
          setTimeout(() => {
            this.router.navigate(['/livres']);
          }, 1500);
        },
        error: (error) => {
          console.error('Erreur lors de la suppression du livre:', error);
          this.loading = false;
          this.errorMessage = 'Erreur lors de la suppression du livre.';
        }
      });
    }
  }

  // Réinitialiser le formulaire
  resetForm(): void {
    if (this.isEditMode && this.bookId) {
      // En mode édition, recharger les données originales
      this.loadBookForEdit(this.bookId);
    } else {
      // En mode création, vider le formulaire
      this.bookForm.reset({
        available: true,
        price: 0,
        quantity: 0
      });
    }
    
    this.successMessage = '';
    this.errorMessage = '';
  }

  // Gestion d'erreur d'image
  onImageError(event: any): void {
    event.target.style.display = 'none';
  }
}