import { Routes } from '@angular/router';
import { ListaCestasComponent } from './components/lista-cestas/lista-cestas';
import { QuemSomosComponent } from './components/quem-somos/quem-somos';
import { FeedbackComponent } from './components/feedback/feedback';


export const routes: Routes = [
    {path: '', component: ListaCestasComponent},
    {path: 'quem-somos', component: QuemSomosComponent},
    {path: 'feedback', component: FeedbackComponent}
];
