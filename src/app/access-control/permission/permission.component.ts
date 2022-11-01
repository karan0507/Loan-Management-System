import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-permission',
  templateUrl: './permission.component.html',
  styleUrls: ['./permission.component.css']
})
export class PermissionComponent implements OnInit {
  constructor(private http: HttpService, private message: NzMessageService) { }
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
  checkBoxGroup:any[];
  getRoleMapping() {
    this.api_call_loader['listLoader'] = true;
    this.http.getRoleMapping(this.roleName).subscribe((res: any) => {
      if (res?.success) {
        this.roleMappings = res?.data?.role_controler_mapping;
        this.api_call_loader['listLoader'] = false;
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false;
      }
    })
  }
}
