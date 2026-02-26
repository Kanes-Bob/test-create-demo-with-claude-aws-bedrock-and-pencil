# Claude on AWS Bedrock — Frontend

A simple React + Vite chat UI that connects directly to Claude models via AWS Bedrock.

## Features

- Streaming responses from Claude
- Switch between Claude models (Haiku, Sonnet)
- Configurable system prompt, temperature, and max tokens
- Dark mode UI
- Stop generation mid-stream

## Setup

### 1. Prerequisites

- An AWS account with access to **Amazon Bedrock**
- Claude models enabled in your AWS region (request access in the Bedrock console)
- AWS IAM credentials with `bedrock:InvokeModel` and `bedrock:InvokeModelWithResponseStream` permissions

### 2. Configure credentials

```bash
cp .env.example .env
```

Edit `.env` and fill in your AWS credentials:

```env
VITE_AWS_REGION=us-east-1
VITE_AWS_ACCESS_KEY_ID=AKIA...
VITE_AWS_SECRET_ACCESS_KEY=...
```

> **Security note:** This project uses credentials directly in the browser for simplicity.
> For production, use a backend proxy or AWS Cognito Identity Pools to avoid exposing credentials.

### 3. Install and run

```bash
npm install
npm run dev
```

Open http://localhost:5173

## IAM Policy

Attach this policy to your IAM user:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "bedrock:InvokeModel",
        "bedrock:InvokeModelWithResponseStream"
      ],
      "Resource": "arn:aws:bedrock:*::foundation-model/anthropic.claude-*"
    }
  ]
}
```

## Project Structure

```
src/
  services/
    bedrock.js          # AWS Bedrock SDK client & API calls
  hooks/
    useChat.js          # Chat state management hook
  components/
    ChatMessage.jsx     # Message bubble & list components
    ChatInput.jsx       # Input textarea with send/stop
    SettingsPanel.jsx   # Model & parameter settings modal
  App.jsx               # Root component
  App.css               # All component styles
  index.css             # Global reset & CSS variables
```
