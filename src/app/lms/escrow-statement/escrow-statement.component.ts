import { Component, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';

@Component({
  selector: 'app-escrow-statement',
  templateUrl: './escrow-statement.component.html',
  styleUrls: ['./escrow-statement.component.css']
})
export class EscrowStatementComponent implements OnInit {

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
  constructor(public global: GlobalServicesService) { }

  ngOnInit(): void {
  }

}
