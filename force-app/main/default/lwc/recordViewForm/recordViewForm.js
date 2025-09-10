import { LightningElement,api } from 'lwc';
import HOTEL_OBJECT from '@salesforce/schema/Hotel__c';
import NAME_FIELD from '@salesforce/schema/Hotel__c.Name' 

export default class RecordViewForm extends LightningElement {
    NameField=NAME_FIELD;

    @api recordId;
    @api ObjectApiName; 
}