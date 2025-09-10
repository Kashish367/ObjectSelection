public with sharing class ContactComponent {
    public static List<Contact> GetAllRecords() {   
        List<Contact> ContactList=[Select FirstName,LastName,Account.Name,Email,phone,owner.Name from contact];

        if(!ContactList.isEmpty()){
            return ContactList;
        }
        return null;

    }
}