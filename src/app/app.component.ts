import { Component, AfterContentInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

declare var tns: any;
declare var OverlayScrollbars: any;
declare var Choices: any;
declare var GLightbox: any;
declare var flatpickr: any;
declare var Plyr: any;
declare var Dropzone: any;
declare var Zuck: any;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'bookinbook';

  ngAfterViewInit(): void {
    // Tiny Slider
    if (typeof tns !== 'undefined') {
      tns({
        container: '.my-slider',
        items: 1,
        slideBy: 'page',
        autoplay: true
      });
    }

    // OverlayScrollbars
    if (typeof OverlayScrollbars !== 'undefined') {
      OverlayScrollbars(document.body, {});
    }

    // Choices.js
    if (typeof Choices !== 'undefined') {
      new Choices('.choices-select');
    }

    // GLightbox
    if (typeof GLightbox !== 'undefined') {
      GLightbox();
    }

    // Flatpickr
    if (typeof flatpickr !== 'undefined') {
      flatpickr('.datepicker');
    }

    // Plyr
    if (typeof Plyr !== 'undefined') {
      new Plyr('.video-player');
    }

    // Dropzone
    if (typeof Dropzone !== 'undefined') {
      Dropzone.autoDiscover = false;
      new Dropzone('.dropzone', { url: '/upload' });
    }

    // Zuck.js (Historias estilo Instagram)
    if (typeof Zuck !== 'undefined') {
      new Zuck('stories', {
        skin: 'snapgram',
        avatars: true,
        list: true
      });
    }
  }
}
