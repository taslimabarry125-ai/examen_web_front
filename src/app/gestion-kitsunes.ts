import { Injectable,signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GestionKitsunes {
  private kitsunes=signal<Kitsune[]>([
   {
    nom: 'Kaede',
    description: 'Un renard roux au pelage couleur de feuille d’érable, patient et rusé.',
    pv: 90, force: 14, vitesse: 12,
    enRepos: false, victoires: 7, boost: false,
  },
  {
    nom: 'Yuki',
    description: 'Un renard des neiges, discret et très rapide, qui se repose souvent.',
    pv: 75, force: 9, vitesse: 18,
    enRepos: true, victoires: 3, boost: false,
  },
  {
    nom: 'Ren',
    description: 'Un ancien à neuf queues, craint de tous les kitsunes de la forêt.',
    pv: 120, force: 19, vitesse: 10,
    enRepos: false, victoires: 15, boost: true,
  },
  {
    nom: 'Sora',
    description: 'Un jeune renard du ciel, fragile mais d’une vitesse presque insaisissable.',
    pv: 65, force: 8, vitesse: 20,
    enRepos: false, victoires: 1, boost: false,
  },
  {
    nom: 'Tsuki',
    description: 'Un renard lunaire qui ne combat que la nuit, et qui s’y prépare au calme.',
    pv: 100, force: 12, vitesse: 14,
    enRepos: true, victoires: 9, boost: true,
  },
]);

public kistunes$= this.kitsunes.asReadonly();
public booster(nom: string): void {
  this.kitsunes.update(liste =>
    liste.map(k => k.nom === nom ? { ...k, boost: true } : k)
  );
}

public nomExiste(nom: string): boolean {
  const cible = nom.trim().toLowerCase();
  return this.kitsunes().some(k => k.nom.trim().toLowerCase() === cible);
}

public ajouter(nom: string, description: string, pv: number, force: number, vitesse: number): void {
  this.kitsunes.update(liste => [
    ...liste,
    { nom: nom.trim(), description, pv, force, vitesse, enRepos: false, victoires: 0, boost: false },
  ]);
}

public setRepos(nom: string, valeur: boolean): void {
  this.kitsunes.update(liste =>
    liste.map(k => k.nom === nom ? { ...k, enRepos: valeur } : k)
  );
}

public retirerBoost(nom: string): void {
  this.kitsunes.update(liste =>
    liste.map(k => k.nom === nom ? { ...k, boost: false } : k)
  );
}
}

export interface Kitsune {
  nom:string;
  description:string;
  pv:number;
  force:number;
  vitesse:number;
  enRepos:boolean;
  victoires:number;
  boost:boolean;
}