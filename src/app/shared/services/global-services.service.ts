import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';

@Injectable({
      providedIn: 'root'
})
export class GlobalServicesService {
      public globalUserData = new ReplaySubject<any>();
      public globalBranchData = new ReplaySubject<any>()

      constructor() { }

  public  amountFromatterFinction(value) {
            var val: any
            val = Math.abs(value)
            if (val >= 10000000) {
                  val = (val / 10000000) + ' Cr';
            } else if (val >= 100000) {
                  val = (val / 100000) + ' Lacs';
            } else if (val >= 1000) {
                  val = (val / 1000) + ' Thousand';
            }
            if (typeof val == 'string') {
            } else {
                  val = val
            }
            return val;
      }

      sendUserData(data: any) {
            this.globalUserData.next(data);
      }

      setBranchDetails(data) {
            this.globalBranchData.next(data)
      }

}
