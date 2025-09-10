import { LightningElement,api } from 'lwc';

export default class MyFirstLwc extends LightningElement {
   @api myTitle = "Hello World";

   @api handleChangeValue(){
    this.myTitle = "Hello World from LWC";
   }

    connectedCallback(){
        var Name = "Kashish";
        window.alert('Name is'+Name);
    }
}