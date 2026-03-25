import { Component } from '@angular/core';
import { Foto } from '../services/foto';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  constructor(public fotoService: Foto) {}

  addPhotoToGallery() {
    this.fotoService.addNewToGallery();
  }

async ngOnInit() {
    await this.fotoService.loadSaved();
}

}
