sap.ui.define([
    "sap/ui/test/opaQunit"
], function (opaTest) {
    "use strict";

    var Journey = {
        run: function() {
            QUnit.module("First journey");

            opaTest("Start application", function (Given, When, Then) {
                Given.iStartMyApp();

                Then.onTheZC_PRODUCTGROUPMAPList.iSeeThisPage();

            });


            opaTest("Navigate to ObjectPage", function (Given, When, Then) {
                // Note: this test will fail if the ListReport page doesn't show any data
                
                When.onTheZC_PRODUCTGROUPMAPList.onFilterBar().iExecuteSearch();
                
                Then.onTheZC_PRODUCTGROUPMAPList.onTable().iCheckRows();

                When.onTheZC_PRODUCTGROUPMAPList.onTable().iPressRow(0);
                Then.onTheZC_PRODUCTGROUPMAPObjectPage.iSeeThisPage();

            });

            opaTest("Teardown", function (Given, When, Then) { 
                // Cleanup
                Given.iTearDownMyApp();
            });
        }
    }

    return Journey;
});