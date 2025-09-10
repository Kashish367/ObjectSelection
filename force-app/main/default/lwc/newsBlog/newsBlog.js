import { LightningElement, track } from 'lwc';
import getNewsHeadlines from '@salesforce/apex/NewsController.getNewsHeadlines';
import placeholderImage from '@salesforce/resourceUrl/SalesforceZip';

export default class NewsBlog extends LightningElement {
    @track options = [
        { label: 'Business', value: 'Business' },
        { label: 'Sports', value: 'Sports' },
        { label: 'General', value: 'General' },
        { label: 'Health', value: 'Health' },
        { label: 'Entertainment', value: 'Entertainment' },
        { label: 'Technology', value: 'Technology' },
        { label: 'Science', value: 'Science' }
    ];

    @track selectedValue = 'Business';

    @track newsList = [];
    salesforceTech= placeholderImage;
    @track error;

    connectedCallback(){
        this.DataLoading(this.selectedValue);
    }

    changeValue(event) {
        this.selectedValue = event.detail.value;
    }

    handleClick() {
        console.log('Selected Value: ' + this.selectedValue);
        this.DataLoading(this.selectedValue);
    }

DataLoading(selectedValue){
     getNewsHeadlines({category: selectedValue})
        .then(result => {
            console.log(result);
            this.newsList = result;
            console.log('News List: ' + this.newsList);
        })
        .catch(error => {
            console.log('Error: ' + error.body.message);
            this.error = error;
        })
}
}