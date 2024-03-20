import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
//import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class FunctionService {
  constructor(
    // private httpClient: HttpClient,
    // private httpHeaders: HttpHeaders
  ) { }
  private httpClient:any;
  private httpHeaders:any;
  public port:number = 4200;
  public CLIENT_ID:string = '1fd0fbccedb145b68eafb55e18a6268f';
  public CLIENT_SECRET:string = 'e874dbe3ea8645f692bed5582cb1a59c';
  public REDIRECT_URL:string = 'http://localhost:4200/';
  public scope:string = 'user-read-private user-read-email';

  getToken(): Observable<any>{
    let params:string = 'grant_type=client_credentials';
    let encoded = btoa(this.CLIENT_ID + ':' + this.CLIENT_SECRET);
    let headers = new Headers();
    headers.append( 'Authorization', 'Basic ' + encoded);
    headers.append('Content-Type' , 'application/x-www-form-urlencoded');
    let uurl:string = 'https://accounts.spotify.com/api/token';
    let proxy:string = 'https://cors-anywhere.herokuapp.com/';
    return this.httpClient.post(proxy + uurl, params , { headers: this.httpHeaders})
        .pipe(
        map(res=> {
            // let data = res.json()
            let data = JSON.stringify(res);
            localStorage.setItem('access token',data)
            return data;
        }));
  }

  test(): void{
    console.log('dziłają funckce z service')
  }
}
