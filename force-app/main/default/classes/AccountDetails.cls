public class AccountDetails {

    @AuraEnabled(cacheable=true)
    public static List<Account> AccountList(){
        List<Account>AccountList=[Select Id,Name,phone,website from Account limit 10];
        
        if(!AccountList.isEmpty()){
            return AccountList;
        }
        return null;
    }
        
        @auraEnabled
         public static String UpdateRecords(Object ListofRecord){
            List<Account> AccountUpdateList = (List<Account>) JSON.deserialize(
            JSON.serialize(ListofRecord),List<Account>.class);
            
            if(!AccountUpdateList.isEmpty()){
                update AccountUpdateList;
                return 'Success';
            }
            return 'failed'; 
    
 /*   public static String UpdateRecords(List<Account> ListofRecord) {
    if (ListofRecord != null && !ListofRecord.isEmpty()) {
        update ListofRecord;
        return 'Success';
    }
    return 'Failed';
} */

            
         }          
            
        }