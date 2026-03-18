sap.ui.define([
	"sap/fe/test/JourneyRunner",
	"com/demo/alp/test/integration/pages/BooksAnalyticsList",
	"com/demo/alp/test/integration/pages/BooksAnalyticsObjectPage"
], function(JourneyRunner, BooksAnalyticsList, BooksAnalyticsObjectPage) {
	'use strict';

	var runner = new JourneyRunner({
		launchUrl: sap.ui.require.toUrl('com/demo/alp') + '/test/flp.html#app-preview',
		pages: {
			onTheBooksAnalyticsList: BooksAnalyticsList,
			onTheBooksAnalyticsObjectPage: BooksAnalyticsObjectPage
		},
		async: true
	});

	return runner;
});

