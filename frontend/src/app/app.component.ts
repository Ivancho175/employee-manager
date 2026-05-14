import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';

import { EmployeesService, Employee } from './services/employees.service';
import { EmployeeDialogComponent } from './components/employee-dialog/employee-dialog.component';

@Component({
  selector: 'app-root',
  imports: [MatIconModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'Administrador de empleados';
  employees: Employee[] = [];

  constructor(
    private employeesService: EmployeesService,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeesService.getEmployees().subscribe((data) => {
      this.employees = data;
    });
  }

  openDialog() {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadEmployees();
      }
    });
  }

  editEmployee(employee: Employee) {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '400px',
      data: employee,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadEmployees();
      }
    });
  }

  deleteEmployee(id: string) {
    const confirmDelete = confirm('¿Eliminar este empleado?');

    if (!confirmDelete) return;

    this.employeesService.deleteEmployee(id).subscribe((res: any) => {
      alert(res.message);
      this.loadEmployees();
    });
  }
}
