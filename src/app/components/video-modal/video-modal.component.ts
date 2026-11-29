import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VideoModalService } from '../../services/video-modal.service';

@Component({
  selector: 'app-video-modal',
  imports: [CommonModule],
  templateUrl: './video-modal.component.html',
  styleUrls: ['./video-modal.component.scss'],
})
export class VideoModalComponent {
  readonly modal = inject(VideoModalService);
  private readonly sanitizer = inject(DomSanitizer);

  close(): void {
    this.modal.close();
  }

  safe(url: string | null): SafeResourceUrl | null {
    return url ? this.sanitizer.bypassSecurityTrustResourceUrl(url) : null;
  }
}
