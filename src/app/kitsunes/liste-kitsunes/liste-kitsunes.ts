import { Component,inject } from '@angular/core';
import { GestionKitsunes } from '../../gestion-kitsunes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-liste-kitsunes',
  imports: [RouterLink],
  templateUrl: './liste-kitsunes.html',
  styleUrl: './liste-kitsunes.scss',
})
export class ListeKitsunes {
  private gestionKitsunes=inject (GestionKitsunes);
  protected kistunesaffichees= this.gestionKitsunes.kistunes$;
}
