import { LightningElement } from 'lwc';
import Salesforce_Noob from '@salesforce/resourceUrl/Salesforce_Noob';

export default class CarouselImage extends LightningElement {
    players=[
        {id:"1",
        src:Salesforce_Noob + '/Salesforce_Images/Img1.jpg',
        // alternative-text :'Image has some issue',
        href:"https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fbeautiful-nature-scene&psig=AOvVaw2fHOlHzMqW3JMaM64kiUlw&ust=1756358217011000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCODWt6-eqo8DFQAAAAAdAAAAABAE",
        description:"Beautiful scene of lake",
        header:"Lake Scene"},
    
        {   id:"2",
            src:Salesforce_Noob+'/Salesforce_Images/Img2.jpg',
            //alternative-text : 'Image has some issue'
            href:"https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Fbeautiful-nature-scene&psig=AOvVaw2fHOlHzMqW3JMaM64kiUlw&ust=1756358217011000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCODWt6-eqo8DFQAAAAAdAAAAABAE",
            description:"Beautiful scene of lake",
            header:"Lake Scene"}

    ];
}