import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedRoutingModule } from './shared-routing.module';
import { TeaComponent } from './tea/tea.component';
import { TruncatePipe } from './pipes/truncate.pipe';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';



@NgModule({
  declarations: [ TeaComponent,   TruncatePipe,HeaderComponent,FooterComponent],
  imports: [
    CommonModule,
    SharedRoutingModule,
  ],
  exports:[TeaComponent,HeaderComponent,FooterComponent,TruncatePipe]
})
export class SharedModule { }
