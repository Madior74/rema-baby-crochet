import { Component } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { environment } from '../environments/environment';

@Component({ template: '' })
class TestPage {}

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideHttpClient(),
        provideRouter([
          { path: '', component: TestPage },
          { path: 'products', component: TestPage },
        ]),
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should set a canonical URL without query parameters after navigation', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    await TestBed.inject(Router).navigateByUrl('/products?category=hats');

    const canonical = fixture.nativeElement.ownerDocument.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement;
    expect(canonical.href).toBe(new URL('/products', environment.siteUrl).href);
  });
});
