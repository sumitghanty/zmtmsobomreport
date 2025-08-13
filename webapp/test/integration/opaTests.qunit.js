sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'com/crescent/app/mtmsobomreport/test/integration/FirstJourney',
		'com/crescent/app/mtmsobomreport/test/integration/pages/ZC_PRODUCTGROUPMAPList',
		'com/crescent/app/mtmsobomreport/test/integration/pages/ZC_PRODUCTGROUPMAPObjectPage'
    ],
    function(JourneyRunner, opaJourney, ZC_PRODUCTGROUPMAPList, ZC_PRODUCTGROUPMAPObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('com/crescent/app/mtmsobomreport') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheZC_PRODUCTGROUPMAPList: ZC_PRODUCTGROUPMAPList,
					onTheZC_PRODUCTGROUPMAPObjectPage: ZC_PRODUCTGROUPMAPObjectPage
                }
            },
            opaJourney.run
        );
    }
);