import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-distributors',
  templateUrl: './distributors.component.html',
  styleUrls: ['./distributors.component.css']
})
export class DistributorsComponent implements OnInit {
  //  Modal Actions
  isModalOpen: boolean = false;
  isAuthorizeUser: boolean = false
  isDeleteDistibutor: boolean = false;

  tableData = [
    {
      "userId": "rirani",
      "jobTitleName": "Developer",
      "firstName": "Romin",
      "lastName": "Irani",
      "preferredFullName": "Romin Irani",
      "employeeCode": "E1",
      "region": "CA",
      "phoneNumber": "408-1234567",
      "emailAddress": "romin.k.irani@gmail.com"
    },
  ]

  authorizedUserData: any = [
    {
      "userId": "rirani",
      "jobTitleName": "Developer",
      "firstName": "Romin",
      "lastName": "Irani",
      "preferredFullName": "Romin Irani",
      "employeeCode": "E1",
      "region": "CA",
      "phoneNumber": "408-1234567",
      "emailAddress": "romin.k.irani@gmail.com"
    },
  ]

  constructor() { }

  ngOnInit(): void {
  }

  handleCancel() {
    this.isAuthorizeUser = false
    this.isDeleteDistibutor = false
     this.isModalOpen = false
  }

}
