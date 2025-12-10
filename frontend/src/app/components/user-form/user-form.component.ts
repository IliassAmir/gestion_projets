import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnInit {

  userForm!: FormGroup;
  isEditMode = false;
  userId?: number;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.userId = +params['id'];
        this.loadUser();
      }
    });
  }

  loadUser(): void {
    this.userService.getById(this.userId!).subscribe(user => {
      if (user) this.userForm.patchValue(user);
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) return;

    const payload: User = this.userForm.value;

    if (this.isEditMode) {
      this.userService.update(this.userId!, payload).subscribe(() => this.router.navigate(['/users']));
    } else {
      this.userService.create(payload).subscribe(() => this.router.navigate(['/users']));
    }
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}
