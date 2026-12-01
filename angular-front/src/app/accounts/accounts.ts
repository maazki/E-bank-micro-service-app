import {Component, inject, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {AsyncPipe} from '@angular/common';
import {catchError, map, Observable, of} from 'rxjs';
import {Account, AccountListState, RequestStatus} from '../model/account.model';
import {Loading} from '../services/loading';

@Component({
  imports: [
    AsyncPipe
  ],
  selector: 'app-accounts',
  styleUrl: './accounts.css',
  templateUrl: './accounts.html',
})
export class Accounts implements OnInit{

  private http =inject(HttpClient);
  accounts$?:Observable<AccountListState>;
  public loadingService =inject(Loading)
  ngOnInit(): void {
   this.accounts$=this.http.get<Account[]>
   ("http://localhost:9999/EBANK-SERVICE/bankAccounts")
     .pipe(
     map(resp=>{
     return {accounts:resp, status:RequestStatus.SUCCESS}
   }),
    catchError((err, caught)=>{
      return of({status:RequestStatus.ERROR,errorMessage : err.statusText})
    })
     );
   console.log("--------------")
   console.log("this.accounts$ :"+this.accounts$)
  }

  protected readonly RequestStatus = RequestStatus;
}
