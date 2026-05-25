import { Component, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { TeaType } from 'src/app/types/tea.type';

@Component({
  selector: 'tea',
  templateUrl: './tea.component.html',
  styleUrls: ['./tea.component.scss'],
})
export class TeaComponent implements OnInit {
  @Input() tea: TeaType = {
    id: -1,
    image: '',
    title: '',
    description: '',
    price: 0,
  };

  constructor(private route: Router) {}

  ngOnInit(): void {}

  toPageTea(id: number): void {
    this.route.navigate([`/pagetea`]);
  }
}
