import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-account',
  imports: [NgIf, CommonModule],
  templateUrl: './account.html',
  styleUrl: './account.css'
})
export class Account {
  authservice = inject(Auth)
  accountDetail$ = this.authservice.getDetail();

}
