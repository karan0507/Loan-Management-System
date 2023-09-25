import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Observable, ReplaySubject } from 'rxjs';
// import { fromEvent, merge, Observable, Observer, ReplaySubject } from 'rxjs';
// import { map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class HttpService {
  url = this.valueFunction()

  valueFunction() {
    var dynamic_url;
    // devadminkvix.dixitsir.com
    // devapikvix.dixitsir.com
    // https://api.kvix.in  prod
    // https://devapi.kvix.in/  dummy

    if (location.origin == 'http://admin.kvix.in') {
      dynamic_url = 'http://api.kvix.in/'
    } else if (location.origin == '') {
      dynamic_url = 'http://devapi.kvix.in/'
    } else {
      dynamic_url = 'http://devapi.kvix.in/'
    }

    return dynamic_url
  }
  globalUserPermissionsData = new ReplaySubject<any>();
  constructor(private http: HttpClient) { }

  public UserLogin(data): any {
    return this.http.post((this.url + `internal-admin/internal-login/`), data);
  }

  public getUserOTP(data) {
    return this.http.post((this.url + `internal-admin/internal-email-login/`), data);
  }

  public setPermissionValue(data): any {
    this.globalUserPermissionsData.next(data);
  }


  /// Verify API 
  public VerifyUser(): any {
    let data;
    return this.http.post((this.url + `internal-admin/internal-verify-user/`), data);
  }

  public logoutUserAPI(): any {
    let data;
    return this.http.post((this.url + `internal-admin/internal-logout/`), data);
  }

  public forgotPasswordSendOTP(data): any {
    return this.http.post((this.url + `internal-admin/internal-forgot-password/`), data);
  }

  public verifyUserOtpPassword(data) {
    return this.http.post((this.url + `internal-admin/internal-email-otp_verify/`), data);
  }


  public changeUserInternalPassword(data): any {
    return this.http.post((this.url + `internal-admin/internal-change-password/`), data);
  }

  public userImageChange(data): any {
    return this.http.post((this.url + `internal-admin/internal-change-profile-image/`), data);
  }

  //   public createOnline$() {
  //     return merge<boolean>(
  //           fromEvent(window, 'offline').pipe(map(() => false)),
  //           fromEvent(window, 'online').pipe(map(() => true)),
  //           new Observable((sub: Observer<boolean>) => {
  //                 sub.next(navigator.onLine);
  //                 sub.complete();
  //           }));
  // }

  public getStates(): Observable<any> {
    return this.http.get(this.url + 'platform_central/fetch-states/')
  }
  public getTeamDepartments(): Observable<any> {
    return this.http.get(this.url + 'platform_central/get-team-departments/')
  }
  public getDesignations(): Observable<any> {
    return this.http.get(this.url + 'platform_central/get-designations/')
  }
  public getRoles(): Observable<any> {
    return this.http.get(this.url + 'platform_central/get-roles/');
  }
  public getBranches(): Observable<any> {
    return this.http.get(this.url + 'platform_central/get-employees-branches/')
  }
  public getReportingManagers(): Observable<any> {
    return this.http.get(this.url + 'platform_central/get-reporting-manager/')
  }

  // Jeweller Partner API's

  /* Masters API Get Firms typs */
  public getFirmType() {
    return this.http.get(this.url + 'platform_central/get-firm-types/')
  }

  public addEditDistributor(data?) {
    return this.http.post(this.url + 'internal-admin/add-edit-internal-admin-distributor/', data)
  }
  public uploadDistBankDoc(id, data?) {
    return this.http.post(this.url + 'distributor/distributor-bank-upload-check/' + id + '/', data)
  }

  public updateDistFirmBankStatus(data) {
    return this.http.put(this.url + 'internal-admin/internal-admin-distributor-bankstatement_status_toggle', data)
  }

  public getDistributorsList(data?) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-list/', { params: data })
  }

  public getExportDistributorList(data?) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-list/', { params: data, responseType: 'blob' });
  }

  public getDistributorsDetails(id) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-details/' + id)
  }

  public deleteDistributor(id) {
    return this.http.delete(this.url + 'internal-admin/del-internal-admin-distributor/' + id)
  }

  public activeInActiveDistributor(id, data?) {
    return this.http.put(this.url + `internal-admin/internal-admin-distributor-activate-deactivate/${id}`, data)
  }

  public getDistributorAgreement(id) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-agreement/' + id)
  }

  public getDistributorPayoutList(data) {
    return this.http.get(this.url + 'distributor/get-distributor-firm-payout/', { params: data })
  }
  public addDistributorPayoutData(data?) {
    console.log(data);
    return this.http.post(this.url + 'distributor/add-distributor-firm-payout/', data)
  }

  public editDistributorPayoutData(id, data?) {
    return this.http.put(this.url + 'distributor/edit-distributor-firm-payout/' + id + '/', data)
  }


  public editDistributorInvoiceSerial(data, id?) {
    return this.http.put(this.url + 'distributor/distributor_firm-edit_invoice_name/' + id, data)
  }
  public addDistributorInvoiceSerial(data, id?) {
    return this.http.post(this.url + 'distributor/distributor_firm-add_invoice_name/', data)
  }
  public uploadDistributorAgreement(data?) {
    return this.http.post(this.url + 'internal-admin/upload-internal-admin-distributor-agreement/', data)
  }

  public uploadDistributorKycDocuments(data?) {
    return this.http.post(this.url + 'internal-admin/upload-internal-admin-distributor-kyc-doc/', data)
  }

  public uploadJwellerAuthUserKycDocuments(data?) {
    return this.http.post(this.url + 'internal-admin/upload-internal-admin-distributor-kyc-doc/', data)
  }

  public getAuthUserDetails(data) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-authorized-user-details/' + data);
  }

  public addEditAuthUserData(data) {
    return this.http.post(this.url + 'internal-admin/add-edit-internal-admin-distributor-authorized-user/', data)
  }



  public uploadAuthUserKycDocs(data) {
    return this.http.post(this.url + 'internal-admin/upload-internal-admin-distributor-authorized-user-kyc-doc/', data)
  }


  public approveRejectAuthUser(id, data) {
    return this.http.put(this.url + `internal-admin/internal-admin-distributor-authorized-user-activate-deactivate/${id}`, data)
  }

  public veryifyDistributorDocument(data) {
    return this.http.post(this.url + 'internal-admin/verify-internal-admin-distributor-kyc-doc/', data)
  }

  public getBranchFromIFSC(data) {
    return this.http.get(this.url + 'external-api/verify-IFSC-code/', { params: data });
  }
  // Distributor Metrics
  public getDistributorDashboardMetrics(id) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-dashboard-metrics/' + id);
  }

  // Distributor basic details
  public getDistributorDashboardDetails(id) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-dashboard-basic-details/' + id);
  }

  // Distributor authorized list
  public getDistributorAuthorizedUsersList(id, data?) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-dashboard-authorized-users-list/' + id, { params: data });
  }

  // Distributor User designation type

  public getDistUserDesignation(data) {
    return this.http.get(this.url + 'platform_central/get-dropdown_list/', { params: data });
  }

  // Distributor customer list
  public getDistributorCustomerList(id, data?) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-dashboard-customers-list/' + id, { params: data });
  }

  // Distributor loans list
  public getDistributorLoansList(data) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-dashboard-loans-list/', { params: data });
  }

  // Distributor collateral list
  public getDistributorCollateralsList(id, data) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-dashboard-collaterals-list/' + id, { params: data });
  }

  // Distributor barcodes lost
  public getDistributorBarcodesList(id, data?) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-dashboard-barcodes-list/' + id, { params: data });
  }

  public getDistributorLenderList(data) {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-distributor-dashboard-lender-list/', { params: data });
  }
  // Customers API's

  public getCustomersList(data?) {
    return this.http.get(this.url + 'customer/customer_admin-list/', { params: data })
  }

  public getCustomersDetails(id) {
    return this.http.get(this.url + 'customer/customer_admin-detail_to_edit/' + id)
  }

  public deleteCustomerDetails(id) {
    return this.http.delete(this.url + 'customer/customer_admin-delete/' + id)
  }

  public addEditCustomerDetails(data?) {
    return this.http.post(this.url + 'customer/customer_admin-post/', data)
  }

  public activeInActiveCustomer(id, data?) {
    return this.http.put(this.url + 'customer/customer_admin-toggle_status/' + id, data)
  }

  public addEditCustomerDocuments(data) {
    return this.http.post(this.url + 'customer/upload-kyc-document', data)
  }

  public getCustomerDocumentMaster() {
    return this.http.get(this.url + 'customer/customer_admin-get_kyc_document/')
  }

  public uploadCustomerDocument(data) {
    return this.http.post(this.url + 'customer/customer_admin-upload_kyc_document/', data)
  }

  public veryifyCustomerDocument(data) {
    return this.http.put(this.url + 'customer/customer_admin-verify_document/', data)
  }


  public getCustomerLoans(data) {
    return this.http.get(this.url + `internal-admin/get-internal-admin-distributor-dashboard-loans-list/`, { params: data })
  }

  public getCustomerTransactions(data) {
    return this.http.get(this.url + `loan/fetch-loan-dashboard-transactions-list/`, { params: data })
  }

  public exportCommonLMSData(data) {
    return this.http.get(this.url + `internal-admin/admin-export-transaction/`, { params: data })
  }


  public getCustomerAdminDetails(id) {
    return this.http.get(this.url + `customer/customer_admin-detail_dashboard/` + id)
  }

  //master -> employees
  public getEmployeeList(data): Observable<any> {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-master-employee/', { params: data })
  }
  public getSpecificEmployee(id): Observable<any> {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-master-employee-details/' + id)
  }
  public getShowEmployee(id): Observable<any> {
    return this.http.get(this.url + 'internal-admin/show-internal-admin-master-employee-details/' + id)
  }
  public addNewEmployee(formData): Observable<any> {
    return this.http.post(this.url + 'internal-admin/post-internal-admin-master-employee/', formData)
  }
  public editEmployee(): Observable<any> {
    return this.http.get(this.url + '')
  }
  public changeEmployeePassword(data): Observable<any> {
    return this.http.post(this.url + 'internal-admin/change-internal-admin-master-employee-password/', data)
  }
  public deleteEmployee(id): Observable<any> {
    return this.http.delete(this.url + 'internal-admin/del-internal-admin-master-employee/' + id)
  }
  public makeEmployeeActiveInactive(id, statusId): Observable<any> {
    return this.http.put(this.url + `internal-admin/internal-admin-master-employee-activate-deactivate/${id}?status_id=${statusId}`, {})
  }
  public getEmployeePassword(id): Observable<any> {
    return this.http.get(this.url + 'internal-admin/show-internal-admin-master-employee-password/' + id)
  }


  //master -> branch
  public getBranchList(data?): Observable<any> {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-master-branch/', { params: data })
  }
  public getSpecificBranch(id): Observable<any> {
    return this.http.get(this.url + 'internal-admin/get-internal-admin-master-branch-details/' + id)
  }
  public getShowBranch(id): Observable<any> {
    return this.http.get(this.url + 'internal-admin/show-internal-admin-master-branch-details/' + id)
  }
  public addNewBranch(formData, id?): Observable<any> {
    return this.http.post(this.url + 'internal-admin/add_edit_admin_master_branch/' + id, formData)
  }

  public editBranch(formData, id?): Observable<any> {
    return this.http.put(this.url + 'internal-admin/add_edit_admin_master_branch/' + id, formData)
  }

  // public editBranch(formData, id): Observable<any> {
  //   return this.http.put(this.url + 'internal-admin/post-internal-admin-master-branch/' + id, formData)
  // }
  public deleteBranch(id) {
    return this.http.delete(this.url + 'internal-admin/del-internal-admin-master-branch/' + id)
  }
  public makeBranchActiveInactive(id, statusId): Observable<any> {
    return this.http.put(this.url + `internal-admin/internal-admin-master-branch-activate-deactivate/${id}?status_id=${statusId}`, {})

  }
  public downloadSampleFile() {
    // return (`/assets/imports/assigned_pincodes_list.xlsx`, { responseType: 'blob' as 'json' })
  }
  public exportPincodes(id): Observable<any> {
    return this.http.get(this.url + 'internal-admin/export-pincode-file/' + id, { responseType: 'blob' })
  }

  public validatePincodesFile(formData): Observable<any> {
    return this.http.post(this.url + 'internal-admin/validate-pincode-file/', formData)
  }
  public uploadPincodesFile(formData): Observable<any> {
    return this.http.post(this.url + 'internal-admin/post-internal-admin-master-branch-pincode/', formData)
  }


  //master -> Vaults
  public getVaultList(data): Observable<any> {
    return this.http.get(this.url + 'vault/vault-list/', { params: data })
  }
  public getSpecificVault(id): Observable<any> {
    return this.http.get(this.url + 'vault/vault-details/' + id)
  }
  public getShowVault(id): Observable<any> {
    return this.http.get(this.url + 'vault/vault-details/' + id)
  }
  public addNewVault(formData): Observable<any> {
    return this.http.post(this.url + 'vault/vault-post/', formData)

  }
  public editVault(formData, id): Observable<any> {
    return this.http.put(this.url + 'vault/vault-put/' + id, formData)

  }
  public deleteVault(id): Observable<any> {
    return this.http.delete(this.url + 'vault/vault-delete/' + id)

  }
  public makeVaultAcitiveInactive(id, statusId): Observable<any> {
    return this.http.put(this.url + `vault/vault-toggle_status/${id}?status_id=${statusId}`, {})

  }
  public viewVaultsWiseCollateral(): Observable<any> {
    return this.http.get(this.url + '')

  }

  //master -> Schemes
  public getSchemesList(data): Observable<any> {
    return this.http.get(this.url + 'loan_scheme/loan_admin-scheme_list/', { params: data })
  }

  public getStatusForActions(data): Observable<any> {
    return this.http.get(this.url + 'platform_central/get-status/', { params: data })
  }

  public getSpecificScheme(id): Observable<any> {
    return this.http.get(this.url + 'loan_scheme/loan_admin-scheme_detail/' + id)
  }
  public getShowScheme(id): Observable<any> {
    return this.http.get(this.url + 'loan_scheme/loan_admin-scheme_detail/' + id)
  }
  public addEditNewScheme(formData): Observable<any> {
    return this.http.post(this.url + 'loan_scheme/loan_admin-scheme_add_edit/', formData)
  }
  public makeSchemeAcitiveInactive(id, statusId): Observable<any> {
    return this.http.put(this.url + `loan_scheme/loan_admin-scheme_status_toggle/${id}?status_id=${statusId}`, {})
  }

  public addEditLendersSchemeWise(id, data): Observable<any> {
    return this.http.put(this.url + `loan_scheme/loan_admin-scheme_edit/${id}`, data)
  }

  // LMS -> Loans 
  public getLMSLoansList(data) {
    return this.http.get(this.url + 'loan/loan-admin-get-list/', { params: data })
  }

  public getLoanDetails(data) {
    return this.http.get(this.url + 'loan/loan_admin-loan_bank_detail/', { params: data })
  }

  public addLMSLona() {
    return this.http.get(this.url + '')
  }
  public editLMSLoan() {
    return this.http.get(this.url + '')
  }



  public getLMSLoanMetrics(id): Observable<any> {
    return this.http.get(this.url + 'loan/fetch-loan-dashboard-metrics/?loan_request_id=' + id)
  }
  public viewLMSLoanTransaction(data): Observable<any> {
    return this.http.get(this.url + 'loan/fetch-loan-dashboard-transactions-list/', { params: data })
  }
  public viewLMSLoanCollaterals(data): Observable<any> {
    return this.http.get(this.url + 'loan/fetch-loan-dashboard-collaterals-list/', { params: data })
  }
  public viewLMSLoanPackages(data): Observable<any> {
    return this.http.get(this.url + 'loan/fetch-loan-dashboard-packages-list/', { params: data })
  }
  public changeLoanStatus(formData): Observable<any> {
    return this.http.put(this.url + `loan/change-loan-admin-status/`, formData)
  }
  public approveRejectLoan() {
    return this.http.get(this.url + '')
  }
  public changeLoanDetails() {
    return this.http.get(this.url + '')
  }
  public exportLoanDetails(data) {
    return this.http.get(this.url + `internal-admin/admin-export-loan/`, { params: data, responseType: 'blob' })
  }
  public getEscrowStatementList(data) {
    return this.http.get(this.url + 'internal-admin/admin-escrow-statement/', { params: data });
  }


  // Lenders
  public getParentLendersList(data?): Observable<any> {
    return this.http.get(this.url + 'lender/lender_admin-parent_list/', { params: data })
  }
  public getChildLendersList(data?): Observable<any> {
    return this.http.get(this.url + 'lender/lender_admin-child_list/', { params: data })
  }
  public addNewLender(formData): Observable<any> {
    return this.http.post(this.url + 'lender/lender_admin-post/', formData)
  }
  public editLender(formData): Observable<any> {
    return this.http.post(this.url + 'lender/lender_admin-edit/', formData)
  }
  public viewLenderDetails(id): Observable<any> {
    return this.http.get(this.url + 'lender/lender_admin-detail/' + id);
  }
  public makeLenderActiveInactive(): Observable<any> {
    return this.http.get(this.url + '')
  }
  public uploadLenderAgreement(formData): Observable<any> {
    return this.http.post(this.url + 'lender/lender_admin-upload_agreement/', formData)
  }
  public getLenderAgreement(id): Observable<any> {
    return this.http.get(this.url + 'lender/lender_admin-get_agreement/' + id)
  }
  public uploadLenderKYCDocument(data) {
    return this.http.post(this.url + 'lender/lender_admin-upload_kyc_document/', data)
  }
  public showLenderAgreement(): Observable<any> {
    return this.http.get(this.url + '')
  }
  public getAmountList(id): Observable<any> {
    return this.http.get(this.url + 'lender/lender_admin-get_amount_received_list/' + id)
  }
  public updateAmount(formData): Observable<any> {
    return this.http.post(this.url + 'lender/lender_admin-add_amount_received_list/', formData);
  }
  public getLenderLine(id): Observable<any> {
    return this.http.get(this.url + 'lender/lender_admin-get_line/' + id);
  }
  public updateLenderLine(data): Observable<any> {
    return this.http.post((this.url + 'lender/lender_admin-add_line/'), data);
  }
  public veryifyLenderDocument(data) {
    return this.http.put(this.url + 'lender/lender_admin-verify_kyc_document/', data)
  }
  public changeLenderStatus(id, data) {
    return this.http.put(this.url + 'lender/lender_admin-toggle_status/' + id, data)
  }

  // Access Control
  public getRoleMapping(id): Observable<any> {
    return this.http.get(this.url + 'platform_central/get-role_controler_mapping/' + id)
  }
  public postRoleMapping(formData): Observable<any> {
    return this.http.post(this.url + 'platform_central/post-role_controler_mapping/', formData)
  }
  public addRole(formData): Observable<any> {
    return this.http.post(this.url + 'platform_central/post-roles/', formData)
  }
  public editRole(formData): Observable<any> {
    return this.http.post(this.url + 'platform_central/edit-roles/', formData)
  }


  //collatrals
  public getCollateralsList(data) {
    return this.http.get(this.url + 'collateral/collateral_admin-list/', { params: data })

  }
  public viewCollateralStatus(id) {
    return this.http.get(this.url + '' + id)
  }

  public viewCollateralInvoice(id) {
    return this.http.get(this.url + 'collateral/collateral_admin-collateral_invoice/' + id)
  }
  public viewCollateralPhotos(id) {
    return this.http.get(this.url + 'collateral/collateral_admin-collateral_photos/' + id)
  }

  public getCollateralCheckinList(id) {
    return this.http.get(this.url + `delivery/get-delivery-collateral-list/${id}/`)
  }

  public addCollatralCheckIn(formData?) {
    return this.http.post(this.url + 'collateral/admin-add-collateral-check-in/', formData);
  }

  public editCollatralCheckIn(formData?, id?) {
    return this.http.put(this.url + 'collateral/admin-edit-collateral-check-in/' + id + '/', formData);
  }

  public collateralCheckout(id) {
    return this.http.put(this.url + 'collateral/admin-collateral-check-out/' + id + '/', {});
  }

  public getCollateralDropRequestList(data) {
    return this.http.get(this.url + `internal-admin/admin-get-loan-collateral-return-request-list/`, { params: data })
  }

  public exportCollateralList(data) {
    return this.http.get(this.url + `collateral/collateral_admin-list_export/`, { params: data })
  }


  // public getRepaymentsList(data){
  //   return this.http.get(this.url+'repayments/list',data)
  // }

  // disbursement 
  public getDisbursementList(formData?, data?): Observable<any> {
    return this.http.post(this.url + 'internal-admin/admin-disbursement-list/', formData, { params: data });
  }
  public approveLoanRequest(id, data): Observable<any> {
    return this.http.post(this.url + 'loan/loan_admin-loan_manual_approval/' + id, data);
  }
  public rejectLoanRequest(data): Observable<any> {
    return this.http.post(this.url + 'internal-admin/admin-disbursement-reject/', data);
  }



  public getTransactionList(form?) {
    return this.http.post(this.url + 'internal-admin/admin-global-transactions-list/', form);
  }

  public getTransactionDetails(data) {
    return this.http.post(this.url + 'internal-admin/admin-transaction-detail/', data)
  }

  public getlmsCalculationList(formData?, data?) {
    return this.http.post(this.url + 'internal-admin/admin-calculation-list/', formData, { params: data });
  }

  public getViewCashRemittanceList(data) {
    return this.http.post(this.url + "internal-admin/admin-remittance-detail/", data);
  }


  public getCashRemittanceList(formData?, data?) {
    return this.http.post(this.url + 'internal-admin/admin-remittance-list/', formData, { params: data });
  }
  public cashRemittanceReject(data) {
    return this.http.post(this.url + "internal-admin/admin-remittance-reject/", data);
  }
  public cashRemittanceApprove(data) {
    return this.http.post(this.url + "internal-admin/admin-remittance-approve/", data);
  }


  public getDeliveryTrackingDetails(id) {
    return this.http.get(this.url + `delivery/get-delivery-tracking-details/` + id + `/`);
  }


  public schedulePickupDrop(data) {
    return this.http.post(this.url + 'delivery/add-pickup-drop-delivery/', data);
  }

  public editPickupDrop(id, data) {
    return this.http.put(this.url + 'delivery/edit-pickup-drop-delivery/' + id + '/', data);
  }

  public getDeliveryDisbursedLoanList(data) {
    return this.http.get(this.url + 'delivery/get-disburse-loan-list/', { params: data });
  }

  public getDeliveryListPickDrop(data) {
    return this.http.get(this.url + 'delivery/get-pickup-drop-delivery-list/', { params: data });
  }

  public getPickUpList(data) {
    return this.http.get(this.url + '', data);
  }


  public getDeliveryDetails(data) {
    return this.http.get(this.url + 'delivery/get-pickup-drop-delivery-detail/' + data + '/');
  }

  public updateDeliveryStatus(id, data) {
    return this.http.put(this.url + 'delivery/change-delivery-status/' + id + '/', data)
  }

  public getAuthorizationPolicy() {
    return this.http.get(this.url + "internal-admin/admin-authorization-policy-get");
  }
  public updateAuthorizationPolicyForLoan(data) {
    return this.http.post(this.url + "internal-admin/admin-authorization-policy-update/", data)
  }



  // Barcodes
  public getBarcodeList(data) {
    return this.http.get(this.url + 'barcode/get-barcode-list/', { params: data });
  }
  public getPrintedBarcodeList(data) {
    return this.http.get(this.url + 'barcode/barcode_pdf_list/', { params: data });
  }

  public getUnprintedBarcodeCount(data) {
    return this.http.get(this.url + 'barcode/unprinted_barcode_list/', { params: data });
  }

  public prinBarCodesForDistributor(data): Observable<any> {
    return this.http.post(this.url + 'barcode/generate_barcode_pdf/', data);
  }
  public registerBarcode(formData): Observable<any> {
    return this.http.post(this.url + 'barcode/generate-barcode-firm/', formData)
  }
  public changeBarcodeStatus(formData): Observable<any> {
    return this.http.post(this.url + 'barcode/update-barcode-status/', formData)
  }

  //Report
  public getReportList(data): Observable<any> {
    return this.http.post(this.url + '', data);
  }

  public generatePayoutCopy(id, formData): Observable<any> {
    return this.http.put(this.url + `payout/generate-loan-payout/${id}/`, formData)
  }

  public generatePayout(formData): Observable<any> {
    return this.http.post(this.url + 'payout/generate-loan-payout/', formData)
  }

  //Payout
  public getLMSPayoutList(data) {
    return this.http.get(this.url + 'payout/get-loan-payout-lms-list/', { params: data });
  }
  //Payout
  public getPayoutList(data) {
    return this.http.get(this.url + 'payout/get-calculated-payout-list/', { params: data });
  }

  //Payout
  public getTransactionDetailPayout(data) {
    return this.http.get(this.url + 'payout/get-generated-payout-list/', { params: data });
  }

  public changePayoutStatus(formData): Observable<any> {
    return this.http.post(this.url + 'payout/updated-payout-transaction-status/', formData)
  }

  public getInterestRatesTenorWise(id) {
    return this.http.get(this.url + 'loan_scheme/loan_admin-day_wise_interest_list/' + id);
  }

  // Dashboard API List
  public getDashboardLoanData(data) {
    return this.http.get(this.url + 'loan/main_dashboard-loan/', { params: data });
  }

  public getDashboardLoanBook(data) {
    return this.http.get(this.url + 'loan/main_dashboard-loan_book/', { params: data });
  }


  public getDashboardLineChartData(data) {
    return this.http.get(this.url + 'loan/main_dashboard-loan_amount/', { params: data });
  }

  public getDashboardBarChartData(data) {
    return this.http.get(this.url + '', { params: data });
  }
  public getDashboardJwellerList(data) {
    return this.http.get(this.url + 'loan/main_dashboard-jeweller_parters/', { params: data });
  }

  public getDashboardLenderData(data) {
    return this.http.get(this.url + 'loan/main_dashboard-lenders/', { params: data });
  }
  public getDashboardCustomerData(data) {
    return this.http.get(this.url + 'loan/main_dashboard-customers/', { params: data });
  }

  public getDashboardIncomeData(data) {
    return this.http.get(this.url + 'loan/main_dashboard-income/', { params: data });
  }

  public getDashboardAverageLoanBook(data) {
    return this.http.get(this.url + 'loan/main_dashboard-average_loan_book/', { params: data });
  }

  // Dashboard Table APIs:
  public getDashboardLoanTable(data) {
    return this.http.get(this.url + 'loan/main_dashboard-all_loan/', { params: data });
  }

  public getDashboardDistributorTable(data) {
    return this.http.get(this.url + 'loan/main_dashboard-distributor_loan/', { params: data });
  }

  public getDashboarCutomerTable(data) {
    return this.http.get(this.url + 'loan/main_dashboard-customer_loan/', { params: data });
  }


  public getIncomingNotificationList(data) {
    // ::Before "notification/fetch-notification-list/" API to get Incoming notifications
    return this.http.get(this.url + 'notification/fetch-notification-list_admin/', { params: data });
  }

  public getScheduledNotificationList(data) {
    return this.http.get(this.url + 'internal-admin/get_notification_scheduler_data', { params: data });
  }


  public addEditTemplates(formData): Observable<any> {
    return this.http.post(this.url + 'internal-admin/add_edit_notification_template/', formData)
  }

  public getEditSchedularDe(formData): Observable<any> {
    return this.http.post(this.url + 'internal-admin/add_edit_notification_template/', formData)
  }

  public scheduleNotification(formData): Observable<any> {
    return this.http.post(this.url + 'internal-admin/admin_send_email_notification/', formData)
  }

  public exportNotificationsData(): Observable<any> {
    return this.http.get(this.url + 'internal-admin/export_notification_scheduler')
  }

  public getFeedbackList(data) {
    return this.http.get(this.url + 'cms_content/get-feedback-list/', { params: data });
  }

  public getFeedbackDetail(id) {
    return this.http.get(this.url + 'cms_content/get-feedback/' + id);
  }

  public getAppVersionListl(data) {
    return this.http.get(this.url + 'platform_central/get-app_version_list/', { params: data });
  }

  public addewAppVersion(formData): Observable<any> {
    return this.http.post(this.url + 'platform_central/post-app_version/', formData)
  }

  public hitPennyDropTesting(formData): Observable<any> {
    return this.http.post(this.url + 'internal-admin/admin_penny_drop_testing/', formData)
  }

  public getTemplateList(data) {
    return this.http.get(this.url + `internal-admin/get_notification_type_template/`, { params: data })
  }

  public getTemplateDetail(data, id) {
    return this.http.get(this.url + `internal-admin/get_notification_type_template/` + id, { params: data })
  }

  public editTemplateData(id, data) {
    return this.http.put(this.url + `internal-admin/add_edit_notification_template/` + id, data)
  }

  public addTemplate(data) {
    return this.http.post(this.url + `internal-admin/add_edit_notification_template/`, data)
  }

  updateIsSeen_Status_Inc(data) {
    return this.http.put(this.url + `notification/notificaion_is_seen_toggle/`, data)

  }

  templateToggle(id, data) {
    return this.http.put(this.url + `internal-admin/toggle_notification_template_status/` + id, data)

  }


  // Page and Limit
  getCustomerLoanOffers(data) {
    return this.http.get(this.url + 'customer/customer_admin-customer_Loan_offers_list/', { params: data });
  }

  getLoanOfferDetails(id) {
    return this.http.get(this.url + 'customer/customer_admin-customer_Loan_offers_detail/' + id);
  }

  // FormData Req: customer, Loan_Value_Discount, Loan_Value_start_date, Loan_Value_end_date
  public addLoanOffer(data) {
    return this.http.post(this.url + 'customer/customer_admin-customer_Loan_offers_add/', data)
  }


  public editLoanOffer(id, data) {
    return this.http.put(this.url + 'customer/customer_admin-customer_Loan_offers_edit/' + id, data)
  }

  getCustomerValuationOffers(data) {
    return this.http.get(this.url + 'customer/customer_admin-customer_Valuation_offers_list/', { params: data });
  }

  getValuationOfferDetails(id) {
    return this.http.get(this.url + 'customer/customer_admin-customer_Valuation_offers_detail/' + id);
  }

  // customer_id, Valuation_Discount, Valuation_start_date, Valuation_end_date
  public addValuationOffer(data) {
    return this.http.post(this.url + 'customer/customer_admin-customer_Valuation_offers_add/', data)
  }

  // customer, Valuation_Discount, Valuation_start_date, Valuation_end_date
  public editValuationOffer(id, data) {
    return this.http.put(this.url + 'customer/customer_admin-customer_Valuation_offers_edit/' + id, data)
  }

  getAndroidVersionList() {
    return this.http.get(this.url + 'platform_central/get-app_version_list');
  }

  getIOSVersionList() {
    return this.http.get(this.url + 'platform_central/get-ios_app_version_list');
  }

  // version_number, is_update_compulsory
  public addAndoidVersion(data) {
    return this.http.post(this.url + 'platform_central/post-app_version/', data)
  }

  // ios_version_number, is_ios_update_compulsory
  public addIOSVersion(data) {
    return this.http.post(this.url + 'platform_central/post-ios_app_version/', data)
  }


}



function merge<T>(arg0: any, arg1: any, arg2: any) {
  throw new Error('Function not implemented.');
}

function fromEvent(window: Window & typeof globalThis, arg1: string) {
  throw new Error('Function not implemented.');
}

function map(arg0: () => boolean): any {
  throw new Error('Function not implemented.');
}



