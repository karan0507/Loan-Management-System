import { Component, Injectable } from '@angular/core';
import { CanDeactivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router, CanActivate, ActivatedRoute, NavigationEnd } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalCloseComponent, NzModalService } from 'ng-zorro-antd/modal';
import { Observable } from 'rxjs';
import { filter, tap } from 'rxjs/operators';
import { ComponentCanDeactivate } from '../interfaces/component-can-deactivate';

@Injectable({
  providedIn: 'root'
})
export class DirtycheckGuard implements CanDeactivate<ComponentCanDeactivate> {
  private can: boolean = true;
  defendAgainstBrowserBackButton: boolean
  constructor(private messasge: NzMessageService, private modal: NzModalService, readonly router: Router) { }

  canDeactivate(
    component: ComponentCanDeactivate,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree | any{
    // return component.canDeactivate ? component.canDeactivate() : this.modal.confirm;
    if (component.canDeactivate()) {
      return true;
    } else{
      return confirm('Your Data is not saved. Are you sure you want to leave?');
      //   return (this.modal.confirm({
      //   nzTitle: 'Redirection without saving ',  /*+ this.party_name + '?'*/
      //   nzContent: 'Your Data is not saved. Are you sure you want to leave?',
      //   nzOkText: '',
      //   nzOkType: 'primary',
      //   nzOkDanger: true,
      //   nzOnOk: () => { return true },
      //   nzCancelText: 'No',
      //   nzOnCancel: () => { return false }
      // })) ;
    }
    component.canDeactivate()

    // if(component.canDeactivate){
    //   return true
    // } else{
    //   const dialogRef = this.modal.confirm();
    //   return this.modal.confirm({
    //         nzTitle: 'Redirection without saving ',  /*+ this.party_name + '?'*/
    //         nzContent: 'Your Data is not saved. Are you sure you want to leave?',
    //         nzOkText: '',
    //         nzOkType: 'primary',
    //         nzOkDanger: true,
    //         nzOnOk: () => { return this.can },
    //         nzCancelText: 'No',
    //         nzOnCancel: () => { return false }
    //       })) ;
    }
  }
  // return confirm('Your Data is not saved. Are you sure you want to leave?')


