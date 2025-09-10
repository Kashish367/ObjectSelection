import { LightningElement } from 'lwc';

export default class ParentComponent extends LightningElement {
    CounterValue = 0;

    counteraddition(){
        this.CounterValue++;
    }
    countersubtraction(){
         this.CounterValue--;
    }
    countermultipication(event){
        const valueofcounter = event.detail;
        this.CounterValue*=valueofcounter;
    }
}