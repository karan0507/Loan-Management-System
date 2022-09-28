import { NgxPermissionsService } from 'ngx-permissions';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component } from '@angular/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent {
    UserPermissionDataSubscription : any
    mappingData = []
    constructor(
        private HttpService: HttpService,
        private permissionsService: NgxPermissionsService
        ) 
        {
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
                this.permissionsService.loadPermissions(this.mappingData);
            }
            this.UserPermissionDataSubscription = this.HttpService.globalUserPermissionsData.subscribe((value) => {
                value.push('')
                this.permissionsService.loadPermissions(value);
            });
            // this.message.success('Welcome to Kvix');
            // this.router.navigate(['/dashboard/home']);

        }
}
