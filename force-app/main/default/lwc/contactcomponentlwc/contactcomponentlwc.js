import { LightningElement,track } from 'lwc';

export default class contactcomponentlwc extends LightningElement {
     @track columns=[
        {label:"Name",fieldName:"Name",editable:true},
        {label:"Account Name",fieldName:"AccountId",editable:true},
        {label:"Email",fieldName:"Email",editable:true},
        {label:"phone",fieldName:"phone",editable:true},
        {label:"Contact Owner",fieldName:"OwnerId",editable:true},
    ];

    
}