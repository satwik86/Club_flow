# ClubFlow - Project Specification

## Overview
ClubFlow is a design asset management tool allowing club coordinators to request designs and designers to upload versions for approval.

## Tech Stack
- **Backend Environment**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ORM)
- **Frontend Template Engine**: EJS
- **Styling**: Tailwind CSS (via CDN) for modern, designer-level styling.
- **Architecture**: Server-Side Rendered (SSR) Application (MEN stack)

## Core Roles
1. **Club Coordinator**: Can view the dashboard, request new designs, review submitted design versions, and approve or reject them with feedback.
2. **Designer**: Can view open requests, upload new versions for a request, and respond to feedback.

## Key Features
- **Role-based Authentication**: Secure login and registration with session management.
- **Design Request Management**: Form-driven creation of requests with details like dimensions, description, and deadlines.
- **Version Control Workflow**: Designers can submit multiple iterations (versions) under a single request.
- **Feedback Loop**: Coordinators can mark a specific version as approved or provide comments for revisions.
- **Beautiful UX/UI**: "Designer-level" aesthetics featuring modern layout, cohesive color palettes, smooth hover effects, and responsive design powered by Tailwind CSS.
