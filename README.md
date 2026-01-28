# Enterprise Multi-Tenant Twitter-Like Backend (Node.js + TypeScript)

This project implements a **multi-tenant backend service** for an enterprise Twitter-like application.  
A single backend serves multiple companies (tenants) with **strict data isolation** and **department-based access control**.

---

## 📌 Problem Statement

- One backend supports **multiple companies**
- Users can post short messages (“tweets”)
- Tweets are visible **only within the same company**
- Visibility can be restricted by **departments and sub-departments**
- Departments form a **hierarchical structure**
- No frontend required

---

## 🧱 Tech Stack

- **Node.js**
- **TypeScript**
- **Express.js**
- **MongoDB**
- **Mongoose ORM**
- Authentication mocked via request headers

---

## 🏢 Multi-Tenant Architecture

### Tenant Isolation
- Every request includes a `companyId`
- Every entity (User, Department, Tweet) stores `companyId`
- All database queries are scoped by `companyId`

```text
Rule: No read/write operation is allowed without companyId filtering
