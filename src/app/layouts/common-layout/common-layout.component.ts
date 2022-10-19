import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from "@angular/router";
import { NzMessageService } from 'ng-zorro-antd/message';
import { NgxPermissionsService } from 'ngx-permissions';
import { Observable } from "rxjs";
import { distinctUntilChanged, filter, map, startWith } from "rxjs/operators";
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { IBreadcrumb } from "../../shared/interfaces/breadcrumb.type";
import { ThemeConstantService } from '../../shared/services/theme-constant.service';

@Component({
    selector: 'app-common-layout',
    templateUrl: './common-layout.component.html',
})

export class CommonLayoutComponent {

    breadcrumbs$: Observable<IBreadcrumb[]>;
    contentHeaderDisplay: string;
    isFolded: boolean;
    isSideNavDark: boolean;
    isExpand: boolean;
    selectedHeaderColor: string;
    showBreadCrumb: any;
    UserPermissionDataSubscription: any
    isSlash: boolean = false
    mappingData = [];
    debounce : any
    // Global Route Data:
    globalCommonData: any = [];

    // Branch List API:
    branchData: any[]
    selectedBranch: any = 0;
    hideBranchFilter: boolean;

    // Add Button:
    hidGlobalButton: boolean;
    // Status 
    isShowStatus: boolean = false;
    constructor(private router: Router, private activatedRoute: ActivatedRoute, private themeService: ThemeConstantService, private message: NzMessageService,
        private http: HttpService, private permissionsService: NgxPermissionsService, public globaldata: GlobalServicesService) {
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd),
            map(() => {
                let child = this.activatedRoute.firstChild;
                while (child) {
                    if (child.firstChild) {
                        child = child.firstChild;
                    } else if (child.snapshot.data && child.snapshot.data['headerDisplay']) {
                        return child.snapshot.data['headerDisplay'];
                    } else {
                        return null;
                    }
                }
                return null;
            })
        ).subscribe((data: any) => {
            this.contentHeaderDisplay = data;
        });
    }

    ngOnInit() {
        if (localStorage.getItem('kvix_user_data')) {
            var check_token_exists = JSON.parse(localStorage.getItem('kvix_user_data')).token;
            if (check_token_exists) {
                this.VerifyUserFunction()
            }
        }
        else {
            this.router.navigate(['/authentication/login']);
            this.message.error('Authorization Details Not Found, Kindly Login again');
        }
        this.breadcrumbs$ = this.router.events.pipe(
            startWith(new NavigationEnd(0, '/', '/')),
            filter(event => event instanceof NavigationEnd), distinctUntilChanged(),
            map(data => this.buildBreadCrumb(this.activatedRoute.root))
        );
        this.getBranchList()
        this.themeService.isMenuFoldedChanges.subscribe(isFolded => this.isFolded = isFolded);
        this.themeService.isSideNavDarkChanges.subscribe(isDark => this.isSideNavDark = isDark);
        this.themeService.selectedHeaderColor.subscribe(color => this.selectedHeaderColor = color);
        this.themeService.isExpandChanges.subscribe(isExpand => this.isExpand = isExpand);
        this.globaldata.globalBranchData.subscribe((res: any) => {
            if (res) {
                this.selectedBranch = res
            }
        })
    }

    private buildBreadCrumb(route: ActivatedRoute, url: string = '', breadcrumbs: IBreadcrumb[] = []): IBreadcrumb[] {
        let label = '', path = '/', display = null, title, params = '';

        if (route.routeConfig) {
            if (route.routeConfig.data) {
                label = route.routeConfig.data['title'];
                if (route.routeConfig.data['custom_url']) {
                    path += route.routeConfig.data['custom_url'];
                } else {
                    path += route.routeConfig.path;
                }
                if (route.routeConfig.data['parent'] && route.routeConfig.data['title']) {
                    this.isSlash = true
                } else if (route.routeConfig.data['parent'] && !route.routeConfig.data['title']) {
                    this.isSlash = false
                }
                this.showBreadCrumb = route.routeConfig.data['parent'];
                this.hideBranchFilter = route.routeConfig.data['hideBranchFilter'];
                this.isShowStatus = route.routeConfig.data['showStatus'];
                this.globalCommonData = route.routeConfig.data?.globalCommonData;

            }
        }
        // else {
        //     label = 'Dashboard';
        //     path += 'dashboard';
        // }

        const nextUrl = path && path !== '/dashboard' ? `${url}${path}` : url;
        const breadcrumb = <IBreadcrumb>{
            label: label, url: nextUrl, title: title
        };

        const newBreadcrumbs = label ? [...breadcrumbs, breadcrumb] : [...breadcrumbs];
        if (route.firstChild) {
            return this.buildBreadCrumb(route.firstChild, nextUrl, newBreadcrumbs);
        }
        return newBreadcrumbs;
    }


    VerifyUserFunction() {
        this.http.VerifyUser().subscribe((res) => {
            if (res.success) {
                localStorage.setItem('kvix_user_data', JSON.stringify(res.data));
                if (localStorage.getItem('kvix_user_data')) {
                    let check_token_exists = []
                    let temp = JSON.parse(localStorage.getItem('kvix_user_data')).role_permission?.role_controler_mapping;
                    for (let i = 0; i < temp.length; i++) {
                        for (let j = 0; j < temp[i]?.controller_function?.length; j++) {
                            check_token_exists.push(temp[i].controller_function[j])
                        }
                    }
                    for (let i = 0; i < check_token_exists.length; i++) {
                        this.mappingData.push(check_token_exists[i]?.slug_name);
                    }
                    // console.log(this.mappingData);

                    // JSON.parse(localStorage.getItem('kvix_user_data')).role_permission?.role_controler_mapping.forEach(element => {
                    //     check_token_exists = element?.controller_function;
                    //     check_token_exists.push('')
                    // });
                    this.permissionsService.loadPermissions(this.mappingData);
                }
                this.UserPermissionDataSubscription = this.http.globalUserPermissionsData.subscribe((value) => {
                    value.push('')
                    this.permissionsService.loadPermissions(value);
                });
                // this.message.success('Welcome to Kvix');
                // this.router.navigate(['/dashboard/home']);
                this.globaldata.sendUserData(localStorage.getItem('kvix_user_data'));
             
            }
            else {
                this.router.navigate(['/authentication/login']);
                this.message.error(res.message);
                localStorage.removeItem('kvix_user_data')
            }
        }, (err) => {
            this.router.navigate(['/authentication/login']);
            this.message.error('Oops! something went wrong, Kindly Login again');
            localStorage.removeItem('kvix_user_data')
        })
    }

    onBranchValueChange() {
        if (this.selectedBranch == 0) {
            this.globaldata.setBranchDetails(this.selectedBranch);
        } else if (this.selectedBranch == null || this.selectedBranch == undefined || this.selectedBranch == 'null') {
            this.selectedBranch = 0
            this.globaldata.setBranchDetails(this.selectedBranch)
        } else {
            this.globaldata.setBranchDetails(this.selectedBranch)
        }
    }

    debounceMethod(search?) {
        clearTimeout(this.debounce);
        this.debounce = setTimeout(() => {
              this.getBranchList(search);
        }, 500);
  }

    getBranchList(search?) {
        let data = {}
        data['page'] = 1;
        data['limit'] = '30';
        if(search){
            data['keyword'] = search;
        }
        this.http.getBranchList(data).subscribe((res: any) => {
            if (res?.success) {
                this.branchData = res?.data?.results
            }
        })
    }

    // getBranchData(data){
    //     this.branchData = this.globaldata.getDataForKeyEvent('branch',data)
    //     console.log(this.branchData);
    // }
}