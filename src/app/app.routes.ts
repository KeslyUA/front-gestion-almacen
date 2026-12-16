import { Routes } from '@angular/router';
import { MainLayout } from './shared/components/main-layout/main-layout';
import { Menu } from './shared/components/menu/menu';
import {Login} from './features/auth/page/login/login';

export const routes: Routes = [
    
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    
    {path:"login",component:Login},

    {path:"",component:MainLayout,children:
        [
            {path:"menu",component:Menu}
        ]
    }
];
