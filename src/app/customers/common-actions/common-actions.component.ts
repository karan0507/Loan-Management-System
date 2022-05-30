import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-common-actions',
  templateUrl: './common-actions.component.html',
  styleUrls: ['./common-actions.component.css']
})
export class CommonActionsComponent implements OnInit {
  isModalOpen: boolean = false;
  @Input() action: any;
  @Input() customerData: any;

  constructor() { }

  ngOnInit(): void {
  }

  handleCancel() {

  }
}
