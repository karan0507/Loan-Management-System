import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-transaction',
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.css']
})
export class TransactionComponent implements OnInit {

  constructor() { }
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
