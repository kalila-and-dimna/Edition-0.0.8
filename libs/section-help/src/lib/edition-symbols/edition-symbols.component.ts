import { Component } from '@angular/core';

@Component({
  selector: 'kd-edition-symbols',
  templateUrl: './edition-symbols.component.html',
  styleUrl: './edition-symbols.component.scss',
  standalone: false,
})
export class EditionSymbolsComponent {
  readonly symbols = [
    { mark: '< >', meaning: 'emendation by editors' },
    { mark: '[ ]', meaning: 'error indicated by editors' },
    { mark: '[[ ]]', meaning: 'cross out by copyist' },
    { mark: '{ }', meaning: 'correction by copyist' },
    { mark: '***', meaning: 'text lacuna' },
    { mark: '. . .', meaning: 'physical damage' },
  ];
}
