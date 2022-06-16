import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  url = this.valueFunction()

  valueFunction() {
    var dynamic_url;
    //   devadminkvix.dixitsir.com
    // devapikvix.dixitsir.com

    // if (location.origin == '') {
    //       dynamic_url = 'https://api.chatiyc.com/admin/'
    // } else if(location.origin == ''){
    //       dynamic_url = 'https://iycapi.dixitsir.com/'
    // }
    return dynamic_url
  }
  constructor(private http: HttpClient) { }

  public getDistributorsList(data?) {
    return this.http.get(this.url + '', data)
  }

  public getEmployeeList(data?) {
    return this.http.get(this.url + '', data)
  }

  public addNewEmployee() {
    return this.http.get(this.url + '')
  }
  public editEmployee() {
    return this.http.get(this.url + '')
  }

  public changeEmployeePassword() {
    return this.http.get(this.url + '')
  }
  public deleteEmployee() {
    return this.http.get(this.url + '')
  }
  public makeEmployeeActiveInactive() {
    return this.http.get(this.url + '')
  }
  public getEmployeePassword() {
    return this.http.get(this.url + '')
  }




  public getBranchList() {
    return this.http.get(this.url + '')
  }
  public addNewBranch() {
    return this.http.get(this.url + '')
  }
  public editBranch() {
    return this.http.get(this.url + '')
  }
  public deleteBranch() {
    return this.http.get(this.url + '')
  }
  public makeBranchActiveInactive() {
    return this.http.get(this.url + '')
  }


  public getVaultList() {
    return this.http.get(this.url + '')

  }
  public addNewVault() {
    return this.http.get(this.url + '')

  }
  public editVault() {
    return this.http.get(this.url + '')

  }
  public deleteVault() {
    return this.http.get(this.url + '')

  }
  public makeVaultAcitiveInactive() {
    return this.http.get(this.url + '')

  }
  public viewVaultsWiseCollateral() {
    return this.http.get(this.url + '')

  }

  public getLMSLoansList() {
    return this.http.get(this.url + '')
  }
  public addLMSLona() {
    return this.http.get(this.url + '')
  }
  public editLMSLoan() {
    return this.http.get(this.url + '')
  }
  public viewLMSLoan() {
    return this.http.get(this.url + '')
  }
  public makeLoanActiveInactive() {
    return this.http.get(this.url + '')
  }
  public approveRejectLoan() {
    return this.http.get(this.url + '')
  }
  public changeLoanDetails() {
    return this.http.get(this.url + '')
  }

  public getLendersList() {
    return this.http.get(this.url + '')
  }
  public addNewLender() {
    return this.http.get(this.url + '')
  }
  public editLender() {
    return this.http.get(this.url + '')
  }
  public viewLenderDetails() {
    return this.http.get(this.url + '')
  }
  public makeLenderActiveInactive() {
    return this.http.get(this.url + '')
  }
  public uploadLenderAgreement() {
    return this.http.get(this.url + '')
  }
  public showLenderAgreement() {
    return this.http.get(this.url + '')
  }


  public getCollateralsList() {
    return this.http.get(this.url + '')
  }

  public viewCollateralStatus() {
    return this.http.get(this.url + '')
  }

  public viewCollateralInvoice() {
    return this.http.get(this.url + '')
  }
}

