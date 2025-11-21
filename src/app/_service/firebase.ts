import { Injectable } from '@angular/core';
import { key } from './key';
import { initializeApp } from "firebase/app";

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private app: any;

  constructor() {
    this.app = initializeApp({
      apiKey: key,
      authDomain: "resumoangular.firebaseapp.com",
      projectId: "resumoangular",
      storageBucket: "resumoangular.appspot.com",
      messagingSenderId: "SEU_MESSAGING_ID",
      appId: "SEU_APP_ID"
    });
  }

  getApp() {
    return this.app;
  }
}
