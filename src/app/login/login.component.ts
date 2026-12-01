import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  
  constructor(private router: Router, private authServicer: AuthService) {}
  showPassword: boolean = false;
  email: string = '';
  password: string = '';
  validEmail: string = 'test@example.com';
  validPassword: string = '123456';
  isLoggedIn: boolean = false;

  login(): void {

    if(this.email === this.validEmail && this.password === this.validPassword){
      
      console.log('Email: ', this.email);
      console.log('Password:', this.password);

      this.authServicer.login();
      alert('Login Successfully!');
      this.router.navigate(['/']);
      
    }  else {
          alert('Invalid Email or Password!');
    }
  }

}
