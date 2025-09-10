import { LightningElement,api } from 'lwc';

export default class ParentToChildChildComponent extends LightningElement {
    

    @api countervalue=0;

    @api maxmizevalue(){
        this.countervalue+=100;
    }
}