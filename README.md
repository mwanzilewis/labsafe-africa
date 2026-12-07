LabSafe Africa

Laboratory Biosafety & Incident Management System

""Live Application" (https://img.shields.io/badge/Live%20Application-Render-green)" (https://labsafe-africa-3.onrender.com/)
""GitHub Repository" (https://img.shields.io/badge/GitHub-Repository-black?logo=github)" (https://github.com/mwanzilewis/labsafe-africa)

Overview

LabSafe Africa is a web-based Laboratory Biosafety and Incident Management System designed to improve laboratory safety, biological hazard monitoring, incident reporting, risk assessment and corrective action tracking.

The platform provides a centralized digital environment for laboratory personnel to report accidents, assess biological hazards, monitor safety incidents and support effective biosafety management.

The project combines biosafety principles with modern software engineering to promote safer laboratory environments, accountability and data-driven decision-making.

Project Objectives

1. Improve laboratory biosafety and biosecurity management.
2. Digitize laboratory accident and incident reporting.
3. Provide structured biological hazard risk assessment.
4. Monitor corrective and preventive actions.
5. Improve laboratory safety monitoring and reporting.
6. Support informed decision-making through digital reporting.

Sustainable Development Goals (SDGs)

The project contributes to the following United Nations Sustainable Development Goals:

- SDG 3: Good Health and Well-being.
- SDG 9: Industry, Innovation and Infrastructure.
- SDG 16: Peace, Justice and Strong Institutions.

 Key Features

1. Dashboard

- Total laboratory incidents.
- System status monitoring.
- Backend connection status.
- Quick navigation to application modules.

2. Incident Reporting

- Report laboratory accidents and biological spills.
- Enter incident title and laboratory location.
- Select incident category.
- Specify incident severity.
- Provide detailed incident descriptions.

3. Incident Management

- View reported laboratory incidents.
- Monitor incident records.
- Track incident information and status.

4. Biosafety Risk Assessment

- Identify laboratory hazards.
- Assess likelihood using a 1–5 scale.
- Assess severity using a 1–5 scale.
- Calculate overall risk scores.
- Record appropriate control measures.

Risk Score = Likelihood × Severity

5. CAPA Management

CAPA stands for Corrective and Preventive Actions.

The module supports tracking:

- Actions required.
- Responsible persons.
- Due dates.
- Action status:
  - Open
  - In Progress
  - Done

6. Reports and Compliance

- Monitor total incidents.
- Track open corrective actions.
- Identify high-risk laboratories.
- Monitor laboratory compliance indicators.

🖥️ Application Screenshots

The following screenshots demonstrate the application's interface and main modules.

Home Dashboard

"LabSafe Africa Dashboard" (docs/screenshots/dashboard.jpg)

Navigation Menu

"Navigation Menu" (docs/screenshots/navigation.jpg)

Incident Reporting

"Incident Reporting" (docs/screenshots/report-incident.jpg)

Incident Management

"Incident Management" (docs/screenshots/incidents.jpg)

Biosafety Risk Assessment

"Risk Assessment" (docs/screenshots/risk-assessment.jpg)

CAPA Management

"CAPA Management" (docs/screenshots/capa.jpg)

Reports and Compliance

"Reports and Compliance" (docs/screenshots/reports.jpg)

🛠️ Technology Stack

Technology| Purpose
React| Frontend development
TypeScript| Programming language
Tailwind CSS| Interface styling
NestJS| Backend development
PostgreSQL| Database management
Prisma ORM| Database interaction
JWT| Authentication
Jest| Unit testing
Supertest| API testing
Git| Version control
GitHub| Source code hosting
Render| Application deployment

The technology list should reflect the actual dependencies and implementation in the repository.

System Architecture

LabSafe Africa follows a client-server architecture.

             LABSAFE AFRICA
                   |
             React Frontend
                   |
                REST API
                   |
             NestJS Backend
                   |
               Prisma ORM
                   |
             PostgreSQL

 Project Structure

labsafe-africa/
│
├── api/
│   ├── src/
│   ├── test/
│   └── package.json
│
├── client/
│   ├── src/
│   └── package.json
│
├── docs/
│   └── screenshots/
│
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md

 Installation and Setup

Prerequisites

Ensure you have installed:

- Node.js
- npm
- Git
- PostgreSQL

1. Clone the Repository

git clone https://github.com/mwanzilewis/labsafe-africa.git

Navigate into the project:

cd labsafe-africa

2. Backend Setup

Navigate to the API directory:

cd api

Install dependencies:

npm install

Configure the ".env" file with your database connection and authentication secrets.

Run database migrations:

npx prisma migrate dev

Start the backend:

npm run start:dev

3. Frontend Setup

Open another Git Bash terminal.

Navigate to the frontend directory:

cd labsafe-africa/client

Install dependencies:

npm install

Start the frontend:

npm run dev

 Advanced Feature: Biosafety Risk Assessment

The risk assessment module provides a structured approach to evaluating laboratory hazards.

It considers:

- Likelihood of exposure.
- Severity of potential harm.
- Overall risk score.
- Appropriate control measures.

The module supports laboratory personnel in identifying and prioritizing potential safety risks.

 Testing

The application is intended to include meaningful testing of critical functionality.

Run unit tests:

npm run test

Run end-to-end tests:

npm run test:e2e

 Live Deployment

Live Application:

https://labsafe-africa-3.onrender.com/

GitHub Repository:

https://github.com/mwanzilewis/labsafe-africa

Deployment Platform: Render.

 Developer

Name: Lewis Mwanzi

Project Name: LabSafe Africa

Project Type: Individual Full-Stack Software Engineering Capstone

Domain: Laboratory Biosafety and Biosecurity

Academic Alignment: SDG 3, SDG 9 and SDG 16.

 Project Status

Development and documentation in progress.

Future improvements may include:

- Enhanced incident analytics.
- Automated safety notifications.
- Downloadable incident reports.
- Improved compliance monitoring.
- Advanced laboratory risk management tools.

 License

This project is developed for academic and educational purposes.

© 2026 LabSafe Africa. All rights reserved.
