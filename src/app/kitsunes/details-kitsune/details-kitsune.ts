import { Component, computed, inject, OnInit,signal } from '@angular/core';
import { GestionKitsunes } from '../../gestion-kitsunes';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-details-kitsune',
  imports: [],
  templateUrl: './details-kitsune.html',
  styleUrl: './details-kitsune.scss',
})
export class DetailsKitsune implements OnInit{
  private gestionKitsune =inject (GestionKitsunes);
  private route =inject(ActivatedRoute);
  private router = inject(Router);
  
  private nomRecherche = signal<string | null>(null);

  protected kitsune = computed(() =>
    this.gestionKitsune.kistunes$().find(k => k.nom === this.nomRecherche())
  );

  private readonly probabiliteBoost = 0.25;
  protected readonly essaisMax = 3;
  protected echecs = signal(0);

  protected messageEchecs = computed(
  () => `Échecs : ${this.echecs()} / ${this.essaisMax}`
);

  protected tenterBoost(): void {
    const nom = this.nomRecherche();
    if (nom === null) return;

    if (Math.random() < this.probabiliteBoost) {
      this.gestionKitsune.booster(nom);
    } else {
    this.echecs.update(n => n + 1);
  }
}

ngOnInit(): void {
  this.route.paramMap.subscribe((params) => {
    const nom = params.get('nom');
    this.nomRecherche.set(nom);
    this.echecs.set(0);   
    const existe = this.gestionKitsune.kistunes$().some(k => k.nom === nom);
    if (!existe) {
      this.router.navigate(['/introuvable'], { replaceUrl: true });
    }
  });
}



}
