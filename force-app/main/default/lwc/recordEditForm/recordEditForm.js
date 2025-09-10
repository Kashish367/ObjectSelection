import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import HOTEL_OBJECT from '@salesforce/schema/Hotel__c';
import HOTEL_CITY from '@salesforce/schema/Hotel__c.City__c';
import HOTEL_STATE from '@salesforce/schema/Hotel__c.State__c';
import HOTEL_STREETADDRESS from '@salesforce/schema/Hotel__c.Streetaddress__c';
import Title from '@salesforce/schema/Contact.Title';

export default class RecordEditForm extends LightningElement {
    objectApiName = HOTEL_OBJECT;
    City=HOTEL_CITY;
    State=HOTEL_STATE;
    StreetAddress = HOTEL_STREETADDRESS;

    handlesuccess(event){
        const events = new ShowToastEvent({
            title:"Insertion",
            Message : 'Data Inserted Successfully',
            variant:"success"

        })
        this.dispatchEvent(events);
    }
}