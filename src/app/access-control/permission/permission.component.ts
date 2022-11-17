import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-permission',
  templateUrl: './permission.component.html',
  styleUrls: ['./permission.component.css']
})
export class PermissionComponent implements OnInit {
  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  api_call_loader = {
    'listLoader': false,
    'button': false,
    'card': false
  }
  roleName: string;
  ngOnInit(): void {
  }

  viewTabs = [
    { id: 1, name: 'Permission' },
    { id: 2, name: 'Role Management' }, 
  ]
  isLoading:boolean=false;
  rolesList: any[];
  getRoleList() {
   this.isLoading=true;
    this.http.getRoles().subscribe((res: any) => {
      if (res?.success) {
        this.isLoading=false;
        this.rolesList = res?.data;
        // this.api_call_loader['listLoader'] = false;
      } else {
        this.isLoading=false;
        this.message.error(res?.message)
        // this.api_call_loader['listLoader'] = false;
      }
    })
  }

  roleMappings:any[];
  checkBoxGroup: any = {};
  moduleCheckbox:any={};
  getRoleMapping() {
    if(!this.roleName){return}
    this.api_call_loader['card'] = true;
    this.http.getRoleMapping(this.roleName).subscribe((res: any) => {
      if (res?.success) {
        this.roleMappings = res?.data?.role_controler_mapping;
        this.api_call_loader['card'] = false;
        this.roleMappings.forEach(controller => {
          let isAllChecked:boolean=false;
          controller?.controller_function.forEach(elem => { 
            this.checkBoxGroup[elem.slug_id] = elem.flag;
            isAllChecked=elem.flag; 
          });
          this.moduleCheckbox[controller?.module]=isAllChecked;
        });
      } else {
        this.message.error(res?.message)
        this.api_call_loader['card'] = false;
      }
    })
  }

  onModuleCheckbox(module:any){
    module?.controller_function.forEach(elem=> this.checkBoxGroup[elem.slug_id]=this.moduleCheckbox[module?.module]);
  }

  isOkLoading: boolean;
  handleOkSubmit(){
    this.isOkLoading = true;
    let controler_assigned: any[] = [];
    for (let i in this.checkBoxGroup) {
      if (this.checkBoxGroup[i] === true) {
        controler_assigned.push(parseInt(i));
      }
    }

    let formData = new FormData();
    formData.append('role_id', this.roleName);
    formData.append('controler_assigned', JSON.stringify(controler_assigned));

    this.http.postRoleMapping(formData).subscribe(res => {
       this.isOkLoading = false;
      if (res?.success) {
        this.message.success(res?.message);
        this.getRoleMapping();
      } else {
        this.message.error(res?.message);
      }
    }, err=> this.isOkLoading = false);
  }

  onReset(){
    this.roleMappings.forEach(controller => {
      controller?.controller_function.forEach(elem => { this.checkBoxGroup[elem.slug_id] = false });
    });
  }
}
