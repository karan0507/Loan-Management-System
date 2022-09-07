import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-role-management',
  templateUrl: './role-management.component.html',
  styleUrls: ['./role-management.component.css']
})
export class RoleManagementComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService) { }
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  page: any 
  globalPageSize: any;
  total_count: any = 5;
  rolesList: any = [
    {id:1,name:'Rohit'},
    {id:2,name:'Marketing Executive'},
    {id:3,name:'Team-Lead'},
    {id:4,name:'Manager'},
    {id:5,name:'Senior Manager'},
    {id:6,name:'BDO'},
    {id:7,name:'Delivery Person'},
  ];


  ngOnInit(): void {
    this.roleForm = new FormGroup({
      role: new FormControl('', [Validators.required]),
    });
    this.page = 1;
    this.globalPageSize = '30';
    this.getRoleList()
  } 

  getRoleList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    this.api_call_loader['listLoader'] = false
    // this.http.getCollateralsList().subscribe((res: any) => {
    //   if (res?.success) {
    //     this.rolesList = res?.data
    //     this.api_call_loader['listLoader'] = false
    //   } else {
    //     this.message.error(res?.message)
    //     this.api_call_loader['listLoader'] = false
    //   }
    // })
  }

  

  //modal
  isRoleModalOpen = false;
  roleForm: FormGroup;
  isEditMode:boolean=false;
  showModal(isEdit): void {
    this.isEditMode=isEdit;
    this.isRoleModalOpen = true;
  }

  handleOk(): void {
    this.isRoleModalOpen = false;
  }

  handleCancel(): void {
    this.isRoleModalOpen = false;
  }
}
