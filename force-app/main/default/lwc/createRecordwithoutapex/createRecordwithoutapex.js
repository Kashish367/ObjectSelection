import { LightningElement } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import NAME_OBJECT from '@salesforce/schema/Account';
import NAME_FIELd from '@salesforce/schema/Account.Name';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import Title from '@salesforce/schema/Contact.Title';

export default class CreateRecordwithoutapex extends LightningElement {
    name='';
    accountid;

    handlechange(event){
        this.name = event.target.value;
    }
    onclickhandler()
{   const fields={};
    fields[NAME_FIELd.fieldApiName]=this.name;

    const records = {apiName:NAME_OBJECT.objectApiName,fields};
    createRecord(records)
    .then(account =>{
        this.accountid=account.id;
        this.dispatchEvent(
      new ShowToastEvent({
        title: 'Success',
        message: 'Data inserted successfully',
        variant: 'success'
      })
    );
    })
    .catch(error=>{
        console.log(Json.stringify(error));
    })
}
// Showmessage = new ShowToastEvent({
//     message:'Data Inserted successfully',
//     title:'Insertion performed',
//     variant:"success",
// })

}