import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-permission',
  templateUrl: './permission.component.html',
  styleUrls: ['./permission.component.css']
})
export class PermissionComponent implements OnInit {
  constructor() { }

  roleName:string;
  ngOnInit(): void { 
  }

  viewTabs = [
    { id: 1, name: 'Permission' },
    { id: 2, name: 'Role Management' },
  ]

}
