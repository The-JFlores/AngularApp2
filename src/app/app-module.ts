import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';

import { TaskFormComponent } from './components/task-form/task-form';
import { TaskListComponent } from './components/task-list/task-list';
import { TruncatePipe } from './pipes/truncate-pipe';
import { HighlightPriorityDirective } from './directives/highlight-priority';

@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,

    // Standalone building blocks must be imported (not declared)
    TaskFormComponent,
    TaskListComponent,
    TruncatePipe,
    HighlightPriorityDirective
  ],
  bootstrap: [App]
})
export class AppModule {}