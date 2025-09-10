import { LightningElement,api } from 'lwc';
import UpdateRecords from '@salesforce/apex/UpdateRecordUsingLwc.UpdateRecords';

export default class UpdateRecordByApex extends LightningElement {
    ValueName;
    Industry;

    NameChangeValue(event){
        this.ValueName = event.target.value;
    }

    IndustryChangeValue(event){
        this.Industry=event.target.value;
    }
    @api recordId;

    RecordUpdation(){

        console.log('In function');
    UpdateRecords({ObjectId:this.recordId,Name:this.ValueName,Industry:this.Industry})
    .then(response=>{
        console.log(JSON.Stringify(response));
    })
    .catch(error=>{
        console.log(JSON.stringify(error));
    })
}
}