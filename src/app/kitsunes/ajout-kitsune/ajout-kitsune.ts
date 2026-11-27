import { Component, inject, signal } from '@angular/core';
import { GestionKitsunes } from '../../gestion-kitsunes';
import { Router } from '@angular/router';
import { form, min, required, validate } from '@angular/forms/signals';
import { FormField,FormRoot } from '@angular/forms/signals';

@Component({
  selector: 'app-ajout-kitsune',
  imports: [FormField,FormRoot],
  templateUrl: './ajout-kitsune.html',
  styleUrl: './ajout-kitsune.scss',
})
export class AjoutKitsune {
  private gestionKitsunes = inject(GestionKitsunes);     
  private router = inject(Router);

  protected readonly modele = signal({
    nom: '', description: '', pv: 100, force: 10, vitesse: 10,
  });

  protected readonly form = form(
    this.modele,
    (schema) => {
      required(schema.nom, { message: 'Le nom est obligatoire' });
      validate(schema.nom, ({ value }) =>
        this.gestionKitsunes.nomExiste(value())
          ? { kind: 'nomPris', message: 'Ce nom est déjà utilisé' }
          : null
      );
      required(schema.description, { message: 'La description est obligatoire' });
      min(schema.pv, 1, { message: 'Les PV doivent être au moins 1' });
      min(schema.force, 1, { message: 'La force doit être au moins 1' });
      min(schema.vitesse, 1, { message: 'La vitesse doit être au moins 1' });
    },
    {
      submission: {
        action: async () => this.ajouter(),
      },
    },
  );

  protected ajouter(): void {
    if (this.form().invalid()) return;
    const v = this.form().value();
    this.gestionKitsunes.ajouter(v.nom, v.description, v.pv, v.force, v.vitesse);

    this.modele.set({ nom: '', description: '', pv: 100, force: 10, vitesse: 10 });
    this.form().reset();
    this.router.navigate(['/kitsunes']);
  }
}
