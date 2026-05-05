# BrokerConnect Mini 🚀

**BrokerConnect Mini** is a premium, high-performance administrative portal designed to streamline the workflow between Insurance Brokers and Providers (Insurers/Banks). It features a modern, glassmorphic UI, full bilingual support (English/French), and a robust role-based access control system.

![BrokerConnect Preview](https://img.shields.io/badge/Status-Production--Ready-emerald)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-26A69A?style=for-the-badge&logo=i18next&logoColor=white)

---

## ✨ Key Features

### 🏢 Multi-Role Management
- **Administrator**: Full platform oversight, User Management (CRUD), and read-only access to all case communications.
- **Broker**: Create and manage their own portfolio of cases, upload documents, and communicate with insurers.
- **Insurer/Bank**: Review cases assigned to their company, approve/reject applications, and message brokers.

### 📁 Case Lifecycle & Workflow
- **Creation**: Brokers can initialize cases for various products (Mortgage, Health, Auto, etc.).
- **Draft Mode**: Save progress and upload documents before formal submission.
- **Audit Trail**: Full chronological history of every status change (Draft → Sent → In Review → Approved/Rejected).
- **HDN Standard**: Export and preview case data in the standardized **Insurance Data Network (HDN)** format.

### 💬 Communication Hub
- Real-time conversation view between stakeholders.
- Sender identity with dynamic avatars.
- Read-only monitoring for administrators to ensure compliance.

### 🌍 Global Reach
- **Full i18n Support**: Toggle between English and French instantly across all dashboard elements, including dynamic database values.

---

## 🛠️ Technology Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS (Custom Amber/Slate Design System)
- **Icons**: Lucide React
- **Internationalization**: i18next & react-i18next
- **Date Handling**: date-fns
- **Charts**: Recharts
- **State Management**: Context API & LocalStorage Persistence

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/ilyass-amz/BrokerConnect-Mini-Project.git
   ```
2. Navigate to the project directory:
   ```bash
   cd BrokerConnect-Mini-Project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Default Demo Credentials
- **Admin**: `admin@demo.local` / `Password123!`
- **Broker**: `broker@demo.local` / `Password123!`
- **Insurer**: `insurer@demo.local` / `Password123!`

---

## 📸 Screenshots

*Main Dashboard showcasing the granular status breakdown for brokers.*

---

## 📄 License
This project is licensed under the MIT License.

---

Developed with ❤️ for the Insurance & Fintech Industry.
