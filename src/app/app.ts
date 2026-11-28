import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { HotelContent } from './services/hotel-content';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit {
  menuOpen = false;

  constructor(
    readonly hotel: HotelContent,
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private readonly title: Title,
    private readonly meta: Meta,
  ) {}

  ngOnInit(): void {
    this.updateMetadata();
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.updateMetadata());
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  private updateMetadata(): void {
    let route = this.activatedRoute;
    while (route.firstChild) route = route.firstChild;

    const title = route.snapshot.data['title'];
    const description = route.snapshot.data['description'];
    if (typeof title !== 'string' || typeof description !== 'string') return;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
  }
}
