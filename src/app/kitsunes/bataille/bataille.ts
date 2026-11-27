import { Component, computed, inject, signal } from '@angular/core';
import { GestionKitsunes } from '../../gestion-kitsunes';

@Component({
  selector: 'app-bataille',
  imports: [],
  templateUrl: './bataille.html',
  styleUrl: './bataille.scss',
})
export class Bataille {
  private gestionKitsunes = inject(GestionKitsunes);

  private readonly delaiResultat = 3000;    // 3 secondes avant d'afficher le résultat
  private readonly dureeRepos = 60000;      // 1 minute de repos pour le perdant

  protected choix1 = signal<string | null>(null);
  protected choix2 = signal<string | null>(null);
  protected enCours = signal(false);
  protected resultat = signal('');

  // Seuls les kitsune qui ne sont pas au repos peuvent combattre
  protected disponibles = computed(() =>
    this.gestionKitsunes.kistunes$().filter(k => !k.enRepos)
  );

  // Le bouton "Combat !" est actif si les 2 sont choisis et qu'aucun combat n'est en cours
  protected peutCombattre = computed(() =>
    this.choix1() !== null && this.choix2() !== null && !this.enCours()
  );

  protected choisir(nom: string): void {
    if (this.enCours()) return;

    if (this.choix1() === nom) {
      this.choix1.set(null);
    } else if (this.choix2() === nom) {
      this.choix2.set(null);
    } else if (this.choix1() === null) {
      this.choix1.set(nom);
    } else if (this.choix2() === null) {
      this.choix2.set(nom);
    }
  }

  protected estChoisi(nom: string): boolean {
    return nom === this.choix1() || nom === this.choix2();
  }

  protected combattre(): void {
    const nom1 = this.choix1();
    const nom2 = this.choix2();
    if (nom1 === null || nom2 === null) return;

    const liste = this.gestionKitsunes.kistunes$();
    const k1 = liste.find(k => k.nom === nom1);
    const k2 = liste.find(k => k.nom === nom2);
    if (!k1 || !k2) return;

    // PV de départ : doublés si le kitsune est boosté
    let pv1 = k1.boost ? k1.pv * 2 : k1.pv;
    let pv2 = k2.boost ? k2.pv * 2 : k2.pv;

    // Qui attaque en premier : le plus rapide, tirage au sort si égalité
    let tourDeK1: boolean;
    if (k1.vitesse > k2.vitesse) {
      tourDeK1 = true;
    } else if (k1.vitesse < k2.vitesse) {
      tourDeK1 = false;
    } else {
      tourDeK1 = Math.random() < 0.5;
    }

    // Les kitsune s'attaquent à tour de rôle jusqu'à ce que l'un n'ait plus de PV
    while (pv1 > 0 && pv2 > 0) {
      if (tourDeK1) {
        pv2 = pv2 - k1.force;
      } else {
        pv1 = pv1 - k2.force;
      }
      tourDeK1 = !tourDeK1;
    }

    const gagnant = pv1 > 0 ? k1 : k2;
    const perdant = pv1 > 0 ? k2 : k1;

    // Pendant le combat : message affiché, bouton désactivé, ancien résultat effacé
    this.enCours.set(true);
    this.resultat.set('');

    // Après 3 secondes : résultat et remise en ordre
    setTimeout(() => {
      this.resultat.set(`${gagnant.nom} remporte le combat !`);

      // Le perdant se repose pendant 1 minute
      this.gestionKitsunes.setRepos(perdant.nom, true);
      setTimeout(() => {
        this.gestionKitsunes.setRepos(perdant.nom, false);
      }, this.dureeRepos);

      // Les deux participants perdent leur boost
      this.gestionKitsunes.retirerBoost(k1.nom);
      this.gestionKitsunes.retirerBoost(k2.nom);

      // On désélectionne les deux participants
      this.choix1.set(null);
      this.choix2.set(null);
      this.enCours.set(false);
    }, this.delaiResultat);
  }
}