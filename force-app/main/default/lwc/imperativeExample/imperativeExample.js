import { LightningElement,track } from 'lwc';
import GetValues from '@salesforce/apex/SalesforceWireExample.GetRecords';

const columns1 = [
    {label : 'Resturants Name are', fieldName:'Name'},
    {label : 'Id are', fieldName:'Id'},
]
export default class ImperativeExample extends LightningElement {
    @track DataOnClickButtons = 'Load Data';
    @track columns = columns1;
    @track data = []; 
    @track showDataParameter = false;

    getDatFromOrg(event){
        const Valueofbutton = event.target.label;

        if(Valueofbutton === 'Load Data'){
            this.DataOnClickButtons = 'Hide Data';
            this.showDataParameter = true;
        }

        else if(Valueofbutton === 'Hide Data'){
            this.DataOnClickButtons = 'Load Data';
             this.showDataParameter = false;
        }
        GetValues()
        .then(Response => {
            this.data = Response;
        })
        .catch(Error => {
            console.log('Error in code');
        });
    }
}