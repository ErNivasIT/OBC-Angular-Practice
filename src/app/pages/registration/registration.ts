import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-registration',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatCheckboxModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSlideToggleModule,
    MatCardModule,
    MatDividerModule,
    MatSlideToggleModule,],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
  form!: FormGroup;
  submitted = signal(false);

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      samagraId: ['114632883', Validators.required],
      name: ['SHREE NIVAS KUSHWAH', Validators.required],
      fatherName: ['FATHER NAME', Validators.required],
      dob: ['10/10/2010', Validators.required],
      gender: ['male'],
      category: ['OBC', Validators.required],
      email: ['shri.mca2010@gmail.com', Validators.email],
      mobile: ['9654148163', [Validators.pattern(/^[0-9]{10}$/)]],
      isEkycDone: [false]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.submitted.set(true);
      console.log('Student Registration Data:', this.form.value);
    }
  }
}
