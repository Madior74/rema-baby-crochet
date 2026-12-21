import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrnamentComponent } from '../../shared/ornament.component';

@Component({
  imports: [OrnamentComponent,RouterLink],
  selector: 'app-a-propos',
  styleUrl: './a-propos.css',
  templateUrl: './a-propos.html',
})
export class APropos {}
