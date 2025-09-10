import { LightningElement } from 'lwc';

export default class ChildComponent extends LightningElement {

    Additonhandler(){
        this.dispatchEvent(new CustomEvent('addtition'));
    }
    Subtractionhandler(){
        this.dispatchEvent(new CustomEvent('subtraction'))
    }
    clickhandler(event){
        const valueMultiply = event.target.value;
        this.dispatchEvent(new CustomEvent('multiply',{
            detail : valueMultiply
        }));
    }
}