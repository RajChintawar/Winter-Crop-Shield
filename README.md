# Winter Crop Shield

An AWS-powered winter crop protection platform designed to help smallholder farmers in India respond to cold waves, frost, and winter fog.

**Built for Winter Hacks — Bharat Builds Tour, Event 03 (December 17–20, 2026).**

## 1. Problem Statement

Cold waves, low temperatures, and winter fog can threaten crop health and productivity. Smallholder farmers need accessible weather information, early risk awareness, and practical guidance to respond to changing conditions.

## 2. Our Solution

Winter Crop Shield combines hyper-local weather forecasts, crop risk estimation, and farmer-oriented advisory workflows in a web application.

## 3. Key Features

- Farmer registration and farm profile management.
- Dashboard displaying weather information and crop risk estimates.
- Separate frost and disease-conducive risk indicators.
- Hourly weather forecast visualization.
- Crop advisory workflow with multilingual guidance.
- Leaf-photo upload workflow for assisted crop assessment.
- Alert history and test-alert actions.

**Important:** Risk estimates are advisory indicators, not confirmed diagnoses or physical field measurements.

## 4. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express |
| API hosting | Amazon API Gateway, AWS Lambda |
| Database | Amazon DynamoDB |
| Image storage | Amazon S3 |
| AI integration | Amazon Bedrock, Claude Haiku 4.5 |
| Weather data | Open-Meteo |
| Frontend hosting | Vercel |

## 5. System Architecture

1. Farmers interact with the React frontend hosted on Vercel.
2. Frontend requests are sent to the backend through Amazon API Gateway.
3. AWS Lambda executes the Node.js and Express backend.
4. Open-Meteo supplies hourly weather forecast data.
5. DynamoDB stores application records.
6. Amazon S3 is configured for image storage.
7. Amazon Bedrock provides the configured AI inference capability.

## 6. Production Deployment

**Frontend:** https://winter-crop-shield.vercel.app

**Backend API:** https://6z4282584f.execute-api.ap-south-1.amazonaws.com

**AWS Region:** `ap-south-1`

The frontend is deployed on Vercel, and the backend is deployed using Amazon API Gateway and AWS Lambda.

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


## 8. Run locally


### Prerequisites
- Node.js
- pnpm
- Git

### Frontend
```powershell
cd frontend
pnpm install
pnpm dev

### Backend
cd backend
pnpm install


### Frontend Deployment Configure
VITE_API_BASE_URL=https://6z4282584f.execute-api.ap-south-1.amazonaws.com

## 9. AWS Configuration
The production backend uses an AWS Lambda execution role rather than long-lived AWS access keys in application code.

Configured infrastructure includes:
- Amazon API Gateway
- AWS Lambda
- Amazon DynamoDB
- Amazon S3
- Amazon Bedrock
10. Safety and Limitations
- Weather-based risk indicators are estimates, not physical field measurements.
- Cold temperatures and humidity alone do not confirm a crop disease.
- Advisory content should not replace guidance from qualified agricultural experts.
- The application does not prescribe pesticide products or dosages.
- Authentication and resource-level authorization must be strengthened before handling sensitive real-world farmer data at scale.
11. Project Information
Project: Winter Crop Shield
Event: Winter Hacks — Bharat Builds Tour
Category: Cold-Wave and Winter Fog Crop Protection for Smallholder Farmers

Winter Crop Shield — Helping farmers prepare for winter crop risks.

```powershell
