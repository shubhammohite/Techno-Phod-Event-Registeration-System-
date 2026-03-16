import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environement } from '../../../environments/environment';
import { Router } from '@angular/router';
import { MasterService } from '../shared/service/master-service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  isLoginMode = true;

  loginForm: FormGroup;
  registerForm: FormGroup;
  url=environement.baseurl;
  masterService = inject(MasterService);
  toastr = inject(ToastrService);

  constructor(private fb: FormBuilder,private http:HttpClient, private router:Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      collegeName: ['', Validators.required],
      role: ['', Validators.required]
    });
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  onLogin() {
    if (this.loginForm.valid) {
      console.log('Login Object:', this.loginForm.value);
    }
    const payload = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password
    }
    this.http.post<{ role: string }>(`${this.url}/login`, payload).subscribe(response => {
      this.toastr.success('Login successful');
      localStorage.setItem('userData', JSON.stringify(response));
      if (response.role === 'Organizer') {
        this.router.navigate(['/admindashboard']);
      } else {
        this.router.navigate(['/home']);
      }
    },
    error => {
      this.toastr.error('Login Failed'+ JSON.stringify(error));
    })
  }

  onRegister() {
    if (this.registerForm.valid) {
      console.log('Register Object:', this.registerForm.value);
    }
    const payload = {
      fullName: this.registerForm.value.fullName,
      email: this.registerForm.value.email,
      password: this.registerForm.value.password,
      collegeName: this.registerForm.value.collegeName,
      role: this.registerForm.value.role
    }

    this.http.post(`${this.url}/register`,payload).subscribe(response => {
    this.toastr.success('Registration successful'+JSON.stringify(response));
    this.registerForm.reset();
    this.router.navigate(['/home']);
    this.masterService.$loginDone.next();
    },
    error => {
      this.toastr.error("Registration Failed"+ JSON.stringify(error));
    }
  )
  }
}
