import { Component } from '@angular/core';

@Component({
  selector: 'students',
  standalone: true, // 👈 MUST ADD THIS
  template: `<h1>Students Component Works!</h1>`
})
export class StudentsComponent {}