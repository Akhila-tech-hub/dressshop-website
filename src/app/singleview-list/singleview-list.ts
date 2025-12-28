import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-singleview-list',
  imports: [],
  templateUrl: './singleview-list.html',
  styleUrl: './singleview-list.css',
})
export class SingleviewList {

  //declare an array
  singleproduct:any;
  //create constructure and object
  constructor(private route:ActivatedRoute,private apiservice:Apiservice,private cdr:ChangeDetectorRef){
    
  }
  ngOnInit(){
    //parameter mapping
    const
    productid=this.route.snapshot.paramMap.get('tittleid');
    if(productid){
      this.apiservice.getSingleProducts(productid).subscribe((data)=>{
        this.singleproduct=data;
        console.log(data)
        this.cdr.detectChanges()
      });
    }
  }
}
