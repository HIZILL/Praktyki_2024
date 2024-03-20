import { Component } from '@angular/core';
import { FunctionService } from '../function.service';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.scss'
})
export class SignInComponent {
  constructor(
    private functionService: FunctionService
  ){ }

  generateRandomString(): string {
    let outString: string = '';
    const inOptions: string = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
      outString += inOptions.charAt(Math.floor(Math.random() * inOptions.length));
    }
    return outString;
  }

  signIn():  void{
    window.location.href = `https://accounts.spotify.com/authorize?response_type=code&client_id=${this.functionService.CLIENT_ID}&scope=${encodeURIComponent(this.functionService.scope)}&redirect_uri=${encodeURIComponent(this.functionService.REDIRECT_URL)}&state=${this.generateRandomString()}`;
  }
}
