import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  form: FormGroup;
  submitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['']
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    this.taskService.create(this.form.value).subscribe({
      next: () => {
        this.router.navigate(['/tasks'], { queryParams: { created: 'true' } });
      },
      error: (err) => {
        this.errorMessage = err.error?.message || err.error?.errors?.[0] || 'Erro ao criar tarefa';
        this.submitting = false;
      }
    });
  }

  get title() {
    return this.form.get('title');
  }
}
