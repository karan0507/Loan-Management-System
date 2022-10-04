import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-invoice',
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.css']
})
export class InvoiceComponent implements OnInit {
  @Input() isVisibleInvoice : any;
  @Input() invoiceArray : any;
  @Output() closeModal = new EventEmitter<any>();

  constructor() { }

  ngOnInit(): void {
  }
  handleCancel(){
    
    let data= {
      modal: false,
    }
    this.closeModal.emit(data);
  
}
  handleOk(){

  }

}
