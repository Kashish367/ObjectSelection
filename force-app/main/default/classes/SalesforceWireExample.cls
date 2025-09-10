public class SalesforceWireExample {
     @auraEnabled(cacheable =true)
    public static List<Hotel__c> GetRecords(){
       
        List<Hotel__c> GetRecordList = [Select Id,Name from Hotel__c];
        return GetRecordList;
    }
}