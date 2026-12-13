import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';
import {MarkdownComponent} from 'ngx-markdown';
import {Loading} from '../services/loading';

@Component({
  imports: [
    FormsModule,
    AsyncPipe,
    MarkdownComponent
  ],
  selector: 'app-bot-ui',
  styleUrl: './bot-ui.css',
  templateUrl: './bot-ui.html',
})
export class BotUi {
  query : any;
  http = inject(HttpClient);
  response$! : Observable<any>
  public loadingService = inject(Loading);
  protected askAgent() {
    this.response$ = this.http
      .get("http://localhost:9999/EBANK-BOT/chat?query="+this.query,
        {responseType:'text'})
  }
}
