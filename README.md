# 🔔 Notifications — Remote Application (Telemetry)

The **Notifications** microfrontend is part of the **Telemetry** application group.  
It is built with [React](https://react.dev/) and [Rsbuild](https://modernjs.dev/rsbuild) using [Module Federation](https://module-federation.io/).

This module integrates into the **Chrome Host application** and provides UI and functionality for managing notifications across services.

---

## 🚀 Overview

The **Notifications App** provides user-facing functionality for viewing and managing notifications across telemetry services for the currently selected account and location.  
It consumes shared components, hooks, and utilities exposed by the **Chrome Host Application**.

### 🔧 Features
- 🔔 **Notifications Management** — view notifications across all telemetry services
- 📅 **30-Day Retention** — notifications are stored and displayed for 30 days
- 🔍 **Filtering & Search** — filter notifications by service and search by keyword
- ✅ **Mark as Read** — mark individual or multiple notifications as read
- 🗑️ **Delete Notifications** — delete individual or multiple notifications
- 📊 **Sorting** — sort notifications by various columns
- 📈 **Pagination** — navigate through large lists of notifications
- 🔗 **Service Filtering** — filter notifications by specific telemetry services
- 🔗 **Shared UI and logic** imported from the Host app
- 🧩 **Microfrontend integration** using Module Federation

---

## 🧱 Tech Stack

| Category | Technology |
|-----------|-------------|
| Framework | [React 18+](https://react.dev/) |
| Bundler | [Rsbuild](https://modernjs.dev/rsbuild) |
| Microfrontends | [Module Federation](https://module-federation.io/) |
| UI Library | [shadcn/ui](https://ui.shadcn.com/) *(imported from Host)* |
| Forms | [react-hook-form](https://react-hook-form.com/) *(via Host hooks)* |
| Validation | [Zod](https://zod.dev/) *(via Host hooks)* |
| Data Fetching | [TanStack Query](https://tanstack.com/query/latest) *(via Host hooks)* |
| Global State | [Redux](https://redux.js.org/) *(via Host store)* |

---

## ⚠️ Important Note

> **This remote application cannot run independently.**  
> It must always be loaded and executed within the **Chrome Host application** context.  
> The Host provides authentication, global routing, shared UI components, and state management — all of which are required for Notifications to function properly.

---

## ⚙️ Installation & Local Development

### 1. Clone the repository

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

The app will be available at:
http://localhost:8047
