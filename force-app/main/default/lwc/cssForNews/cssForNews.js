import { LightningElement,track } from 'lwc';

export default class CssForNews extends LightningElement {
    @track articles = [
        {
            id: 1,
            title: 'Salesforce Winter ’26 Preview',
            snippet: 'Explore what’s coming in the next Salesforce release and how it impacts your org...',
            image: 'https://nypost.com/wp-content/uploads/sites/2/2025/08/newspress-collage-dhz70ry2n-1756521910636.jpg?quality=75&strip=all&1756507567&w=1024',
            link: 'https://www.salesforce.com'
        },
        {
            id: 2,
            title: 'Lightning Web Components Best Practices',
            snippet: 'Learn how to optimize performance and maintainability with LWC...',
            image: 'https://picsum.photos/300/150?2',
            link: 'https://developer.salesforce.com'
        },
        {
            id: 3,
            title: 'TrailblazerDX Highlights',
            snippet: 'Recap of the biggest announcements and takeaways from this year’s TDX event.',
            image: 'https://picsum.photos/300/150?3',
            link: 'https://trailhead.salesforce.com'
        }
    ];
}