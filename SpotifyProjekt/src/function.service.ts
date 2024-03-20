import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FunctionService {
  constructor() { }
  public port:number = 4200;
  public CLIENT_ID:string = '1fd0fbccedb145b68eafb55e18a6268f';
  public CLIENT_SECRET:string = 'e874dbe3ea8645f692bed5582cb1a59c';
  public REDIRECT_URL:string = 'http://localhost:4200/';
  public scope:string = 'user-read-private user-read-email';
}
