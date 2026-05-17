import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';

import { EmployeesService } from '../../services/employees.service';

@Component({
  selector: 'app-employee-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
  ],
  templateUrl: './employee-dialog.component.html',
  styleUrl: './employee-dialog.component.scss',
})
export class EmployeeDialogComponent {
  form: FormGroup;

  roles = ['Developer', 'Designer', 'QA', 'Manager'];
  departments = ['IT', 'Design', 'HR'];
  statuses = ['Active', 'Inactive'];

  minDate = new Date();

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EmployeeDialogComponent>,
    private employeesService: EmployeesService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      department: ['', Validators.required],
      status: ['', Validators.required],
      hireDate: ['', Validators.required],
    });

    if (this.data) {
      this.form.patchValue({
        ...this.data,
        hireDate: this.parseLocalDate(this.data.hireDate),
      });
    }
  }

  submit() {
    if (this.form.invalid) return;

    const payload = {
      ...this.form.value,
      hireDate: this.form.value.hireDate.toISOString().split('T')[0],
    };

    if (this.data) {
      this.employeesService
        .updateEmployee(this.data.id, payload)
        .subscribe(() => {
          this.dialogRef.close(true);
        });
    } else {
      this.employeesService.addEmployee(payload).subscribe(() => {
        this.dialogRef.close(true);
      });
    }
  }

  close() {
    this.dialogRef.close();
  }

  parseLocalDate(dateString: string): Date {
    const [year, month, day] = dateString.split('-').map(Number);
    return new Date(year, month - 1, day);
  }
}
