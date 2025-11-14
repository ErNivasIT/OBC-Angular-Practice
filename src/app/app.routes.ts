import { Routes } from '@angular/router';
import { Registration } from './pages/registration/registration';
import { ProfileLayout } from './layout/profile-layout/profile-layout';

export const routes: Routes = [
    {
        path: '', component: ProfileLayout,
        children: [
            { path: 'register', component: Registration },
        ]
    }
];
