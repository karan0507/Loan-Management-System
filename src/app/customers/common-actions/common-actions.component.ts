import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-common-actions',
  templateUrl: './common-actions.component.html',
  styleUrls: ['./common-actions.component.css']
})
export class CommonActionsComponent implements OnInit {
  @Input() isModalOpen: boolean = false;
  @Input() action: any;
  @Input() customerData: any;
  @Output() close = new EventEmitter<any>();
  constructor() { }

  ngOnInit(): void {
console.log(this.isModalOpen, this.action);

  }

  handleCancel() {
    this.isModalOpen = false; 
    this.close.emit(false)

  }
}
