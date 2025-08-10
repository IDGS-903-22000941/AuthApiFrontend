import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router, RouterLink } from '@angular/router';
import { RoleService } from '../../services/role';
import { Observable } from 'rxjs';
import { Role } from '../../interfaces/role';
import { AsyncPipe, NgIf } from '@angular/common';
import { Auth } from '../../services/auth';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { ValidationError } from '../../interfaces/validation-error';

@Component({
  selector: 'app-register',
  imports: [MatInputModule, MatSnackBarModule, MatIconModule, MatSelectModule, RouterLink, ReactiveFormsModule, AsyncPipe, NgIf],
  templateUrl: './register.html',
  styleUrl: './register.css'
})

export class Register implements OnInit {
  roleService = inject(RoleService)
  authService = inject(Auth)
  matSnackBar = inject(MatSnackBar)
  roles$!: Observable<Role[]>;
  fb = inject(FormBuilder);
  registerForm!: FormGroup;
  router = inject(Router)
  confirmPasswordHide: boolean = true;
  passwordHide: boolean = true;
  errors!: ValidationError[];

  register() {
  // Crear una copia del formulario sin confirmPassword
  const { confirmPassword, ...registerData } = this.registerForm.value;
  
  this.authService.register(registerData).subscribe({
    next: (response) => {
      console.log(response);
      this.matSnackBar.open(response.message, 'Cerrar', {
        duration: 5000,
        horizontalPosition: 'center',
      });
      this.router.navigate(['/login']); // Redirigir al login después del registro exitoso
    },
    error: (err: HttpErrorResponse) => {
      if (err!.status === 400) {
        this.errors = err!.error;
        this.matSnackBar.open('Validation error', 'Cerrar', {
          duration: 5000,
          horizontalPosition: 'center',
        });
      }
    },
    complete: () => console.log('Registro completo'),
  });
}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      fullName: ['', [Validators.required]],
      roles: [''],
      confirmPassword: ['', [Validators.required]]
    },
      {
        validator: this.passwordMatchValidator,
      });

    this.roles$ = this.roleService.getRoles();
  }

  private passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }
    return null;
  }
}
