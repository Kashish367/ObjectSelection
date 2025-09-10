import { LightningElement } from 'lwc';

export default class PrentToChildParentComponent extends LightningElement {
    CounterValue=0;

    NumberUpdation(event){
        this.CounterValue = event.target.value;
    }
    handlecounter(){
        this.template.querySelector("c-parent-to-child-child-component").maxmizevalue();
    }
}