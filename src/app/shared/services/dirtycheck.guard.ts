import { Component, Injectable } from '@angular/core';
import { CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router, CanActivate, ActivatedRoute } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalCloseComponent, NzModalService } from 'ng-zorro-antd/modal';
import { Observable } from 'rxjs';
import { ComponentCanDeactivate } from '../interfaces/component-can-deactivate';

@Injectable({
  providedIn: 'root'
})
export class DirtycheckGuard implements CanDeactivate<ComponentCanDeactivate> {
  private can: boolean = false;
  constructor(private messasge:NzMessageService, private modal:NzModalService){}

  canDeactivate(
    component: ComponentCanDeactivate,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if(component.canDeactivate()){
      return true;
    }else{
      return confirm('Your Data is not saved. Are you sure you want to leave?')
      //  this.modal.confirm({
      //   nzTitle: 'Redirection without saving ',  /*+ this.party_name + '?'*/
      //   nzContent: 'Your Data is not saved. Are you sure you want to leave?',
      //   nzOkText: '',
      //   nzOkType: 'primary',
      //   nzOkDanger: true,
      //   nzOnOk: () => this.onokay(),
      //   nzCancelText: 'No',
      //   nzOnCancel: () => console.log('Cancel')
    //});
    }
      return component.canDeactivate();
  }
  // onokay() {
   
  // }
}
