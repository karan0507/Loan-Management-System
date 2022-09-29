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
    'button': false,
    'card': false
  }
  //  Table attributes
  rolesList: any[];
  isOkLoading:boolean=false;

  ngOnInit(): void {
    this.roleForm = new FormGroup({
      role: new FormControl('', [Validators.required]),
    });
    this.getRoleList()
  } 

  getRoleList() {
    this.api_call_loader['listLoader'] = true;
    this.http.getRoles().subscribe((res: any) => {
      if (res?.success) {
        this.rolesList = res?.data;
        this.api_call_loader['listLoader'] = false;
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false;
      }
    })
  }

  

  //modal
  isRoleModalOpen = false;
  roleForm: FormGroup;
  isEditMode:boolean=false;
  showModal(isEdit, id?): void {
    this.isEditMode=isEdit;
    this.isRoleModalOpen = true;
    this.roleForm.reset();
    if(this.isEditMode){
      this.api_call_loader['card'] = true;
      this.setValuesForEdit(id);
    }
  }
  
  handleOk(): void {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('role_name', this.roleForm.get('role').value);
    if(this.isEditMode){
      formData.append('role_id', this.roleForEdit.id);
      this.http.editRole(formData).subscribe(res=> {
        this.isOkLoading = false;
        if (res?.success) {
          this.getRoleList();
          this.message.success(res?.message);
          this.isRoleModalOpen = false;
        } else {
          this.message.error(res?.message);
        }
      })
    }
    else{
      this.http.addRole(formData).subscribe(res=> {
        this.isOkLoading = false;
        if (res?.success) {
          this.getRoleList();
          this.message.success(res?.message);
          this.isRoleModalOpen = false;
        } else {
          this.message.error(res?.message);
        }
      })
    }
  }
  roleForEdit:any;
  setValuesForEdit(id){
    this.roleForEdit=this.rolesList.filter(role=> role.id==id)[0];
    this.roleForm.get('role').setValue(this.roleForEdit?.name);
  }

  handleCancel(): void {
    this.isRoleModalOpen = false;
  }
}
