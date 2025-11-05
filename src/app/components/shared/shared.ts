import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    NgxPaginationModule
  ],
  exports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    NgxPaginationModule
  ]
})
export class SharedModule {}
