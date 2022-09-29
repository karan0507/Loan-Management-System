import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-common-actions',
  templateUrl: './common-actions.component.html',
  styleUrls: ['./common-actions.component.css']
})
export class CommonActionsComponent implements OnInit {
  @Input() isModalOpen: boolean = false;
  @Input() action: any;
  @Input() _currDocumentData: any;
  @Output() close = new EventEmitter<any>();

  // Document Type:
  isDoubleSide : boolean = false;
  currentDocumentType : any = 1

  constructor() { }

  ngOnInit(): void {
      console.log(this.isModalOpen, this.action, this._currDocumentData);
  }

  handleCancel() {
    this.isModalOpen = false; 
    this.close.emit(false)

  }
}
