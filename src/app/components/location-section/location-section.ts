import { Component, Input, OnChanges, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-location-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './location-section.html'
})
export class LocationSectionComponent implements OnInit, OnChanges {
  // Coordenadas paramétricas por defecto (Oruro)
  @Input() lat: number = -17.9624979;
  @Input() lng: number = -67.1039524;
  @Input() zoom: number = 17;

  mapUrl!: SafeResourceUrl;

  private sanitizer = inject(DomSanitizer);

  ngOnInit(): void {
    this.updateMapUrl();
  }

  ngOnChanges(): void {
    this.updateMapUrl();
  }

  private updateMapUrl(): void {
    const url = `https://maps.google.com/maps?q=${this.lat},${this.lng}&z=${this.zoom}&hl=es&output=embed`;
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
