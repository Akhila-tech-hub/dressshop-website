import { Routes } from '@angular/router';
import { Product } from './product/product';
import { SingleviewList } from './singleview-list/singleview-list';
import { Home } from './home/home';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path:'product',component:Product},
    {path:'home',component:Home},
    {path:'contact',component:Contact},
   {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'singleview-list/:tittleid',component:SingleviewList}
];
