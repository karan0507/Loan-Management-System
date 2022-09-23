import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-edit-auth-user',
  templateUrl: './add-edit-auth-user.component.html',
  styleUrls: ['./add-edit-auth-user.component.css']
})
export class AddEditAuthUserComponent implements OnInit {
  authUserForm : FormGroup
  addr_proof : any = []
  id_proof: any = []
  constructor(private fb : FormBuilder) { }

  ngOnInit(): void {
    this.authUserForm = this.fb.group({
      full_name:[null, [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      addr_1:[],
      addr_2:[],
      city: [null, [Validators.required]],
      state: [null, [Validators.required]],
      pincode: [null, [Validators.required]],
      phone_no: [null, [Validators.required]],
      aadr_proof:[null, [Validators.required]],
      identity_proof:[null, [Validators.required]]

    })
  }

}
