import { Component, Input, OnChanges, signal } from '@angular/core';

@Component({
  selector:'app-count-up', standalone:true,
  templateUrl: './count-up.html',
  styleUrl: './count-up.css',
})
export class CountUpComponent implements OnChanges {
  @Input() value=0;
  @Input() suffix='';
  @Input() currency=false;
  readonly shown=signal(0);
  readonly animating=signal(false);
  formatted():string {
    const value=this.currency?new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(this.shown()):Math.round(this.shown()).toLocaleString('en-US');
    return value+this.suffix;
  }
  ngOnChanges():void {
    const target=Number(this.value)||0,start=this.shown(),begin=performance.now(),duration=1350;
    this.animating.set(true);
    const frame=(now:number)=>{
      const progress=Math.min(1,(now-begin)/duration),ease=1-Math.pow(1-progress,3);
      this.shown.set(start+(target-start)*ease);
      if(progress<1)requestAnimationFrame(frame);else this.animating.set(false);
    };
    requestAnimationFrame(frame);
  }
}

