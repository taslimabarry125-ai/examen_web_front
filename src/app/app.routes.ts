import { Routes } from '@angular/router';
import { ListeKitsunes } from './kitsunes/liste-kitsunes/liste-kitsunes';
import { AjoutKitsune } from './kitsunes/ajout-kitsune/ajout-kitsune';
import { DetailsKitsune } from './kitsunes/details-kitsune/details-kitsune';
import { Bataille } from './kitsunes/bataille/bataille';
import { KitsuneIntrouvable } from './kitsunes/kitsune-introuvable/kitsune-introuvable';
import { NotFound } from './shared/not-found/not-found';

export const routes: Routes = [
    {
        path:'kitsunes',
        component:ListeKitsunes
    },

    {
        path:'bataille',
        component:Bataille
    },
    {
        path:'kitsunes/nouveau',
        component:AjoutKitsune
    },
    {
        path:'kitsunes/:nom',
        component:DetailsKitsune
    },
    {
        path:'introuvable',
        component:KitsuneIntrouvable
    },
    {
        path:'',
        redirectTo:'/kitsunes',
        pathMatch:'full'
    },
    {
        path:'**',
        component:NotFound
    }

];
