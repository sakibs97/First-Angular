import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  handeleclick(){
    console.log('Hello function');
    this.clickme()
  }
  clickme(){
    console.log('You again!');

  }
}
