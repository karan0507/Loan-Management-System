import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-repayments',
  templateUrl: './repayments.component.html',
  styleUrls: ['./repayments.component.css']
})
export class RepaymentsComponent implements OnInit {
isModalOpen : boolean = false;
isDeleteRepayment : boolean = false;
isAddRepayment : boolean = false;
  tableData = [
    {
    "userId":"rirani",
    "jobTitleName":"Developer",
    "firstName":"Romin",
    "lastName":"Irani",
    "preferredFullName":"Romin Irani",
    "employeeCode":"E1",
    "region":"CA",
    "phoneNumber":"408-1234567",
    "emailAddress":"romin.k.irani@gmail.com"
    },
  ]
  constructor() { }

  ngOnInit(): void {
  }

  handleCancel(){
    this.isModalOpen = false
    this.isDeleteRepayment = false;
    this.isAddRepayment = false;
  }

}
