public with sharing class RevenueService {

    public static void generateMonthlyRevenue(Id revenueId, Boolean isUpdate) {
        Revenue__c revenue = [
            select Id, Start_Date__c, End_Date__c, Price__c, Quantity__c 
            FROM Revenue__c 
            WHERE Id = :revenueId 
            LIMIT 1
        ];

        // If same month and year
        if (revenue.Start_Date__c.month() == revenue.End_Date__c.month() &&
            revenue.Start_Date__c.year() == revenue.End_Date__c.year()) {
            return;
        }

        // Generate monthly periods
        Date current = revenue.Start_Date__c;
        Date endDate = revenue.End_Date__c;
        Long totalDays = revenue.Start_Date__c.daysBetween(revenue.End_Date__c) + 1;
        Decimal totalQuantity = revenue.Quantity__c;

        List<Monthly_Revenue__c> newRecords = new List<Monthly_Revenue__c>();
        Map<String, Monthly_Revenue__c> existingRecordsMap = new Map<String, Monthly_Revenue__c>();

        // Load existing children if it's an update
        if (isUpdate) {
            for (Monthly_Revenue__c mr : [
                select Id, Start_Date__c, End_Date__c, Price__c, Quantity__c, Amount__c 
                FROM Monthly_Revenue__c 
                WHERE Revenue__c = :revenue.Id
            ]) {
                String key = mr.Start_Date__c.format() + '-' + mr.End_Date__c.format();
                existingRecordsMap.put(key, mr);
            }
        }

        List<Monthly_Revenue__c> toUpdate = new List<Monthly_Revenue__c>();
        List<Monthly_Revenue__c> toInsert = new List<Monthly_Revenue__c>();

        while (current <= endDate) {
            Date firstDayOfMonth = Date.newInstance(current.year(), current.month(), 1);
            Integer lastDayInt = Date.daysInMonth(current.year(), current.month());
            Date lastDayOfMonth = Date.newInstance(current.year(), current.month(), lastDayInt);

            Date childStart = current;
            Date childEnd = endDate < lastDayOfMonth ? endDate : lastDayOfMonth;

            Long daysInChild = childStart.daysBetween(childEnd) + 1;
            Decimal proportionalQty = ((Decimal)daysInChild / (Decimal)totalDays) * totalQuantity;

            String key = childStart.format() + '-' + childEnd.format();

            if (existingRecordsMap.containsKey(key)) {
                Monthly_Revenue__c existing = existingRecordsMap.get(key);
                existing.Quantity__c = proportionalQty.setScale(2);
                existing.Price__c = revenue.Price__c;
                existing.Amount__c = (revenue.Price__c * existing.Quantity__c).setScale(2);
                toUpdate.add(existing);
                existingRecordsMap.remove(key); 
            } else {
                Monthly_Revenue__c mr = new Monthly_Revenue__c();
                mr.Start_Date__c = childStart;
                mr.End_Date__c = childEnd;
                mr.Price__c = revenue.Price__c;
                mr.Quantity__c = proportionalQty.setScale(2);
                mr.Amount__c = (revenue.Price__c * mr.Quantity__c).setScale(2);
                mr.Revenue__c = revenue.Id;
                toInsert.add(mr);
            }

            current = childEnd.addDays(1);
        }

        List<Monthly_Revenue__c> toDelete = new List<Monthly_Revenue__c>(existingRecordsMap.values());

        if (!toUpdate.isEmpty()) update toUpdate;
        if (!toInsert.isEmpty()) insert toInsert;
        if (!toDelete.isEmpty()) delete toDelete;
    }
}








