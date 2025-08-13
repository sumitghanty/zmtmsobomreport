sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.crescent.app.mtmsobomreport',
            componentId: 'ZC_PRODUCTGROUPMAPList',
            contextPath: '/ZC_PRODUCTGROUPMAP'
        },
        CustomPageDefinitions
    );
});