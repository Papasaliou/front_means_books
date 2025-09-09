import { NgForOf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    NgForOf
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {


  // Statistiques du site
  stats = [
    { number: 50, label: 'Livres spirituels', suffix: '+' },
    { number: 200, label: 'Causeries audio', suffix: '+' },
    { number: 12, label: 'Événements annuels', suffix: '' },
    { number: 1000, label: 'Membres actifs', suffix: '+' }
  ];

  // Sections principales du site
  sections = [
    {
      id: 'livres',
      title: 'Livres Spirituels',
      icon: 'bi-book',
      description: 'Explorez notre bibliothèque numérique riche en ouvrages spirituels, livres de théologie islamique, biographies des saints, et textes de sagesse soufie. Des classiques aux publications contemporaines, trouvez les ressources qui nourriront votre âme et approfondiront votre compréhension de l\'Islam.',
      features: [
        'Livres de fiqh et de théologie',
        'Biographies des saints',
        'Textes de spiritualité soufie',
        'Ouvrages en arabe et français'
      ],
      route: '/livres'
    },
    {
      id: 'causeries',
      title: 'Causeries Spirituelles',
      icon: 'bi-mic',
      description: 'Écoutez nos causeries spirituelles inspirantes dispensées par des érudits reconnus. Ces conférences couvrent divers sujets : exégèse coranique, éthique islamique, histoire des prophètes, et enseignements des maîtres soufis. Un trésor de sagesse accessible à tous.',
      features: [
        'Conférences thématiques',
        'Exégèse du Coran',
        'Hadiths et Sîra',
        'Audio haute qualité'
      ],
      route: '/causeries'
    }
  ];

  // Événements religieux
  events = [
    {
      name: 'Gamou',
      description: 'Célébration de la naissance du Prophète (PSL)',
      icon: 'bi-star-fill',
      color: 'text-warning',
      route: '/evenements/gamou'
    },
    {
      name: 'Magal de Touba',
      description: 'Pèlerinage à la ville sainte de Touba',
      icon: 'bi-moon-stars',
      color: 'text-primary',
      route: '/evenements/magal-touba'
    },
    {
      name: 'Magal de Darou',
      description: 'Commémoration à Diourbel',
      icon: 'bi-heart',
      color: 'text-danger',
      route: '/evenements/magal-darou'
    },
    {
      name: 'Kazzu Radiab',
      description: 'Événement spirituel traditionnel',
      icon: 'bi-gem',
      color: 'text-success',
      route: '/evenements/kazzu-radiab'
    }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.animateStatsOnScroll();
  }

  // Navigation vers une section spécifique
  navigateToSection(route: string): void {
    this.router.navigate([route]);
  }

  // Scroll vers une section
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Animation des statistiques au scroll
  private animateStatsOnScroll(): void {
    const observerOptions = {
      threshold: 0.5,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateNumbers();
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observer après que la vue soit initialisée
    setTimeout(() => {
      const statsSection = document.querySelector('.stats-section');
      if (statsSection) {
        observer.observe(statsSection);
      }
    }, 100);
  }

  // Animation des chiffres des statistiques
  private animateNumbers(): void {
    const statElements = document.querySelectorAll('.stat-number');
    
    statElements.forEach((element, index) => {
      const target = this.stats[index].number;
      const suffix = this.stats[index].suffix;
      let current = 0;
      const increment = target / 50;
      
      const updateNumber = () => {
        if (current < target) {
          current += increment;
          element.textContent = Math.floor(current) + suffix;
          requestAnimationFrame(updateNumber);
        } else {
          element.textContent = target + suffix;
        }
      };
      
      updateNumber();
    });
  }

}
