import { SideNavInterface } from '../../interfaces/side-nav.type';
export const ROUTES: SideNavInterface[] = [
    {
        path: '/dashboard/home',
        title: 'Dashboard',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'appstore',
        submenu: []
    },
    {
        path: 'masters',
        title: 'Masters',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'unordered-list',
        submenu: [
            {
                path: 'masters/employee',
                title: 'Employees',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            // { 
            //     path: 'masters/delivery-person',
            //     title: 'Delivery person', 
            //     iconType: '', 
            //     icon: '',
            //     iconTheme: '',
            //     submenu: [] 
            // },
            {
                path: 'masters/branches',
                title: 'Branches',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'masters/vaults',
                title: 'Vaults',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'masters/scheme',
                title: 'Schemes',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
        ]
    },
    {
        path: 'distributors',
        title: 'Distributors',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'user',
        submenu: []
    },
    {
        path: 'customer',
        title: 'Customer',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: 'lms',
        title: 'LMS',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            {
                path: 'lms/loans',
                title: 'Loans',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/repayments',
                title: 'Repayments',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/authorization-policy',
                title: 'Authorization Policy',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/disbursement',
                title: 'Disbursement',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/escrow-statement',
                title: 'Escrow Statement',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            { 
                path: 'lms/transaction',
                title: 'Transaction', 
                iconType: '', 
                icon: '',
                iconTheme: '',
                submenu: [] 
            },
            { 
                path: 'lms/lms-calculation',
                title: 'LMS Calculation', 
                iconType: '', 
                icon: '',
                iconTheme: '',
                submenu: [] 
            },
        ]
    },
    {
        path: 'lenders',
        title: 'Lenders',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            {
                path: '/lenders/parent-lenders',
                title: 'Lender Parent',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: '/lenders/child-lenders',
                title: 'Lender',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            }
        ]
    },
    // {
    //     path: 'application',
    //     title: 'Application',
    //     iconType: 'nzIcon',
    //     iconTheme: 'outline',
    //     icon: 'picture',
    //     submenu: []
    // },
    {
        path: 'barcodes',
        title: 'Barcode',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'picture',
        submenu: []
    },
    {
        path: 'collaterals',
        title: 'Collaterals',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            {
                path: 'collaterals/collaterals',
                title: 'Collaterals',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: 'file-text',
                submenu: []
            },
            {
                path: 'collaterals/pickup',
                title: 'Pickup',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: 'file-text',
                submenu: []
            },
            {
                path: 'collaterals/checkin',
                title: 'Collateral Check-in',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: 'file-text',
                submenu: []
            },
            {
                path: 'collaterals/vault-transfer',
                title: 'Vault Transfer',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: 'file-text',
                submenu: []
            },
            {
                path: 'collaterals/drop',
                title: 'Drop',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: 'file-text',
                submenu: []
            },]
    },
    // {
    //     path: 'delivery',
    //     title: 'Delivery',
    //     iconType: 'nzIcon',
    //     iconTheme: 'outline',
    //     icon: 'file-text',
    //     submenu: [
    //         {
    //             path: 'delivery/pick-up',
    //             title: 'Pick up',
    //             iconType: '',
    //             icon: '',
    //             iconTheme: '',
    //             submenu: []
    //         },
    //         {
    //             path: 'delivery/drop',
    //             title: 'Drop',
    //             iconType: '',
    //             icon: '',
    //             iconTheme: '',
    //             submenu: []
    //         }
    //     ]
    // },
    {
        path: 'report',
        title: 'Reports',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: 'access-control/permissions',
        title: 'Access Control',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
]    