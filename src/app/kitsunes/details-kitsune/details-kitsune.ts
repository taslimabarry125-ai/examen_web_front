import { Component, inject } from '@angular/core';
import { GestionKitsunes } from '../../gestion-kitsunes';

@Component({
  selector: 'app-details-kitsune',
  imports: [],
  templateUrl: './details-kitsune.html',
  styleUrl: './details-kitsune.scss',
})
export class DetailsKitsune {
  private gestionKitsune =inject (GestionKitsunes)
  
  protected kitsunesAffichees= this.gestionKitsune.kistunes$();
}
