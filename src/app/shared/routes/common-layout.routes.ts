import { Routes } from '@angular/router';

export const CommonLayout_ROUTES: Routes = [
    {
        path: 'dashboard',
        loadChildren: () => import('../../dashboard/dashboard.module').then(m => m.DashboardModule),
    },
    {
        path: 'masters',
        loadChildren: () => import('../../masters/masters.module').then(m => m.MastersModule),
    },
    {
        path: 'distributors',
        loadChildren: () => import('../../distributors/distributors.module').then(m => m.DistributorsModule),
    },
    {
        path: 'customer',
        loadChildren: () => import('../../customers/customers.module').then(m => m.CustomersModule),
    },
];