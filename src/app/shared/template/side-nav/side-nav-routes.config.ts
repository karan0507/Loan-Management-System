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
            { 
                path: 'masters/delivery-person',
                title: 'Delivery person', 
                iconType: '', 
                icon: '',
                iconTheme: '',
                submenu: [] 
            },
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
        path: '',
        title: 'LMS',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            { 
                path: '',
                title: 'Level 1', 
                iconType: '', 
                icon: '',
                iconTheme: '',
                submenu: [] 
            }
        ]
    },
    {
        path: '',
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
        path: '',
        title: 'Barcode',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'picture',
        submenu: []
    },
    {
        path: '',
        title: 'Collaterals',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: '',
        title: 'Delivery',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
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
        path: '',
        title: 'Reports',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
]    