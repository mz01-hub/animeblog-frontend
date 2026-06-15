import { Routes } from '@angular/router';
import { PersonajesComponent } from './personajes/personajes';

export const routes: Routes = [
    { path: '', redirectTo: '/inicio', pathMatch: 'full' },
    { path: '**', redirectTo: '/inicio' },
    {
        path: 'inicio',
        loadChildren: () =>
            import('./layout/layout.routes')
                .then(m => m.LAYOUT_ROUTES)
    },
    { path: 'personajes', component: PersonajesComponent }
];

