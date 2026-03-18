sap.ui.define([
	"sap/ui/test/opaQunit",
	"./pages/JourneyRunner"
], function(opaTest, runner) {
	"use strict";

	function journey() {
		QUnit.module("First journey");

		opaTest("Start application", function(Given, When, Then) {
			Given.iStartMyApp();

			Then.onTheBooksAnalyticsList.iSeeThisPage();
			Then.onTheBooksAnalyticsList.onFilterBar().iCheckFilterField("Category1");
			Then.onTheBooksAnalyticsList.onFilterBar().iCheckFilterField("Category2");
			Then.onTheBooksAnalyticsList.onFilterBar().iCheckFilterField("Published At");
			Then.onTheBooksAnalyticsList.onTable().iCheckColumns(6, { "ID": { "header": "ID" }, "title": { "header": "Title" }, "category1": { "header": "Category1" }, "category2": { "header": "Category2" }, "stock": { "header": "Stock" }, "publishedAt": { "header": "Published At" } });

		});


		opaTest("Navigate to ObjectPage", function(Given, When, Then) {
			// Note: this test will fail if the ListReport page doesn't show any data

			When.onTheBooksAnalyticsList.onFilterBar().iExecuteSearch();

			Then.onTheBooksAnalyticsList.onTable().iCheckRows();

			When.onTheBooksAnalyticsList.onTable().iPressRow(0);
			Then.onTheBooksAnalyticsObjectPage.iSeeThisPage();

		});

		opaTest("Teardown", function(Given, When, Then) {
			// Cleanup
			Given.iTearDownMyApp();
		});
	}

	runner.run([journey]);
});