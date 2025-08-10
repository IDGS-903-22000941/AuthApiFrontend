import { Component, inject } from '@angular/core';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon'
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-navbar',
  imports: [MatToolbarModule, RouterLink, MatButtonModule, MatIconModule, MatMenuModule, CommonModule, MatSnackBarModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  auth = inject(Auth);
  matSnackBar = inject(MatSnackBar);
  router = inject(Router)

  isLoggedin() {
    return this.auth.isLoggedIn();
  }

  logout = () => {
    this.auth.logout();
    this.matSnackBar.open('Sesión cerrada correctamente', 'Cerrar', {
      duration: 5000,
      horizontalPosition: 'center'
    });
    this.router.navigate(['/login']);
  }
}
