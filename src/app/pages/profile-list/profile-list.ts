import { Component, OnInit, signal } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DatePipe } from '@angular/common';
import { ProfileServices } from '../../services/profile-services';

@Component({
  selector: 'app-profile-list',
  imports: [ MatTableModule,
  MatPaginatorModule,
  MatSortModule,
  MatIconModule,
  MatButtonModule,
  DatePipe],
  templateUrl: './profile-list.html',
  styleUrl: './profile-list.css',
})
export class ProfileList {
  dataSource=signal<any[]>([]);
  displayedColumns = [
    'samagraId',
    'name',
    'fatherName',
    'dob',
    'gender',
    'category',
    'email',
    'mobile',
    'isEkycDone'
  ];
  constructor(private service: ProfileServices) {
    this.service.getList().subscribe({
      next: (res) => {
        this.dataSource.set(res);
      },
      error: (err) => { console.error(err); }
    });
  }
}
