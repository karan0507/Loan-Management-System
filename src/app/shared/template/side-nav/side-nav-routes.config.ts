import { SideNavInterface } from '../../interfaces/side-nav.type';
export const ROUTES: SideNavInterface[] = [
    {
        path: '/dashboard/home',
        permission: 'view_dashboard',
        title: 'Dashboard',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'appstore',
        submenu: []
    },
    {
        path: 'masters',
        permission: '',
        title: 'Masters',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'unordered-list',
        submenu: [
            {
                path: 'masters/employee',
                permission: '',
                title: 'Employees',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            // { 
            //     path: 'masters/delivery-person',
            //  permission:'',
            //     title: 'Delivery person', 
            //     iconType: '', 
            //     icon: '',
            //     iconTheme: '',
            //     submenu: [] 
            // },
            {
                path: 'masters/branches',
                permission: '',
                title: 'Branches',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'masters/vaults',
                permission: '',
                title: 'Vaults',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'masters/scheme',
                permission: '',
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
        permission: 'view_distributor',
        title: 'Distributors',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'user',
        submenu: []
    },
    {
        path: 'customer',
        permission: '',
        title: 'Customer',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'team',
        submenu: []
    },
    {
        path: 'lms',
        permission: '',
        title: 'LMS',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            {
                path: 'lms/authorization-policy',
                permission: '',
                title: 'Authorization Policy',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/loans',
                permission: '',
                title: 'Loans',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/transaction',
                permission: '',
                title: 'Transaction',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            
            {
                path: 'lms/disbursement',
                permission: '',
                title: 'Disbursement',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/repayments',
                permission: '',
                title: 'Repayments',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
          
            {
                path: 'lms/cash-collection',
                permission: '',
                title: 'Cash Collection',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/lms-calculation',
                permission: '',
                title: 'LMS Calculation',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/escrow-statement',
                permission: '',
                title: 'Escrow Statement',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
          
           
        ]
    },
    {
        path: 'lenders',
        permission: '',
        title: 'Lenders',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            {
                path: '/lenders/parent-lenders',
                permission: '',
                title: 'Lender Parent',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: '/lenders/child-lenders',
                permission: '',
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
    //  permission:'',
    //     title: 'Application',
    //     iconType: 'nzIcon',
    //     iconTheme: 'outline',
    //     icon: 'picture',
    //     submenu: []
    // },
    {
        path: 'barcodes',
        permission: '',
        title: 'Barcode',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'qrcode',
        submenu: []
    },
    {
        path: 'payouts',
        permission: '',
        title: 'Payout',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: 'collaterals',
        permission: '',
        title: 'Collaterals',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'node-index',
        submenu: [
            {
                path: 'collaterals/collaterals',
                permission: '',
                title: 'Collaterals',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: '',
                submenu: []
            },
            {
                path: 'collaterals/pickup',
                permission: '',
                title: 'Pickup',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: '',
                submenu: []
            },
            {
                path: 'collaterals/checkin',
                permission: '',
                title: 'Collateral Check-in',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: '',
                submenu: []
            },
            // {
            //     path: 'collaterals/vault-transfer',
            //     permission: '',
            //     title: 'Vault Transfer',
            //     iconType: 'nzIcon',
            //     iconTheme: 'outline',
            //     icon: '',
            //     submenu: []
            // },
            {
                path: 'collaterals/drop',
                permission: '',
                title: 'Drop',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: '',
                submenu: []
            },
            {
                path: 'collaterals/drop-request',
                permission: '',
                title: 'Drop Request',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: '',
                submenu: []
            },]
    },
    // {
    //     path: 'delivery',
    //  permission:'',
    //     title: 'Delivery',
    //     iconType: 'nzIcon',
    //     iconTheme: 'outline',
    //     icon: 'file-text',
    //     submenu: [
    //         {
    //             path: 'delivery/pick-up',
    //  permission:'',
    //             title: 'Pick up',
    //             iconType: '',
    //             icon: '',
    //             iconTheme: '',
    //             submenu: []
    //         },
    //         {
    //             path: 'delivery/drop',
    //  permission:'',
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
        permission: '',
        title: 'Reports',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: 'access-control/permissions',
        permission: '',
        title: 'Access Control',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
]    