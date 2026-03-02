# **App Name**: QSR Compass

## Core Features:

- Role-Based Authentication & Authorization: Secure login system with distinct dashboards and data access rules for Super Admins and Franchise Owners.
- Admin Dashboard Analytics: Provides Super Admins with an overview of aggregated KPIs, store comparisons, and a detailed performance table across all franchises.
- Franchise Owner Dashboard: Displays specific performance metrics, revenue trends, order analysis, and health score exclusively for the owner's assigned store.
- AI-Powered Action Center (Admin): A tool that processes multi-store performance data to identify key insights and generate actionable, priority-labeled recommendations for Super Admins.
- AI Review Summary & Insights (Franchise): A tool that analyzes customer reviews, breaks down sentiment, highlights common complaints and praises, and provides an AI-generated summary for franchise owners.
- Store Health Scoring System: Calculates and displays a dynamic performance score (0-100) based on various metrics, with clear visual indicators (green, yellow, red) for store status.
- Multi-Tenant Data Management: Firestore-based data architecture ensuring secure data isolation and storage of store, order, review, metrics, and insight collections for all tenants.

## Style Guidelines:

- Color Anchor: Professionalism, Data-Driven Insights, Growth. A light color scheme is selected.
- Primary color: A modern and professional blue (#2E8BC0), reflecting trustworthiness and clarity, contrasting effectively with a light background.
- Background color: A very subtle cool gray with a hint of blue (#F2F6F8), ensuring a clean, uncluttered, white-dominated aesthetic.
- Accent color: A deep, sophisticated teal (#0A7D7D), used sparingly to draw attention to key actions, highlights, and growth indicators.
- Body and headline font: 'Inter' (sans-serif) for its clean, modern, and highly legible appearance, suitable for professional SaaS dashboards and data display.
- Utilize a consistent set of minimal, outline-style icons to complement the clean UI and enhance usability without adding visual clutter.
- Implement a minimal, card-based layout with soft rounded borders and subtle shadows to separate sections clearly, maintaining a white background for data clarity. Large, readable numbers are paramount for key performance indicators.
- Subtle loading skeletons, elegant empty state, and clear error state UIs to guide users; toast messages and notification alerts with smooth transitions for critical feedback.