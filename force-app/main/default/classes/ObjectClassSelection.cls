public with sharing class ObjectClassSelection {

    @AuraEnabled(cacheable=true)
    public static List<String> ObjectSelection() {
        List<String> ObjectName = new List<String>();
            Map<String,Schema.SObjectType> AllObjectmap = Schema.getGlobalDescribe();
            for (Schema.SObjectType objType : AllObjectMap.values()) {
                Schema.DescribeSObjectResult describeResult = objType.getDescribe();
                ObjectName.add(describeResult.getName());
            }
            ObjectName.sort();
        return ObjectName;
    }

    @AuraEnabled(cacheable=true)
    public static List<Map<String, String>> GetAllFields(String ObjName) {
        List<Map<String, String>> fieldList = new List<Map<String, String>>();
        try {
            Schema.SObjectType sObjectType = Schema.getGlobalDescribe().get(ObjName);
            // if (sObjectType != null) {
                Map<String, Schema.SObjectField> fieldMap = sObjectType.getDescribe().fields.getMap();
                for (String fieldName : fieldMap.keySet()) {
                    Map<String, String> fields = new Map<String, String>();
                    Schema.DescribeFieldResult describeField = fieldMap.get(fieldName).getDescribe();
                    if (describeField.isAccessible()) {
                        Boolean editable = describeField.isUpdateable();
                        String permission = editable ? 'true' : 'false';
                        fields.put('label', describeField.getLabel());
                        fields.put('value', describeField.getName());
                        fields.put('updateable', permission);
                        fieldList.add(fields);
                    // }
                }
            }
        } catch (Exception e) {
            System.debug('Error in GetAllFields: ' + e.getMessage());
        }
        return fieldList;
    }

    @AuraEnabled
    public static List<SObject> GetAllRecords(String ObjName, List<String> Fields) {
        List<SObject> Records = new List<SObject>();
        try {
            if (String.isBlank(ObjName) || Fields.isEmpty()) {
                return Records;
            }
            String query = 'Select ' + String.join(Fields, ',') + ' from ' + ObjName;
            Records = Database.query(query);
        } catch (Exception e) {
            System.debug('Error in GetAllRecords: ' + e.getMessage());
        }
        return Records;
    }

    @AuraEnabled
        public static string updateRecords(List<SObject> LIstOfRecords){
            System.debug('list:'+LIstOfRecords);
            Database.saveResult[] result= Database.update(LIstOfRecords,false);
            List<String> errorList = new List<String>();
            for(Database.saveResult sr: result){
                if(!sr.IsSuccess()){
                    errorList.add(sr.getId() +' '+sr.getErrors());
                }
            }
            if(!errorList.isEmpty()){
                // return errorList.toString();
                return 'Error Updating Records';
            }
            return 'success';
        }
}
