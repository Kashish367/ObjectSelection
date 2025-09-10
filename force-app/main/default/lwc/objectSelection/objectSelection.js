import { LightningElement, track, wire } from 'lwc';
import getAllObjects from '@salesforce/apex/ObjectClassSelection.ObjectSelection';
import getAllFields from '@salesforce/apex/ObjectClassSelection.GetAllFields';
import getAllRecords from '@salesforce/apex/ObjectClassSelection.GetAllRecords';
import updateRecord from '@salesforce/apex/ObjectClassSelection.updateRecords';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

const nonEditableFields = [
    'Id', 'OwnerId', 'CreatedDate', 'CreatedById', 'LastModifiedDate', 
    'LastModifiedById', 'LastActivityDate',
    'LastReferencedDate', 'LastViewedDate','CurrencyIsoCode'
];

export default class ObjectSelection extends LightningElement {
    @track Value='';
    @track options =[];
    @track selectedfields =[];
    @track tablecolumns=[];
    @track tabledata=null;
    @track fieldOptions=[];
    @track draftValues=[];
    generateFields = false;
    containData = false;
    ShowButton=true;
    showedData =[];

    handleClick(){
        if(this.Value != ''){
            this.loadAllDataForRecords();
        }
    }
    loadAllDataForRecords(){
        getAllRecords({ObjName:this.Value,
            Fields:['Id'] }).then(result =>{
                if(result.length > 0){
                    this.containData=true;
                    this.generateFields=true;
                    this.ShowButton=false;
                } else{
                    this.containData=false;
                    this.generateFields=false;
                    this.ShowButton=true;
                    this.showToastMessage('No Records found','Object contains zero records','info');
                }
            })
            .catch(error =>{
                console.log('Error occured'+ error);
                this.containData=false;
                this.generateFields=false;
                this.showToastMessage('error occurred',error.body.message,'error');
            })
    }
    @wire(getAllObjects)
    getobjects({data,error}){
        if(data){
            this.options = data.map(obj =>({
                label:obj,
                value:obj
            }));    
        } else if(error){
            console.log('error will be '+ error);
        }
    }

    handlechangevalue(event){
        this.Value = event.target.value;
        this.selectedfields=[];
        this.tabledata=null;
        this.tablecolumns=[];
        this.ShowButton=true;
        getAllFields({ObjName:this.Value})
        .then(Result =>{
            this.fieldOptions= Result.map(obj=>({
                label:obj,
                value:obj
            }));
        })
        .catch(error => {
                console.error(error);
        })
    }
    handleFieldChange(event){
        this.selectedfields=event.target.value;
        this.loadAllData();

    }

    loadAllData(){
        getAllRecords({ObjName:this.Value,
            Fields:this.selectedfields})
        .then(result=>{
            this.tabledata=result;
            this.showedData = this.tabledata.slice(0, 20);
            this.tablecolumns = this.selectedfields.map(fname=>({
                label:fname,
                fieldName:fname,
                editable:!nonEditableFields.includes(fname)    
            }))
            console.log('tablecolumn is'+JSON.stringify(this.tablecolumns));
            // if(this.tablecolumns)
        })
        .catch(error=>{
            console.log("error is"+ error);
            this.tabledata=null;
            this.tablecolumns=[];

        })
    }

    handleLoadMore() {
        console.log('handleLoadMore called');
        this.isLoading = true;
        this.showedData = this.tabledata.slice(0, this.showedData.length + 20);
        this.isLoading = false;
    }

    updateRecords(savedraftvalues){
        console.log('save draft values are'+ JSON.stringify(savedraftvalues));
        updateRecord({LIstOfRecords:savedraftvalues})  
        .then(result =>{
            if(result === "success"){
                this.showToastMessage('Record updated', result ,'success');
            } 
            else {
                this.showToastMessage('error occurred', result,  'error');
            }
            this.draftValues=[];
            this.loadAllData();
        })
        .catch(error =>{
            this.showToastMessage('Error in updating records', error.body.message, 'error');
        })
    }
    onsave(event){
        this.draftValues=event.detail.draftValues;
        this.updateRecords(this.draftValues);
    }
    // handleLoadMore() {
    //     console.log('handleLoadMore called');
    //    // this.isLoading = true;
    //     this.showedData = this.records.slice(0, this.showedData.length + 20);
    //    // this.isLoading = false;
    // }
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