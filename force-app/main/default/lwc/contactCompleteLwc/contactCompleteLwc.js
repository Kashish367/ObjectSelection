import { LightningElement,track,wire } from 'lwc';
import getContacts from '@salesforce/apex/contactComponent.getAllRecords';
import updateRecords from '@salesforce/apex/contactComponent.UpdateRecords';
import InsertContact from '@salesforce/apex/contactComponent.insertContact';
import deleteContact from '@salesforce/apex/contactComponent.DeleteRecord';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';
// import {NavigationMixin } from 'lightning/navigation'; 
import LastName from '@salesforce/schema/Contact.LastName';
import Email from '@salesforce/schema/Contact.Email';
import MobilePhone from '@salesforce/schema/Contact.MobilePhone';

const actions = [
    {label:'Edit',name:'edit'},
    {label:'Delete',name:'delete'}
];
export default class ContactCompleteLwc extends LightningElement {
    @track columns=[
        {label:"firstName",fieldName:"FirstName",editable:true},
        {label:"LastName",fieldName:"LastName",editable:true},
        {label:"Account Name",fieldName:"AccountName",displayReadOnlyIcon: true},
        {label:"Email",fieldName:"Email",editable:true},
        {label:"Mobile",fieldName:"MobilePhone",editable:true},
        {label:"Contact Owner",fieldName:"OwnerName",displayReadOnlyIcon: true},
        {
            type:'action',
            typeAttributes : {rowActions:actions},
        }
    ]
    @track data=[];
    @track paginatedData=[];
    ModalOpen = false;
    saveDraftValues=[];
    RefreshRecordApex;
    selectedRowsIds=[];
    currentPage = 1;
    totalPages=0;
    pageSize=10;    
    UpdateModal = false;
    isLoading = false;

    
    @wire(getContacts)
    getAllRecords(result) {
        this.RefreshRecordApex=result;
        if(result.data){
            this.data=result.data.map(record=>({
                ...record,
                AccountName: record.Account ? record.Account.Name : '',
                OwnerName: record.Owner ? record.Owner.Name : '',
            }));
            this.totalPages = Math.ceil(result.data.length/this.pageSize);
            this.updatePaginatedData();
        }
        else if(result.error){
            this.showToastMessage('Error', 'Error in fetching records', 'error');
        }
    }
    updatePaginatedData(){
        const start = (this.currentPage-1) * (this.pageSize);
        const end = start+ this.pageSize;
        this.paginatedData = this.data.slice(start,end);
    }

    OnPreviousHandler(){
        if(this.currentPage > 1){
            this.currentPage--;
            this.updatePaginatedData();
        }
    }

    onNexthandler(){
        if(this.currentPage < this.totalPages){
            this.currentPage++;
            this.updatePaginatedData();
        }
    }
    get IsPreviousDisabled(){
        return this.currentPage === 1;
    }
    get isNextDisabled(){
        return this.currentPage === this.totalPages;
    }
    onSave(event){
        this.saveDraftValues = event.detail.draftValues;
        this.updateContactRecords(this.saveDraftValues);
    }


//     handleclick(){
//        this[NavigationMixin.Navigate]({
//         type: 'standard__objectPage',
//         attributes: {
//         objectApiName: 'Contact',
//         actionName: 'new'
//     }
// });

//     }

@track Contact={
    FirstName:'',
    LastName:'',
    Email:'',
    MobilePhone:''
};

Createbuttonhandler(){
    this.ModalOpen =true;
}
handlecloseModal(){
    this.ModalOpen=false;
    this.resetfields();
}

FirstNameValue(event){
    this.Contact.FirstName=event.target.value;
}

LastNameValue(event){
    this.Contact.LastName=event.target.value;
}

EmailValue(event){
    this.Contact.Email=event.target.value;
}
MobilePhoneValue(event){
    this.Contact.MobilePhone=event.target.value;
}

ButtonSubmitValue(){
    if(this.Contact.LastName === ''){
        this.showToastMessage('Mandatory Fields empty','LastName is empty','error');
        return;
    }
    if(this.UpdateModal === true){
        let updateValues = [];
        updateValues.push(this.Contact);
        this.updateContactRecords(updateValues);
    }
    else{
        this.InsertRecords();
    }
}

InsertRecords(){
    this.isLoading=true; 
    InsertContact({contactRecord:this.Contact})
    .then(response =>{
        console.log(JSON.stringify(response));
        this.showToastMessage('Insertion Performed',"Completed successfully","success");
        this.ModalOpen=false;
        this.resetfields();
        return refreshApex(this.RefreshRecordApex);
    })
    .catch(error =>{
        this.showToastMessage('Insertion failed','Check your details again','error');
    })
    .finally(()=>{
        this.isLoading=false;
    })
}

updateContactRecords(saveDraftValues){
    this.isLoading=true;
    updateRecords({ListofRecord:saveDraftValues})
    .then(result =>{
            if(result === "success"){
                this.showToastMessage('Record upodated', result ,'success');
            }
            
            else {
                this.showToastMessage('error occurred', result,  'error');
            }
            if(this.UpdateModal === true){
               this.UpdateModal = false;
               this.ButtonCancelValue();
            }
            return refreshApex ( this.RefreshRecordApex );
    })
    .catch(error =>{
        this.showToastMessage('Error in updating records', error.body.message, 'error');
    })
    .finally(()=>{
        this.isLoading=false;
    })
    this.saveDraftValues=[];
}

ButtonCancelValue(){
    this.ModalOpen=false;
    this.resetfields();
}

RowsSelection(event){
    const selectionofrows = event.detail.selectedRows;
    this.selectedRowsIds = selectionofrows.map(rows=>rows.Id);
    console.log(JSON.stringify('multiple aselection ids will be '+this.selectedRowsIds));
}

DeleteHandler(){
    if(this.selectedRowsIds.length === 0){
        this.showToastMessage('Row not selected','Select row for deletion','error');
        return;
    }
    this.deleteRecords(this.selectedRowsIds);
}

deleteRecords(selectedRowsIds){
    this.isLoading=true;
    deleteContact({ContactId:selectedRowsIds})
    .then(response =>{
        if(response === 'success'){
            this.showToastMessage('Record deleted successfully','Deletion done','success');
            return refreshApex(this.RefreshRecordApex);
        }
        else{
            this.showToastMessage('Deletion Failed',response,'error');
        }
        this.selectedRowsIds=[];
    })
    .catch(error =>{
        this.showToastMessage('Error occured',error.body.message,'error');
    })
    .finally(()=>{
        this.isLoading=false;
    })
}

onRowAction(event){
    const actionName = event.detail.action.name;
    const selectedrow = event.detail.row;
    let selectRowsFordelete =[];

    if(actionName === 'edit'){
        this.Contact = selectedrow;
        this.UpdateModal = true;
        this.ModalOpen = true;
    }
    else if(actionName === 'delete'){
        // console.log('selected row on which action to be performed'+selectedrow.Id);
        selectRowsFordelete.push(selectedrow.Id);
        // console.log(JSON.stringify('selected rowids are'+this.selectRowsFordelete));
        // this.selectedRowsIds=this.selectRowsFordelete;
        // console.log(JSON.stringify('ids which should be deleted from action button'+this.selectedRowsIds));
        this.deleteRecords(selectRowsFordelete);    
    }
    
}
resetfields(){
    this.Contact={
        FirstName:'',
        LastName:'',
        Email:'',
        MobilePhone:''
}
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