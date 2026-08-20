# 🚀 SaaS Subscription Management Platform

A full-stack, scalable **SaaS Subscription & Billing Management Platform** built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **PostgreSQL (Prisma ORM)**, and the **Stripe API**.

---

## ✨ Features

### 1. 💳 Subscription Plans & Upgrades (`/plans`)
- **Flexible Billing Cycles**: Toggle between Monthly and Annual billing with automatic 20% discount calculations.
- **Plan Tiers**: Basic ($9/mo), Pro ($29/mo), and Enterprise ($99/mo) plan cards with features comparison.
- **Stripe Checkout Integration**: Seamless upgrade flow powered by Stripe API routes (`/api/stripe/checkout`).

### 2. 📄 Automated Billing & Invoices (`/billing`)
- **Invoice History**: Detailed ledger of past invoices with status badges (`Paid`, `Pending`).
- **PDF Receipt Downloads**: One-click generation and download of invoice receipts.
- **Payment Method Management**: Primary credit card details and Stripe Customer Portal access.
- **Auto-Billing Settings**: Toggles for auto-renewal and automated email receipts.

### 3. 📊 Usage Analytics Dashboard (`/analytics`)
- **Telemetry Metrics**: Real-time tracking of API Requests, Bandwidth Transfer, Database Storage, and Latency.
- **Visual Analytics**: Interactive SVG bar charts showing daily API request volumes.
- **Quota Limit Tracking**: Quota progress bars with warning alerts (e.g. 68.5% quota consumed).
- **Time Range Selector**: View metrics for 7 days, 30 days, or 90 days.

### 4. 🛡️ Role-Based Admin Panel (RBAC) (`/admin`)
- **Role Switching Simulator**: Test permissions across **Super Admin**, **Org Admin**, **Billing Manager**, and **Member** roles.
- **User Management**: Search users, update admin roles, assign plans, and suspend/reactivate accounts.
- **SaaS Business Metrics**: Real-time overview of Monthly Recurring Revenue (MRR), Active Subscriptions, and Churn Rate.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database ORM**: Prisma (PostgreSQL Schema)
- **Payments**: Stripe API SDK

---

## 🚀 How to Run the Program

### Prerequisites
Make sure you have **Node.js (v18 or higher)** installed on your computer.

### Step-by-Step Instructions

1. **Open Terminal / Command Prompt** in the project directory:
   ```bash
   cd saas_simple_html
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Generate Prisma Database Client**:
   ```bash
   npx prisma generate
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open in Browser**:
   Open your browser and navigate to:
   👉 **[http://localhost:3000](http://localhost:3000)**

---

## ⚙️ Environment Variables (Optional for Live Production)

To connect to your live PostgreSQL database and Stripe credentials:

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update the environment variables in `.env`:
   ```env
   # PostgreSQL Connection String
   DATABASE_URL="postgresql://postgres:password@localhost:5432/saas_db?schema=public"

   # Stripe API Keys (https://dashboard.stripe.com/apikeys)
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```

3. Push the database schema to PostgreSQL:
   ```bash
   npx prisma db push
   ```

---

## 📁 Project Structure

```
├── prisma/
│   └── schema.prisma         # PostgreSQL Prisma Database Schema
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main SaaS Dashboard Portal
│   │   ├── plans/page.tsx    # Subscription Plans & Upgrades
│   │   ├── billing/page.tsx  # Invoices & Billing Settings
│   │   ├── analytics/page.tsx# Telemetry & Usage Analytics
│   │   ├── admin/page.tsx    # Role-Based Admin Panel
│   │   └── api/stripe/       # Stripe Checkout & Webhook API Routes
│   ├── components/           # UI Components (Navbar, SubscriptionManager, etc.)
│   └── lib/
│       └── stripe.ts         # Stripe SDK Initialization & Helpers
├── .gitignore                # Git exclusions (ignores node_modules & .next)
├── package.json              # Dependencies & scripts
└── README.md                 # Project documentation
```

---

## 📜 License
This project is open-source and free to customize for your own SaaS products!
