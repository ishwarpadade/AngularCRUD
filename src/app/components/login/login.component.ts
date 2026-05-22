import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginObj: any;

  constructor(private router: Router, private authService: AuthService) {
    this.loginObj = {
      username: '',
      password: ''
    };
  }

  ngOnInit(): void {}

  Login() {
    if (this.authService.login(this.loginObj.username, this.loginObj.password)) {
      this.router.navigateByUrl('dashboard');
    } else {
      alert('Wrong Credentials');
    }
  }
}

