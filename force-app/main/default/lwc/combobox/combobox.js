import { LightningElement,track,wire } from 'lwc';
import GetRecords from '@salesforce/apex/SalesforceWireExample.GetRecords';
import GetRooms from '@salesforce/apex/SalesforceWireExample.GetRooms';
import { getRecord } from 'lightning/uiRecordApi';

const columns = [
    {label:"Room Name",fieldName:"Name"},
    {label:"Room Currency",fieldName:"Tariff__c"},
]

export default class Combobox extends LightningElement {
    @track Value = '';
    @track accoption = [];
    @track data = [];
    @track cardVisibility = false;
    @track columns = columns;


    get options(){
        return this.accoption;
    }
    connectedCallback(){
        GetRecords()
        .then(Response =>{
            let arr=[];
            for(let i =0;i<Response.length;i++){
                    arr.push({label :Response[i].Name,value : Response[i].Id});

            }
            this.accoption = arr;
        });
    }
    onchangehandler(event){
        this.cardVisibility = true;
        this.Value = event.target.value;
        GetRooms({paramName: this.Value})
        .then(response =>{
            const process = response.map(
            room =>({Name:room.Name,Tariff__c:room.Tariff__c
        }))

        this.data = process;
})

        .catch(error=>{
            console.log("error detected");
        });
    }
    
}