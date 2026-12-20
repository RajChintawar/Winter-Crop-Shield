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