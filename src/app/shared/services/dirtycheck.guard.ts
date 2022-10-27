import { Component, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanDeactivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { truncate } from 'fs';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';
import { Observable } from 'rxjs';
// import { ConfirmDialogComponent } from '../components/check-guard-modal/confirm-dialog/confirm-dialog.component';
import { ComponentCanDeactivate } from '../interfaces/component-can-deactivate';
import { NzModalModule } from 'ng-zorro-antd/modal';
@Injectable({
  providedIn: 'root'
})
export class DirtycheckGuard implements CanDeactivate<ComponentCanDeactivate> {
  // private can: boolean = true;
  // isVisible = false;
  constructor(private messasge: NzMessageService, private modalService: NzModalService, readonly router: Router, ) { }

  canDeactivate(
    component: ComponentCanDeactivate,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree | any {
    if (component.canDeactivate()) {
      return true
    } else {
      //const dialogRef = this.modalService.confirm({
        //   nzTitle: 'Are you sure ',  /*+ this.party_name + '?'*/
        //   nzContent: 'You want to logout',
        //   nzOkText: 'Yes, Logout',
        //   nzOkType: 'primary',
        //   nzOkDanger: true,
        //   nzOnOk: (e) => {this.onok(e)},
        //   nzCancelText: 'No',
        //   nzOnCancel: () => { return false}
      return confirm("Your form is incomplete. Are you sure you want to leave this page?")
      //  const dialogRef = this.modalService.confirm({
      //   nzTitle: 'Are you sure ',  /*+ this.party_name + '?'*/
      //   nzContent: 'You want to logout',
      //   nzOkText: 'Yes, Logout',
      //   nzOkType: 'primary',
      //   nzOkDanger: true,
      //   nzOnOk: (e) => {this.onok(e)},
      //   nzCancelText: 'No',
      //   nzOnCancel: () => { return false}
      //  })
      //  return dialogRef.getState();
    }
    //  return true
  }
  // onok(e){
    //  console.log(e);
    // elementref = true;
    // console.log(e);
    
    // this.isVisible = false;
    // return elementref = this.can;
  }

  // nzOnCancel(){
  //   this.isVisible = true;
  // }
// }

  

  // return confirm('Your Data is not saved. Are you sure you want to leave?')


