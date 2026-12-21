# 1. Project Overview

## Winter Crop Shield
**AWS-Powered Winter Crop Protection for Smallholder Farmers**

Winter Crop Shield is a cloud-based agricultural decision-support platform designed to help smallholder farmers prepare for winter-related crop risks, particularly cold waves and winter fog.

The platform combines location-based weather forecasts, crop-specific farm profiles, risk assessment, an AI integration and a farmer-oriented interface to support earlier awareness of potential crop threats.

### Project Links

- **Live Application:** https://winter-crop-shield-git-localization-review-raxxxs-projects.vercel.app/
- **Production API:** https://6z4282584f.execute-api.ap-south-1.amazonaws.com
- **GitHub Repository:** https://github.com/RajChintawar/Winter-Crop-Shield

# 2. Problem Statement and Proposed Solution

## Problem Statement

Smallholder farmers are vulnerable to winter weather conditions such as cold waves, frost and winter fog. These conditions can increase crop stress and create favourable environments for certain crop diseases.

Farmers may not have access to timely, location-specific weather information and actionable guidance to prepare for these conditions.

## Proposed Solution

Winter Crop Shield provides a centralized platform that combines:

- Location-based weather forecasts.
- Crop-specific farm profiles.
- Frost and disease-conducive risk indicators.
- A leaf-image submission workflow with configured AI integration.
- Crop protection action-plan interface.
- Farmer-facing alerts and history interface.

The objective is to improve access to agricultural risk information and support more informed crop protection decisions.

# 3. Key Application Features

### 3.1 Farmer Registration and Farm Setup
- Farmer profile creation.
- Preferred language selection: English, Hindi and Telugu.
- Location and field configuration.
- Crop selection and field-size information.
- Crop growth-stage selection.

### 3.2 Weather Forecasting
- Location-based weather information.
- Hourly forecast retrieval.
- Open-Meteo weather integration.
- Forecast information used by the risk assessment workflow.

### 3.3 Crop Risk Assessment
- Frost-risk estimation.
- Disease-conducive weather-risk estimation.
- Risk classification into LOW, MEDIUM and HIGH levels.
- Farm-specific risk information.

### 3.4 Leaf Image Workflow
- Crop-leaf image upload interface.
- Configured Amazon Bedrock AI integration.
- Intended AI-assisted crop assessment and advisory.

*Note: End-to-end production image analysis is pending final verification.*

### 3.5 Action Plan
- Farmer-facing crop protection action-plan interface.
- Intended recommendations based on crop context and risk information.

*Note: Actual action-plan generation requires final production verification.*

### 3.6 Alerts and History
- Optional farmer consent for risk alerts.
- Alerts and history interface.
- Intended notification workflow for farm-risk updates.

*Note: Actual SMS/email delivery has not yet been verified.*

# 4. Technology Stack and AWS Architecture

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React, Vite | User interface |
| Styling | Tailwind CSS | Responsive UI |
| Backend | Node.js, Express | Application logic and APIs |
| API Management | Amazon API Gateway | HTTP API access |
| Serverless Compute | AWS Lambda | Backend execution |
| Database | Amazon DynamoDB | Structured application data |
| Storage | Amazon S3 | Image and data storage |
| AI Integration | Amazon Bedrock | Configured AI model integration |
| AI Model | Claude Haiku 4.5 | AI capabilities |
| Weather API | Open-Meteo | Weather forecasts |
| Frontend Hosting | Vercel | Production deployment |

### Architecture Overview

1. Farmers interact with the React-based web application.
2. The frontend communicates with backend services through Amazon API Gateway.
3. AWS Lambda processes application requests.
4. DynamoDB stores structured farm and application information.
5. Amazon S3 provides object storage.
6. Open-Meteo supplies weather forecast information.
7. Amazon Bedrock provides the configured AI integration.

### AWS Deployment

- **AWS Region:** ap-south-1 (Mumbai)
- **Compute:** AWS Lambda
- **Database:** Amazon DynamoDB
- **Object Storage:** Amazon S3
- **AI Service:** Amazon Bedrock

# 5. Testing and Verification

The project has undergone local and production testing of its core infrastructure and weather/risk APIs.

### 5.1 Weather API Testing

A production weather endpoint was tested using Pune coordinates:

- Latitude: `18.5204`
- Longitude: `73.8567`
- Weather source: Open-Meteo
- Timezone returned: Asia/Kolkata

**Result:** Successful response with hourly forecast information.

### 5.2 Risk API Testing

A production risk endpoint was tested using a sample farm record.

| Parameter | Test Result |
|---|---|
| Crop | Potato |
| Growth Stage | Flowering |
| Frost Risk | 44 — MEDIUM |
| Disease-Conducive Risk | 83 — HIGH |

**Result:** Successful response containing structured farm-risk indicators.

These values are forecast-based estimates and do not represent confirmed field measurements or disease diagnoses.

### 5.3 Production API Fix

A production issue involving empty GET request bodies being incorrectly parsed as invalid JSON was identified and fixed.

The JSON parser was updated to skip empty Buffer request bodies while preserving the existing request-size protection.

**Result:** The fix was tested locally, deployed to AWS Lambda and the deployment update completed successfully.

### 5.4 Current Verification Status

| Component | Status |
|---|---|
| Frontend deployment | Deployed |
| Weather API | Tested successfully |
| Risk API | Tested successfully |
| AWS infrastructure | Deployed/configured |
| Leaf-image AI inference | Pending end-to-end verification |
| Action-plan generation | Pending verification |
| SMS/email delivery | Pending verification |

### Important Limitations

- Weather-based risk indicators are estimates, not direct field measurements.
- High disease-conducive risk does not confirm crop infection.
- AI image analysis and outbound notification delivery must be verified before being presented as fully operational capabilities.
- The current prototype should not be used as a substitute for professional agricultural diagnosis.


## 6. Production Deployment

**Frontend:** [Winter Crop Shield](https://winter-crop-shield.vercel.app)

**Backend API:** [Amazon API Gateway](https://6z4282584f.execute-api.ap-south-1.amazonaws.com)

**AWS Region:** `ap-south-1`

The frontend is deployed on Vercel, while the backend is deployed using Amazon API Gateway and AWS Lambda.

## 7. Repository Structure

```text
Winter-Crop-Shield/
├── backend/
│   ├── src/
│   ├── lambda.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── README.md
└── package.json
```

## 8. Run Locally

### Prerequisites

- Node.js
- pnpm
- Git

### Frontend Setup

```powershell
cd frontend
pnpm install
pnpm dev
```

### Backend Setup

```powershell
cd backend
pnpm install
```

Configure the backend environment variables using the provided `.env.example` file.

### Frontend Environment Configuration

For connecting the frontend to the deployed backend, configure:

```env
VITE_API_BASE_URL=https://6z4282584f.execute-api.ap-south-1.amazonaws.com
```

## 9. AWS Configuration

The production backend uses an AWS Lambda execution role rather than long-lived AWS access keys in application code.

The configured AWS infrastructure includes:

- Amazon API Gateway
- AWS Lambda
- Amazon DynamoDB
- Amazon S3
- Amazon Bedrock

## 10. Safety and Limitations

- Weather-based risk indicators are estimates, not physical field measurements.
- Cold temperatures and humidity alone do not confirm a crop disease.
- Advisory content should not replace guidance from qualified agricultural experts.
- The application does not prescribe pesticide products or dosages.
- Authentication and resource-level authorization must be strengthened before handling sensitive real-world farmer data at scale.

## 11. Project Information

**Project:** Winter Crop Shield

**Event:** Winter Hacks — Bharat Builds Tour

**Category:** Cold-Wave and Winter Fog Crop Protection for Smallholder Farmers

---

**Winter Crop Shield — Helping farmers prepare for winter crop risks.**