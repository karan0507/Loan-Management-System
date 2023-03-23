import { Routes } from '@angular/router';

export const CommonLayout_ROUTES: Routes = [
    {
        path: 'dashboard',
        loadChildren: () => import('../../dashboard/dashboard.module').then(m => m.DashboardModule),
    },
    {
        path: 'profile',
        loadChildren: () => import('../../profile/profile.module').then(m => m.ProfileModule),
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
    {
        path: 'lms',
        loadChildren: () => import('../../lms/lms.module').then(m => m.LmsModule),
    },
    {
        path: 'lenders',
        loadChildren: () => import('../../lenders/lenders.module').then(m => m.LendersModule),
    },
    {
        path: 'application',
        loadChildren: () => import('../../application/application.module').then(m => m.ApplicationModule),
    },
    {
        path: 'collaterals',
        loadChildren: () => import('../../collaterals/collaterals.module').then(m => m.CollateralsModule),
    },
    {
        path: 'delivery',
        loadChildren: () => import('../../delivery/delivery.module').then(m => m.DeliveryModule),
    },
    {
        path: 'report',
        loadChildren: () => import('../../report/report.module').then(m => m.ReportModule),
    },
    {
        path: 'barcodes',
        loadChildren: () => import('../../barcodes/barcodes.module').then(m => m.BarcodesModule),
    },
    {
        path: 'payouts',
        loadChildren: () => import('../../payout/payout.module').then(m => m.PayoutModule),
    },
    {
        path: 'access-control',
        loadChildren: () => import('../../access-control/access-control.module').then(m => m.AccessControlModule),
    },

    {
        path: 'notification',
        loadChildren: () => import('../../notifications/notifications.module').then(m => m.NotificationsModule),
    },
];