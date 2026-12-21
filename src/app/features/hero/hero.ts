import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TimelineComponent } from '../../shared/timeline.component';
import { OrnamentComponent } from '../../shared/ornament.component';

@Component({
  imports: [RouterLink, OrnamentComponent, TimelineComponent],
  selector: 'app-hero',
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero {}
