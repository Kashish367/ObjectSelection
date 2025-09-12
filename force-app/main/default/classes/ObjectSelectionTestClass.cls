@isTest
public class ObjectSelectionTestClass {

    @testSetup
    static void setupData() {
        List<Account> accList = new List<Account>();
        for (Integer i = 0; i < 5; i++) {
            accList.add(new Account(Name = 'Test Account ' + i));
        }
        insert accList;
    }

    @isTest
    static void testObjectSelection() {
        Test.startTest();
        List<String> objects = ObjectClassSelection.ObjectSelection();
        Test.stopTest();

        System.assertNotEquals(0, objects.size(), 'Object list should not be empty');
        System.assert(objects.contains('Account'), 'Account should be in object list');
    }

    @isTest
    static void testGetAllFieldsValidObject() {
        Test.startTest();
        List<Map<String, String>> fields = ObjectClassSelection.GetAllFields('Account');
        Test.stopTest();

        System.assertNotEquals(0, fields.size(), 'Fields list should not be empty');
    }

    @isTest
    static void testGetAllFieldsInvalidObject() {
        Test.startTest();
        List<Map<String, String>> fields = ObjectClassSelection.GetAllFields('InvalidObject');
        Test.stopTest();

        System.assertEquals(0, fields.size(), 'Invalid object should return empty fields');
    }

    @isTest
    static void testGetAllFieldsNullInputCoversCatch() {
        Test.startTest();
            List<Map<String, String>> fields = ObjectClassSelection.GetAllFields(null);
            System.assertEquals(0, fields.size(), 'Null input should return empty fields and hit catch');
        Test.stopTest();
    }

    @isTest
    static void testGetAllRecordsValid() {
        List<String> fields = new List<String>{ 'Id', 'Name' };

        Test.startTest();
        List<SObject> records = ObjectClassSelection.GetAllRecords('Account', fields);
        Test.stopTest();

        System.assertNotEquals(0, records.size(), 'Should return account records');
    }

    @isTest
    static void testGetAllRecordsEmptyParams() {
        Test.startTest();
        List<SObject> records = ObjectClassSelection.GetAllRecords('', new List<String>{});
        Test.stopTest();

        System.assertEquals(0, records.size(), 'Empty params should return no records');
    }

    @isTest
    static void testGetAllRecordsCatchBlock() {
        List<String> fields = new List<String>{ 'Id', 'NonExistentField' };

        Test.startTest();
        List<SObject> records = ObjectClassSelection.GetAllRecords('Account', fields);
        Test.stopTest();

        System.assertEquals(0, records.size(), 'Invalid field should hit catch and return empty');
    }

    @isTest
    static void testUpdateRecordsSuccess() {
        Account acc = [SELECT Id, Name FROM Account LIMIT 1];
        acc.Name = 'Updated Test Account';

        Test.startTest();
        String result = ObjectClassSelection.updateRecords(new List<SObject>{acc});
        Test.stopTest();

        System.assertEquals('success', result, 'Update should return success');
    }
    
    @isTest
    static void testUpdateRecordsNegativeTest() {
        Account acc = [SELECT Id, Name FROM Account LIMIT 1];
        acc.Name = '';

        Test.startTest();
        String result = ObjectClassSelection.updateRecords(new List<SObject>{acc});
        Test.stopTest();

        System.assertEquals('Error Updating Records', result, 'Update should not happen');
    }
}