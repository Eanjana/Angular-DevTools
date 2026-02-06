import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-performance-demo',
  imports: [],
  templateUrl: './performance-demo.html',
  styleUrl: './performance-demo.scss',
})
export class PerformanceDemo {

  count = signal(0);
  runHeavy = signal(false);

  //heavy calc
  heavy = computed( () =>{

    if(!this.runHeavy()){
      return 0;
    }

    let result = 0;

    for(let i = 0; i<1_000_000; i++){
      result += i % 10;
    }
    return result + this.count();
  });

  //signal update
  increment(){
    this.runHeavy.set(true);
    this.count.update( v => v + 1);
  }
}
