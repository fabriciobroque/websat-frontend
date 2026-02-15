import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  loading = true;
  errorMessage = '';
  successMessage = '';

  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadTasks();
    this.route.queryParams.subscribe(params => {
      if (params['created'] === 'true') {
        this.successMessage = 'Tarefa criada com sucesso!';
        setTimeout(() => this.successMessage = '', 4000);
      }
    });
  }

  loadTasks(): void {
    this.loading = true;
    this.errorMessage = '';
    this.taskService.getAll().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Erro ao carregar tarefas';
        this.loading = false;
      }
    });
  }

  goToNewTask(): void {
    this.router.navigate(['/tasks/new']);
  }

  updateStatus(task: Task, newStatus: TaskStatus): void {
    this.taskService.updateStatus(task.id, newStatus).subscribe({
      next: (updated) => {
        task.status = updated.status;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Erro ao atualizar status';
      }
    });
  }

  deleteTask(task: Task): void {
    if (confirm(`Deseja excluir a tarefa "${task.title}"?`)) {
      this.taskService.delete(task.id).subscribe({
        next: () => this.loadTasks(),
        error: (err) => {
          this.errorMessage = err.error?.message || 'Erro ao excluir tarefa';
        }
      });
    }
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString('pt-BR');
  }

  getStatusClass(status: TaskStatus): string {
    return 'badge-' + status.toLowerCase().replace('_', '-');
  }

  getNextStatus(current: TaskStatus): TaskStatus | null {
    switch (current) {
      case TaskStatus.OPEN: return TaskStatus.IN_PROGRESS;
      case TaskStatus.IN_PROGRESS: return TaskStatus.DONE;
      default: return null;
    }
  }

  getStatusLabel(status: TaskStatus): string {
    const labels: Record<TaskStatus, string> = {
      [TaskStatus.OPEN]: 'Aberto',
      [TaskStatus.IN_PROGRESS]: 'Em progresso',
      [TaskStatus.DONE]: 'Concluído'
    };
    return labels[status] || status;
  }

  trackByTaskId(_index: number, task: Task): number {
    return task.id;
  }
}
