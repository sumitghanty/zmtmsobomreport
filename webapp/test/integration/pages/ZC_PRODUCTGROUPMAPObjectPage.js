sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.crescent.app.mtmsobomreport',
            componentId: 'ZC_PRODUCTGROUPMAPObjectPage',
            contextPath: '/ZC_PRODUCTGROUPMAP'
        },
        CustomPageDefinitions
    );
});