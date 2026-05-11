# Maison E-Commerce: System Diagrams

This document contains several key architectural and behavioral diagrams for the Maison project, formatted in Mermaid. These are standard diagrams expected in academic and professional software project reports.

## 1. Use Case Diagram

This diagram illustrates how different actors (Customers and Administrators) interact with the features of the system.

```mermaid
usecaseDiagram
    actor Customer as "Customer"
    actor Admin as "Administrator"

    package "Maison E-Commerce Platform" {
        usecase UC1 as "Browse Products"
        usecase UC2 as "View Product Details"
        usecase UC3 as "Add to Cart"
        usecase UC4 as "Manage Cart (Update/Remove)"
        usecase UC5 as "Checkout / Order"
        
        usecase UC6 as "Login to Admin Dashboard"
        usecase UC7 as "View All Orders"
        usecase UC8 as "Manage Product Catalog"
    }

    Customer --> UC1
    Customer --> UC2
    Customer --> UC3
    Customer --> UC4
    Customer --> UC5

    Admin --> UC6
    UC6 .-> UC7 : <<includes>>
    UC6 .-> UC8 : <<includes>>
```
*(Note: standard `usecaseDiagram` isn't fully supported by all basic Mermaid renderers yet. If it fails, use the alternative below)*

**Alternative (Flowchart Use Case):**
```mermaid
flowchart LR
    %% Actors
    Cust([Customer])
    Adm([Administrator])

    %% System Boundary
    subgraph Maison E-Commerce System
        direction TB
        B[Browse Products]
        V[View Product Details]
        A[Add to Cart]
        M[Manage Cart]
        C[Checkout]
        
        L[Admin Login]
        O[View Orders]
        P[Manage Products]
    end

    %% Customer Connections
    Cust --> B
    Cust --> V
    Cust --> A
    Cust --> M
    Cust --> C

    %% Admin Connections
    Adm --> L
    L -.->|includes| O
    L -.->|includes| P
```

---

## 2. Entity-Relationship Diagram (ERD)

This diagram shows the database schema and the relationships between tables in the Supabase PostgreSQL database.

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS {
        uuid id PK
        string email
        string full_name
        timestamp created_at
    }
    
    PRODUCTS ||--o{ ORDER_ITEMS : contains
    PRODUCTS {
        int id PK
        string name
        string description
        float price
        string category
        string image_url
        int stock
    }
    
    ORDERS ||--|{ ORDER_ITEMS : includes
    ORDERS {
        int id PK
        uuid user_id FK
        float total_amount
        string status
        timestamp created_at
    }
    
    ORDER_ITEMS {
        int id PK
        int order_id FK
        int product_id FK
        int quantity
        float unit_price
    }
```

---

## 3. Data Flow Diagram (Level 0 / Context Diagram)

This diagram shows the high-level flow of information between external entities and the system.

```mermaid
flowchart TD
    Customer([Customer])
    Admin([Administrator])
    PaymentGate([Payment Gateway])
    
    System((Maison\nE-Commerce\nSystem))
    
    %% Customer Data Flows
    Customer -- "Product Search/Browse Requests" --> System
    System -- "Product Info & Catalog" --> Customer
    Customer -- "Cart Updates & Order Details" --> System
    System -- "Order Confirmation" --> Customer
    
    %% Admin Data Flows
    Admin -- "Product Updates & Settings" --> System
    System -- "Sales Reports & Dashboard" --> Admin
    
    %% Payment Gateway Data Flows
    System -- "Payment Details" --> PaymentGate
    PaymentGate -- "Transaction Status (Success/Fail)" --> System
```

---

## 4. Component Diagram

This diagram breaks down the React frontend into its primary reusable components.

```mermaid
graph TD
    App[App.tsx (Root)]
    
    Context[CartContext Provider]
    Router[React Router]
    
    App --> Context
    Context --> Router
    
    Router --> Pages
    
    subgraph Pages [Page Components]
        Home[Home / Index]
        ProductDetail[Product Detail View]
        CartPage[Cart Page]
        AdminPage[Admin Dashboard]
    end
    
    subgraph Shared [Shared UI Components]
        Nav[Navbar]
        Footer[Footer]
        ProductCard[Product Card]
        CartItem[Cart Item Row]
    end
    
    Home --> Nav
    Home --> ProductCard
    Home --> Footer
    
    ProductDetail --> Nav
    ProductDetail --> Footer
    
    CartPage --> Nav
    CartPage --> CartItem
    CartPage --> Footer
```
