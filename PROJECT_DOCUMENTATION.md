# Market Yard Transport Management System

## 1. Project Overview
The **Market Yard Transport Management System** is a comprehensive web-based platform designed to bridge the gap between farmers, agricultural traders, and logistics providers (transporters). The system streamlines the agricultural supply chain by allowing farmers to list their harvested goods, traders to purchase these goods, and transporters to offer logistics solutions for delivering the goods to their final destinations.

## 2. Target Audience & Roles
The system accommodates four primary types of users, each with tailored interfaces and capabilities:

### 🌾 Farmers
* **Goal**: Sell agricultural produce efficiently and arrange transport if necessary.
* **Capabilities**: 
  * Register and manage their profile.
  * Add, update, and list agricultural goods available for sale.
  * View purchase orders placed by Traders.
  * Book transport for shipping their goods (if they handle the shipping).

### 🛒 Traders
* **Goal**: Source agricultural goods from farmers and manage inbound logistics.
* **Capabilities**:
  * Browse available goods listed by farmers.
  * Place "Purchase Orders" for desired goods.
  * Book transport to bring purchased goods from the farm/market yard to their facilities.

### 🚚 Transporters
* **Goal**: Provide logistics services and manage freight bookings.
* **Capabilities**:
  * Register as a verified transport provider.
  * View available transport bookings placed by Farmers or Traders.
  * Accept and manage trips, updating the status of the delivery.

### 👑 System Administrator
* **Goal**: Oversee platform operations, manage users, and resolve disputes.
* **Capabilities**:
  * Dashboard access to view system-wide metrics.
  * Manage users (Farmers, Traders, Transporters).
  * Oversee all goods, orders, and transport bookings to ensure smooth operations.

---

## 3. Core Workflows (How It Works)

### Step 1: User Onboarding & Authentication
* Users access the platform and choose to either **Log In** or **Sign Up**.
* During registration, they select their role (Farmer, Trader, Transporter).
* The system securely stores their credentials and assigns a role-based dashboard upon login.

### Step 2: Goods Listing (The Marketplace)
* **Farmers** log into their dashboard and navigate to the "Goods" section.
* They create new listings by providing details such as crop type, quantity, price, and location.
* These listings become visible in the marketplace for traders to view.

### Step 3: Trading and Purchasing
* **Traders** browse the marketplace, filter available goods, and evaluate listings.
* When a trader decides to buy, they generate a **Purchase Order**.
* The farmer receives this order and can prepare the goods for dispatch.

### Step 4: Transport Booking
* Depending on the trade agreement, either the **Farmer** or the **Trader** initiates a **Transport Booking**.
* They submit a request specifying the pickup location, drop-off location, goods weight/volume, and preferred timeline.

### Step 5: Logistics Execution
* **Transporters** view open transport requests on their dashboard.
* They can accept a booking, thereby committing a truck/vehicle to the job.
* The transporter updates the status of the booking (e.g., "Picked Up", "In Transit", "Delivered"), giving the farmer and trader real-time visibility into the logistics.

---

## 4. Technology Stack
The platform is built using the modern **MERN** stack, ensuring scalability, speed, and real-time capabilities.

* **Frontend (Client Interface)**:
  * **React.js & Vite**: Fast, modern user interfaces.
  * **Material UI (MUI)**: Professional, accessible, and responsive visual components.
  * **Axios**: Secure and efficient communication with the backend.
* **Backend (Application Server)**:
  * **Node.js & Express.js**: High-performance servers capable of handling multiple concurrent requests.
  * **JWT (JSON Web Tokens)**: Secure, encrypted session management to ensure data privacy.
* **Database**:
  * **MongoDB**: A flexible NoSQL database to store complex relationships between users, goods, orders, and bookings.

## 5. Security & Privacy
* **Role-Based Access Control (RBAC)**: Traders cannot edit Farmer listings; Transporters only see logistics data. The backend strictly enforces what data each role can access.
* **Data Encryption**: Passwords are mathematically hashed (using bcrypt) before being saved. Even database administrators cannot see user passwords.
* **Secure API Communication**: All sensitive endpoints are protected by authentication middleware to prevent unauthorized data access.