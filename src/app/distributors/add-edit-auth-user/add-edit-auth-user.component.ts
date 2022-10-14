import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
// import { NzMessageService } from 'ng-zorro-antd';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-edit-auth-user',
  templateUrl: './add-edit-auth-user.component.html',
  styleUrls: ['./add-edit-auth-user.component.css']
})
export class AddEditAuthUserComponent implements OnInit {
[x: string]: any;
  authUserForm : FormGroup
  addr_proof : any = []
  id_proof: any = []
  currAuthUserId:any;
  currAuthUserDetails:any
  isEdit : boolean = false;
  api_loader = {
    card:false,
    button:false
  }
designationList : any = []

// Documents:
finalDocMaster : any = []
  constructor(private fb : FormBuilder, private http:HttpService, private acroute:ActivatedRoute, private router : Router, 
    private gloabl:GlobalServicesService, private message:NzMessageService) { }

  ngOnInit(): void {
    this.authUserForm = this.fb.group({
      full_name:[null, [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      addr_1:[],
      addr_2:[],
      city: [null, [Validators.required]],
      state: [null, [Validators.required]],
      pincode: [null, [Validators.required]],
      phone_no: [null, [Validators.required]],
      designation: [null, [Validators.required]],
      aadr_proof:[null, [Validators.required]],
      identity_proof:[null, [Validators.required]]

    })
    this.acroute.queryParams.subscribe((res: any) => {
      if (res['id']) {
        this.currAuthUserId = res['id'];
        this.isEdit = true
        this.getAuthorizedUserDetails()
      }
    })
  }

  getAuthorizedUserDetails(){
    if(this.isEdit){
      this.getDesignation()
    }
    this.http.getAuthUserDetails(this.currAuthUserId).subscribe((res:any)=>{

    })

  }

  getDesignations(){
    this.http.getDesignations().subscribe((res:any)=>{
      if(res?.success){
        this.designationList = res?.data
      }
    })
  }
}
