import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GlobalServicesService } from '../../services/global-services.service';

@Component({
  selector: 'app-status-change-modal',
  templateUrl: './status-change-modal.component.html',
  styleUrls: ['./status-change-modal.component.css']
})
export class StatusChangeModalComponent implements OnInit {

  constructor(public global: GlobalServicesService, private fb: FormBuilder) { }
  @Input() isModalOpen:boolean;
  @Input() isOkLoading:boolean;
  @Input() stackHolder:string;
  @Output() statusChange= new EventEmitter<any>();
  @Output() closeModal= new EventEmitter<boolean>();
  statusForm:FormGroup;
  ngOnInit(): void {
    this.statusForm = this.fb.group({
      status: ['', [Validators.required]],
      remark: ['', [Validators.required]],
    })
  }

  onStatusChange(){
    console.log(this.statusForm.value);
    // this.statusChange.emit(this.statusForm);
  }

}
