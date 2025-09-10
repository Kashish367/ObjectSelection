// import { LightningElement,track } from 'lwc';
// import {ShowToastEvent} from 'lightning/platformShowToastEvent'

// export default class Salesforceorgdemo extends LightningElement {
//     myTitle = "Selesforce Admin";

    // connectedCallback(){
    //     var Name = "Kashish";
    //     window.alert("Name is "+ Name);
    //}
   // ButtonOnClick(){
        //window.alert('Hello saleforce as a kashish');
     //   this.ShowEvent(this.myTitle);
    //}

   //ChangeTitle() {
       // this.template.querySelector("c-my-first-lwc").handleChangeValue();
    //}
    // ShowEvent(FirstArgument){
    //     const event = new ShowToastEvent({
    //         title : FirstArgument,
    //         message:"Work Done",
    //         variant : "success",
    // })
    // this.dispatchEvent(event);
    // }

import { LightningElement, track } from 'lwc';

export default class Salesforceorgdemo extends LightningElement {
    @track fullName = { firstName: "", lastName: "" };

    onchangehandler(event) {
        const field = event.target.name;
        // const value = event.target.value;

        if (field === 'firstName') {
            this.fullName.firstName = event.target.value;
        } else if (field === 'lastName') {
            this.fullName.lastName = event.target.value;
        }
    }
}