import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
  hireDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeesService {
  private apiUrl = 'https://employee-manager-backend-otzc.onrender.com/employees';

  constructor(private http: HttpClient) { }

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  addEmployee(employee: Omit<Employee, 'id'>) {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  updateEmployee(id: string, data: any) {
    return this.http.patch(`${this.apiUrl}/${id}`, data);
  }

  deleteEmployee(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
