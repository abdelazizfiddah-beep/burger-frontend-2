import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
    selector: 'app-video-section',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './video-section.component.html',
    styleUrl: './video-section.component.scss'
})
export class VideoSectionComponent {
    showVideo = signal(false);
    videoUrl: SafeResourceUrl;

    constructor(private sanitizer: DomSanitizer) {
        // YouTube video URL (remplace par ton URL)
        this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
            'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1'
        );
    }

    playVideo(): void {
        this.showVideo.set(true);
    }

    closeVideo(): void {
        this.showVideo.set(false);
    }
}