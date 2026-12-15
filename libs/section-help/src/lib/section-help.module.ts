import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SectionHelpComponent } from './section-help.component';
import { LayoutModule } from '@kalila-edition/common-ui';
import { TranscriptionGuidelinesComponent } from './transcription-guidelines/transcription-guidelines.component';
import { TranscriptionGuidelinesTitleComponent } from './transcription-guidelines/transcription-guidelines-title.component';
import { EditionSymbolsComponent } from './edition-symbols/edition-symbols.component';
import { EditionSymbolsTitleComponent } from './edition-symbols/edition-symbols-title.component';

@NgModule({
  declarations: [
    SectionHelpComponent,
    TranscriptionGuidelinesComponent,
    TranscriptionGuidelinesTitleComponent,
    EditionSymbolsComponent,
    EditionSymbolsTitleComponent,
  ],
  imports: [
    CommonModule,
    LayoutModule,
    RouterModule.forChild([
      {
        path: '',
        title: 'KwD Edition - Edition symbols',
        component: SectionHelpComponent,
        pathMatch: 'full',
        children: [
          { path: '', component: EditionSymbolsComponent, outlet: 'content' },
          { path: '', component: EditionSymbolsTitleComponent, outlet: 'title' },
        ],
      },
      {
        path: 'edition-symbols',
        title: 'KwD Edition - Edition symbols',
        component: SectionHelpComponent,
        pathMatch: 'full',
        children: [
          { path: '', component: EditionSymbolsComponent, outlet: 'content' },
          { path: '', component: EditionSymbolsTitleComponent, outlet: 'title' },
        ],
      },
      {
        path: 'transcription-guidelines',
        title: 'KwD Edition - Transcription Guidelines',
        component: SectionHelpComponent,
        pathMatch: 'full',
        children: [
          { path: '', component: TranscriptionGuidelinesComponent, outlet: 'content' },
          { path: '', component: TranscriptionGuidelinesTitleComponent, outlet: 'title' },
        ]
      },
      {
        path: 'dissemination-history',
        loadChildren: () =>
          import('@kalila-edition/dissemination-history').then(
            (m) => m.DisseminationHistoryModule
          ),
      },
    ]),
  ],
})
export class SectionHelpModule { }
