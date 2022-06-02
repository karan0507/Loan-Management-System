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
        ]
    },
    {
        path: 'lenders',
        title: 'Lenders',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: '',
        title: 'Application',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'picture',
        submenu: [
            { 
                path: '',
                title: 'Level 1', 
                iconType: '', 
                icon: '',
                iconTheme: '',
                submenu: [
                    {
                        path: '',
                        title: 'Level 2',
                        iconType: 'nzIcon',
                        iconTheme: 'outline',
                        icon: '',
                        submenu: []
                    }    
                ] 
            }
        ]
    },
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
        submenu: []
    },
    {
        path: 'delivery',
        title: 'Delivery',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            { 
                path: 'delivery/pick-up',
                title: 'Pick up', 
                iconType: '', 
                icon: '',
                iconTheme: '',
                submenu: [] 
            },
            { 
                path: 'delivery/drop',
                title: 'Drop', 
                iconType: '', 
                icon: '',
                iconTheme: '',
                submenu: [] 
            }
        ]
    },
    {
        path: 'report',
        title: 'Reports',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
]    