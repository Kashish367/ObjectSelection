import { LightningElement,track,wire } from 'lwc';
import GetRecords from '@salesforce/apex/SalesforceWireExample.GetRecords';

// const columns = [
//     {label : "Name of resturants" ,fieldName :"Name"},
//     {label : "Id of resturants", fieldName:"Id"},
// ]
export default class SaalesforcewireEg extends LightningElement {
    // @track columns = columns;
    @track data = [];

    @wire(GetRecords)
    RecordsList;
    // wiredrecords({data,error}){
    //     if(data){
    //         this.data = data;
    //     }
    //     else if(error){
    //         console.log('error occured');
    //     }

    // }


}