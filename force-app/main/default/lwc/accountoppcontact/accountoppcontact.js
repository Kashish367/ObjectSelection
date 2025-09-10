import { LightningElement, api, track } from 'lwc';
import GetRecords from '@salesforce/apex/AccountContactRelatedRecords.GetRecords';

const columns2 = [
    { label: "Contact Id", fieldName: "Id" },   // Capital 'Id'
    { label: "Contact Name", fieldName: "Name" }
];

const columns1 = [
    { label: "Opportunity Id", fieldName: "Id" },   // Capital 'Id'
    { label: "Opportunity Name", fieldName: "Name" }
];

export default class AccountRelatedoppContact extends LightningElement {
    @api ButtonValue = 'Show';
    @track oppRecords = [];
    @track contactRecords = [];

    columns1 = columns1;
    columns2 = columns2;

    @api recordId;
    @track showDatatable = false;

    OnclickHandler(event) {
        if (event.target.label === 'Show') {
            this.showDatatable = true;
            this.ButtonValue = 'Hide';
        } else if (event.target.label === 'Hide') {
            this.showDatatable = false;
            this.ButtonValue = 'Show';
        }
    }

    connectedCallback() {
        GetRecords({ IdOfAccount: this.recordId })
            .then(response => {
                if (response && response.length > 0) {
                    const account = response[0];
                    this.contactRecords = account.Contacts || [];
                    this.oppRecords = account.Opportunities || [];
                }
            })
            .catch(error => {
                console.error('Error retrieving records:', error);
            });
    }
}