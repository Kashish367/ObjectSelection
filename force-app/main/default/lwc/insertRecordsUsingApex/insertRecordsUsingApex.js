import { LightningElement } from 'lwc';
import InsertRecords from '@salesforce/apex/InsertRecordsusingLwc.AccountInsert';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';

export default class InsertRecordsUsingApex extends LightningElement {
    idValue;
    Name;
    Industry;

    NameInsert(event){
        this.Name=event.target.value;
    }
    industryinsert(event){
        this.Industry=event.target.value;
    }

    ValueChanger(){
    InsertRecords({AccountNames:this.Name,AccountIndustry:this.Industry})
    .then(Res=>{ this.idValue = Res[0].Id;
        this.dispatchEvent(new ShowToastEvent({
        title: 'Success',
        message: 'Data inserted successfully',
        variant: 'success',
              })
            );
        console.log(JSON.stringify(Res));
    })
    .catch(error=>{
        console.log(JSON.stringify(error));
    })
}

}