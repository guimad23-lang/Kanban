// src/app/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loginError: boolean = false;

  constructor(private fb: FormBuilder, private authService: AuthService) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    this.loginError = false; // Reseta a mensagem de erro

    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      if (!this.authService.login(username, password)) {
        this.loginError = true; // Exibe erro se o login falhar
      }
      // Se o login for bem-sucedido, o AuthService já cuida do redirecionamento
    }
  }
}