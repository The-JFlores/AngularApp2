import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlightPriority]'
})
export class HighlightPriorityDirective implements OnInit {

  @Input() appHighlightPriority!: string;

  constructor(private el: ElementRef) {}

  ngOnInit() {

    // Highlight tasks with High priority
    if (this.appHighlightPriority === 'High') {
      this.el.nativeElement.style.backgroundColor = 'lightcoral';
    }
  }
}