import { Component,inject } from '@angular/core';
import { GestionKitsunes } from '../../gestion-kitsunes';

@Component({
  selector: 'app-liste-kitsunes',
  imports: [],
  templateUrl: './liste-kitsunes.html',
  styleUrl: './liste-kitsunes.scss',
})
export class ListeKitsunes {
  private gestionKitsunes=inject (GestionKitsunes);
  protected kistunesaffichees= this.gestionKitsunes.kistunes$;
}
