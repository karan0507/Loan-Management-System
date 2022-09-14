import { Component, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';

@Component({
  selector: 'app-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.css']
})
export class TransactionComponent implements OnInit {

  constructor(public global: GlobalServicesService) { }
  //modal
  isModalOpen: boolean = false;
  isDeleteTransaction: boolean = false;
  isApproveTransaction: boolean = false;

  tableRadio:string='all';
  ngOnInit(): void {
  }

  handleCancel() {
    this.isModalOpen = false
    this.isDeleteTransaction = false;
    this.isApproveTransaction = false;
  }
}
