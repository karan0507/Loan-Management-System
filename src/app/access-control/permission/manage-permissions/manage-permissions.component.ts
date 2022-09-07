import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-manage-permissions',
  templateUrl: './manage-permissions.component.html',
  styleUrls: ['./manage-permissions.component.css']
})
export class ManagePermissionsComponent implements OnInit {

  constructor() { }
  api_call_loader = {
    'listLoader': false, 
    'button': false
  }
  ngOnInit(): void {
  }

}
