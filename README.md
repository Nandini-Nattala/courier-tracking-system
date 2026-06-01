# SwiftTrack: Enterprise Logistics Management Portal

SwiftTrack is a production-quality, responsive logistics SaaS dashboard built as an enterprise shipment tracking and management solution. It moves far beyond a simple CRUD list by offering high-fidelity graphs, a live timeline package status tracer, full search-by-sort data tables, and unified dark/light visual styling suitable for real company operations.

---

## 🚀 Key Features

1. **Analytical Dashboard Command Center**:
   - Dynamic Recharts statistics (pie chart status distributions, monthly volume bars).
   - Core KPI metrics trackers (Total, Pending, In Transit, Out for Delivery, Delivered) featuring hover elevations and custom gradient layouts.
   - Live recap metrics indicating overall delivery completion ratios.
   
2. **Interactive Shipments Table**:
   - Fast full-text search filtering on Tracking ID, Sender, and Recipient.
   - Status categorization drop-downs with matching color badge themes.
   - Server-side paging, sorting by date/name/ID, and skeleton loading screens.
   - Interactive pop-up dialogs for editing delivery states and confirming package deletion.

3. **Timeline Package Tracer**:
   - Direct search by unique tracking code.
   - Live visual status timeline (Created ➜ Picked Up ➜ In Transit ➜ Out for Delivery ➜ Delivered) featuring Framer Motion state transitions and check indicators.
   - Contextual package metadata summaries including sender/receiver addresses and dispatch logs.

4. **Add Shipment Registration Form**:
   - Automated ID generator widget that creates unique alphanumeric tracking codes.
   - Grid spacing layouts with input icons, labels, validation checks, and error guides.
   - Instant success/warning popup notifications via React Toastify.

5. **Advanced Portal Settings**:
   - Native dark mode switch that updates MUI theme palettes and system scrollbars.
   - Global Error Boundaries to capture and report runtime issues gracefully.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 19 (Vite)
- **UI System**: Material UI v6 & React Icons
- **Animation**: Framer Motion
- **Graphs**: Recharts
- **Networking**: Axios Client Layer
- **Notifications**: React Toastify

### Backend
- **Framework**: Node.js & Express.js
- **ORM**: Sequelize v6
- **Database Engine**: MySQL
- **Tooling**: Nodemon (Hot-reloading)

---

## 📁 Repository Directory Structure

```text
courier_tracking_system/
├── backend/
│   ├── config/
│   │   └── database.js           # Sequelize connection definition
│   ├── controllers/
│   │   └── shipmentController.js  # Core logic for CRUD & analytics
│   ├── middleware/
│   │   └── errorHandler.js        # Global error parser
│   ├── models/
│   │   ├── index.js              # Database model loader
│   │   └── shipment.js           # Sequelize Shipment model definition
│   ├── routes/
│   │   └── shipmentRoutes.js      # Express endpoint router
│   ├── index.js                  # Main server entrypoint
│   ├── seed.js                   # Database sample data population seeder
│   └── schema.sql                # SQL database table create script
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ErrorBoundary.jsx  # Page crash catcher
    │   │   ├── Navbar.jsx         # Header search & theme toggles
    │   │   ├── Sidebar.jsx        # Responsive drawer navigation
    │   │   ├── SkeletonLoader.jsx # Page placeholders
    │   │   └── Timeline.jsx       # Visual package timeline tracer
    │   ├── layouts/
    │   │   └── DashboardLayout.jsx# Global layout chassis
    │   ├── pages/
    │   │   ├── AddShipment.jsx    # Validation registration form
    │   │   ├── Analytics.jsx      # Recharts report sheets
    │   │   ├── Dashboard.jsx      # Main statistics & metrics overview
    │   │   ├── Shipments.jsx      # Sortable grid records table
    │   │   └── TrackPackage.jsx   # Dynamic search timeline tracer
    │   ├── services/
    │   │   └── api.js             # Axios client endpoints mapping
    │   ├── utils/
    │   │   └── theme.js           # Custom MUI Light/Dark themes
    │   ├── App.jsx                # Router & Theme configurations
    │   └── index.css              # Custom font bindings & scrollbars
```

---

## 📡 API Specifications

| Method | Endpoint | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/shipments` | Creates a new shipment | None |
| **GET** | `/api/shipments` | Retrieves all shipments | `page`, `limit`, `search`, `status`, `sort`, `order` |
| **GET** | `/api/shipments/stats/summary` | Aggregates all KPI and charts datasets | None |
| **GET** | `/api/shipments/:trackingId` | Retrieves single shipment by Tracking ID / PK ID | None |
| **PUT** | `/api/shipments/:id` | Modifies the status value of a shipment | None |
| **DELETE** | `/api/shipments/:id` | Drops a shipment record | None |

---

## 🔧 Installation & Setup

For step-by-step instructions on setting up your local environment, creating the MySQL database, seeding records, and running the client-server servers, check out the [INSTALL.md](file:///c:/Users/nandinin/Desktop/courier_tracking_system/INSTALL.md) guide.
