import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { GlobalServicesService } from '../../services/global-services.service';

@Component({
  selector: 'app-status-change-modal',
  templateUrl: './status-change-modal.component.html',
  styleUrls: ['./status-change-modal.component.css']
})
export class StatusChangeModalComponent implements OnInit {

  constructor(public global: GlobalServicesService) { }
  @Input() isModalOpen:boolean;
  @Input() isOkLoading:boolean;
  @Input() stackHolder:string;
  @Output() statusChange= new EventEmitter<any>();
  @Output() closeModal= new EventEmitter<boolean>();
  status:any;

  ngOnInit(): void {
    // this.status
  }

  onStatusChange(){
    this.statusChange.emit(this.status);
  }

}
