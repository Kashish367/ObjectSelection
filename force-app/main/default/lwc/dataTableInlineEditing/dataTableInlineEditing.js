import { LightningElement, wire, track } from 'lwc';
import Type from '@salesforce/schema/Account.Type';
import AccountDetails from '@salesforce/apex/AccountDetails.AccountList';
import updateAccountDetails from '@salesforce/apex/AccountDetails.UpdateRecords';
import { refreshApex } from '@salesforce/apex';

const columns=[
    {label:"Name",fieldName:"Name",editable:true},
    {label:"Website",fieldName:'Website',type:"url",editable:true},
    {label:"phone",fieldName:"Phone",type:"phone",editable:true},
]
export default class DataTableInlineEditing extends LightningElement {
    columns=columns;
    data=[];
    savedraftvalue=[];
    RefreshWireApex;

    @wire(AccountDetails)
    AccountRelatedDetails(result){
        this.RefreshWireApex=result;
        if(result.data){
            this.data=result.data;
            console.log(this.data);
        }
        else if(result.error){
            this.data=undefined;
        }
    }
    onSave(event){
        this.savedraftvalue = event.detail.draftValues;
        updateAccountDetails({ListofRecord:this.savedraftvalue})
            .then(response =>{
            console.log(JSON.stringify(response));
            return refreshApex(this.RefreshWireApex);
        })
        .catch(error=>{
            console.log(JSON.stringify(error));
        })
        this.savedraftvalue = [];

    }


    }