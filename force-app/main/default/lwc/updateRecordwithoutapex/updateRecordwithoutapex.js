import { LightningElement } from 'lwc';
import OBJECT_ID from '@salesforce/schema/Account.Id';
import FIELD_NAME from '@salesforce/schema/Account.Name';
import { updateRecord } from 'lightning/uiRecordApi';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';

export default class UpdateRecordwithoutapex extends LightningElement {
    Id;
    Name;

    IdValueChange(event){
        this.Id=event.target.value;
    }
    NameValue(event){
        this.Name=event.target.value;
    }
    UpdteValueHandler(){
        const fields={};
        fields[OBJECT_ID.fieldApiName]=this.Id;
        fields[FIELD_NAME.fieldApiName]=this.Name;

        const records ={fields};
        updateRecord(records).then(result=>{
            this.dispatchEvent(new ShowToastEvent({
                message:"updated successfully",
                title:"updation performed",
                variant:"success",
            })
        );
            console.log(JSON.stringify(result));
        })
        .catch(error =>{
            console.log(JSON.stringify(error));
        })
        
    }
}