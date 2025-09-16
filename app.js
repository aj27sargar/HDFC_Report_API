const express = require("express");
const cors = require("cors"); // ✅ Import cors
const app = express();
const port = process.env.PORT || 3000; // ✅ Render gives its own port

// ✅ Enable CORS for all origins (you can restrict later)
app.use(cors());

// Your JSON data
const reportData = {
  reportTitle: "Amukha Entity Risk Assessment Report",
  entityName: "SILICONE INTERNATIONAL PRODUCTS",
  riskAssessment: {
    riskScore: 91.25,
    riskScoreRange: "High 0 to Healthy 100",
    riskGrade: "Healthy"
  },
  workforce: {
    employeeHeadcount: {
      count: 53,
      month: "Jul-25",
      yoyChange: "Up 6%"
    },
    averageEstimatedSalaryPerEmployee: "Rs 34,375 per month",
    averageProvidentFundPayment: {
      amount: "Rs 3,300",
      month: "Jul-25",
      yoyChange: "Up 2%"
    }
  },
  criticalAlertsAndInsights: [
    "Established partnership firm with over 20 years of track record",
    "Ontime statutory compliance",
    "Clean legal/regulatory profile",
    "Moderate digital presence"
  ],
  entityInformation: {
    score: "5/5",
    entityProfile:
      "Silicone International Products is a partnership firm engaged in the supply of silicone fluid, silicone resin, silicone prosthesis, and related products. The firm operates its facility in Khalapur, Raigad, near Mumbai. Bharat Randive serves as one of its partners.",
    constitutionType: "Partnership Firm",
    dateOfIncorporation: "16-Aug-2002",
    dateOfCommencement: "18-Jul-2003",
    vintage: "Established Entity (20-years to 50-years)",
    natureOfBusiness: "Manufacturer",
    industry: "Chemicals",
    enterpriseType: "Small",
    dateOfGSTRegistration: "1-Jul-2017",
    dateOfEPFORegistration: "16-Aug-2002",
    udyamRegistrationNumber: "UDYAM-MH-27-0002868",
    leiNumber: "98450097B1O7C3A6AA94",
    leiStatus: "Active",
    websiteOrContact: "NA",
    ownershipAndManagement: "Bharat Randive"
  },
  addressCheck: {
    score: "5/5",
    addressQuality: "Satisfactory",
    registeredAddress:
      "Survay No. 34/5-A2 & B2, 36/2-B2,34/1,2,3,4-B2,35/1,35/2, Village Dahivali, Pali Phata, Khopoli Pen Road, Khalapur, Raigad-410203",
    gstRegistrationAddress:
      "Kopoli Pen road, Survey No 34/35/36 A-2 And B-2, Village Dahivali, Pali Phata, Khopoli Tal - Khalapur, Raigad, Maharashtra, 410203",
    epfoRegistrationAddress:
      "Khopoli Pen Road Pali Phates Village Dahivili Tal-Khalapur, Raigarh, 410202",
    googleMapStatus: "Identified and Matched"
  },
  keyIndividuals: {
    score: "5/5",
    backgroundChecksWeb: "No red flag",
    reputationChecksWeb: "No red flag"
  },
  digitalFootprint: {
    score: "3/5",
    presenceOnEcomB2BPlatforms: "Yes",
    digitalPresenceAge: "> 10-years",
    customerReviewsRatings: "NA",
    websiteQualityActivity: "NA",
    otherOnlineMentions: "NA"
  },
  financials: {
    score: "3.5/5",
    itrFinancialStatements: "NA",
    gstTurnoverRange: "Rs 25 crores to Rs 100 crores",
    externalCreditRatings: "NA"
  },
  complianceAndStatutoryFilings: {
    score: "5/5",
    gstins: {
      active: 12,
      inactive: 1
    },
    gstFilings: "Compliant",
    gstFilingDelay: "No Delays in Past 12-months",
    establishmentIds: {
      active: 12,
      inactive: 1
    },
    epfoFilings: "Compliant",
    epfoFilingDelay: "No Delays in Past 12-months"
  },
  legalAndRegulatoryRisk: {
    score: "5/5",
    courtCases: "NA",
    criminalCivilCases: "NA",
    regulatoryBlacklistsSanctions: "NA",
    fraudNegativeMediaMentions: "NA"
  },
  relatedPartiesAndNetworkRisk: {
    score: "5/5",
    potentiallyConnectedEntities:
      "The name of partner Bharat Randive has been matched as a director of the struck-off company Medimatrix Pharma Solutions Pvt Ltd. This match is based solely on the first and last name, and may not be conclusive, as it is not validated against a unique identifier such as PAN.",
    commonAddressRisk: "NA",
    familyGroupEntityMapping: "NA"
  }
};

// Root route
app.get("/", (req, res) => {
  res.json(reportData);
});

// Endpoint to serve the JSON
app.get("/report", (req, res) => {
  res.json(reportData);
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
