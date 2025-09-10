import { LightningElement, track, wire } from 'lwc';
import getContacts from '@salesforce/apex/contactDatatableDemo.getContacts';
import updateContacts from '@salesforce/apex/contactDatatableDemo.updateContacts';
import createContact from '@salesforce/apex/contactDatatableDemo.createContact';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';

export default class DatatableDemo extends LightningElement {

    @track columns = [
        {label : 'First Name', fieldName : 'FirstName', editable: true},
        {label : 'Last Name', fieldName : 'LastName', editable: true},
        // {label : 'Title', fieldName : 'Title', editable: true},
        {label : 'Phone', fieldName : 'Phone', editable: true},
        {label : 'Account Name', fieldName : 'AccountName', displayReadOnlyIcon: true},
        {label : 'Email', fieldName : 'Email', editable: true}
    ];
    @track data = [];
    @track draftValues = [];
    error;
    refreshContactsApex;


    openModal = false;

    @track Contact = {
        FirstName : '',
        AccountId : '',
        LastName : '',
        // Title : '',
        Email : ''
    };


    @wire(getContacts)
    wiredContacts(result){
        this.refreshContactsApex = result;
        if(result.data){
            this.data = result.data.map(record=>({
                ...record,
                AccountName: record.Account ? record.Account.Name : ''
            }));
        }
        else if(result.error){
            this.showToastMessage('Error', 'Error in fetching records', 'error');
        }
    }

    handleSave(event){
        this.draftValues = event.detail.draftValues;
        console.log('Draft Values:', JSON.stringify(this.draftValues));
        updateContacts({contactRecords: this.draftValues})
        .then( result => {
            if(result === 'Success'){
                this.showToastMessage('Success', 'Contacts Updated', 'success');
            }
            else{
                this.showToastMessage('Error', result, 'error');
            }

            return refreshApex(this.refreshContactsApex);
        })
        .catch(error => {
            this.showToastMessage('Error in updating records', error.body.message, 'error');
        });
        this.draftValues = [];
    }

    handleNewContactButton(){
        this.openModal = true;
    }

    handleCloseModal(){
        this.openModal = false;
        this.resetFields();
    }

    handleFirstName(event){
        this.Contact.FirstName = event.target.value;
    }

    handleLastName(event){
        this.Contact.LastName = event.target.value;
    }

    // handleTitle(event){
    //     this.Contact.Title = event.target.value;
    // }

    handleEmail(event){
        this.Contact.Email = event.target.value;
    }

    handleAccountId(event){
        const field = event.target.dataset.Id || event.target.fieldName;
        let value = event.target.value;
        console.log('value:' + value);
        this.Contact[field] = value;
    }

    handleCreate(){
        if(this.Contact.LastName === ''){
            this.showToastMessage('Error in inserting records', 'Last Name is mandatory!', 'error');
            return;
        }
        
            createContact({contact : this.Contact})
            .then(() => {
                this.showToastMessage('Success', 'Contacts Inserted Successfully', 'success');
            })
            .catch(error => {
                this.showToastMessage('Error in inserting records', 'Cannot Insert Record', 'error');
            });
            this.openModal = false;
            this.resetFields();
        
    }

    resetFields(){
        this.Contact = {
            FirstName : '',
            LastName : '',
            // Title : '',
            Email : '',
            AccountId : ''
        };
    }

    showToastMessage(title , message, variant){
        this.dispatchEvent(
            new ShowToastEvent({
                title : title,
                message : message,
                variant : variant
            })
        );
    }

}