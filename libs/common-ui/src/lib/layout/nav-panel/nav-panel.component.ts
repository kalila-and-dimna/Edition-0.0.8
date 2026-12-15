import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
@Component({
    selector: 'kd-nav-panel',
    templateUrl: './nav-panel.component.html',
    styleUrls: ['./nav-panel.component.scss'],
    standalone: false
})
export class NavPanelComponent implements OnInit {
  @Output() closeClicked = new EventEmitter();
  expanded = {
    collationPanelOpen: false,
    manuscriptPanelOpen: false,
    englishCollationPanelOpen: false,
    manuscriptDescriptionPanelOpen:false,
    guidesPanelOpen: false,
  };

  constructor(private route: ActivatedRoute, private router: Router) { }
  ngOnInit(): void {
    this.syncOpenPanels(this.router.url);

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        const navigationEndEvent = event as NavigationEnd;
        const current = navigationEndEvent.urlAfterRedirects;
        this.syncOpenPanels(current);
      });
  }

  private syncOpenPanels(url: string): void {
    if (url.includes('/manuscripts/')) {
      this.expanded = {
        ...this.expanded,
        manuscriptPanelOpen: true,
      };
    }
    if (url.includes('/guides')) {
      this.expanded = {
        ...this.expanded,
        guidesPanelOpen: true,
      };
    }
  }
}
