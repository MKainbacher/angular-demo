import { Routes } from '@angular/router';
import { Page1 } from './pages/page-1/page-1';
import { Page2 } from './pages/page-2/page-2';
import { Page3 } from './pages/page-3/page-3';

export const routes: Routes = [
    {
        path: 'page-1',
        component: Page1
    },
    {
        path: 'page-2',
        component: Page2
    },
    {
        path: 'page-3',
        component: Page3
    }
];
