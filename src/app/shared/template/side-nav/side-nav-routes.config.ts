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
        permission: 'view_masters',
        title: 'Masters',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'unordered-list',
        submenu: [
            {
                path: 'masters/employee',
                permission: 'view_employee',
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
                permission: 'view_branches',
                title: 'Branches',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'masters/vaults',
                permission: 'view_vaults',
                title: 'Vaults',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'masters/scheme',
                permission: 'view_scheme',
                title: 'Schemes',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'masters/payouts',
                permission: 'view_scheme',
                title: 'Payout Schemes',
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
        title: 'Jeweller Partner',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'user',
        submenu: []
    },
    {
        path: 'customer',
        permission: 'view_customer',
        title: 'Customer',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'team',
        submenu: []
    },
    {
        path: 'lms',
        permission: 'view_lms',
        title: 'LMS',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            {
                path: 'lms/authorization-policy',
                permission: 'view_authorization_policy',
                title: 'Authorization Policy',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/loans',
                permission: 'view_loans',
                title: 'Loans',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/transaction',
                permission: 'view_transaction',
                title: 'Transaction',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            
            {
                path: 'lms/disbursement',
                permission: 'view_disbursement',
                title: 'Disbursement',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/repayments',
                permission: 'view_repayments',
                title: 'Repayments',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
          
            {
                path: 'lms/cash-collection',
                permission: 'view_cash_collection',
                title: 'Cash Collection',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/lms-calculation',
                permission: 'view_lms_calculation',
                title: 'LMS Calculation',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: 'lms/escrow-statement',
                permission: 'view_escrowstatement',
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
        permission: 'view_lenders',
        title: 'Lenders',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: [
            {
                path: '/lenders/parent-lenders',
                permission: 'view_parent_lender',
                title: 'Lender Parent',
                iconType: '',
                icon: '',
                iconTheme: '',
                submenu: []
            },
            {
                path: '/lenders/child-lenders',
                permission: 'view_child_lender',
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
        permission: 'view_barcode',
        title: 'Barcode',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'qrcode',
        submenu: []
    },
    {
        path: 'payouts',
        permission: 'view_payout',
        title: 'Payout',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: 'collaterals',
        permission: 'view_collaterals',
        title: 'Collaterals',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'node-index',
        submenu: [
            {
                path: 'collaterals/collaterals',
                permission: 'view_collaterals_list',
                title: 'Collaterals',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: '',
                submenu: []
            },
            {
                path: 'collaterals/pickup',
                permission: 'view_pickup',
                title: 'Pickup',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: '',
                submenu: []
            },
            {
                path: 'collaterals/checkin',
                permission: 'view_collateral_checkin',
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
                permission: 'view_drop',
                title: 'Drop',
                iconType: 'nzIcon',
                iconTheme: 'outline',
                icon: '',
                submenu: []
            },
            {
                path: 'collaterals/drop-request',
                permission: 'view_drop_request',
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
        permission: 'view_report',
        title: 'Reports',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: 'access-control/permissions',
        permission: 'view_access_control',
        title: 'Access Control',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'file-text',
        submenu: []
    },
    {
        path: 'access-control/app-version',
        permission: 'view_access_control',
        title: 'App Version',
        iconType: 'nzIcon',
        iconTheme: 'outline',
        icon: 'appstore',
        submenu: []
    },
    // {
    //     path: 'notification/list',
    //     permission: 'view_access_control',
    //     title: 'Notifications',
    //     iconType: 'nzIcon',
    //     iconTheme: 'outline',
    //     icon: 'notification',
    //     submenu: []
    // },
    // {
    //     path: 'notification/feedback',
    //     permission: 'view_access_control',
    //     title: 'Feedback',
    //     iconType: 'nzIcon',
    //     iconTheme: 'outline',
    //     icon: 'container',
    //     submenu: []
    // },
]    