# MAISON LUXURY E-COMMERCE: MERMAID DIAGRAMS

This document contains the Mermaid diagrams for the Maison Luxury E-commerce project. These diagrams visualize the system architecture, data flows, and database relationships.

---

## **1. System Architecture Diagram (Three-Tier)**
The following diagram illustrates the decoupled architecture of the Maison platform, showing the flow from the user interface down to the local data storage.

```mermaid
graph TD
    subgraph "Presentation Tier (Client)"
        UI[React 19 Frontend]
        Pages[Pages: Home, Cart, Detail]
        Comp[Components: Navbar, Hero, Cards]
    end

    subgraph "Logic Tier (Middleware)"
        Router[React Router Dom v7]
        Hooks[Custom Hooks: useCart, useReveal]
        Context[React Context API]
    end

    subgraph "Data Tier (Storage)"
        JSON[Product JSON Manifest]
        Local[Browser LocalStorage]
        Session[Browser SessionStorage]
    end

    UI --> Router
    Router --> Hooks
    Hooks --> Context
    Context --> JSON
    Context --> Local
```

---

## **2. Data Flow Diagrams (DFD)**

### **Level 0: Context Diagram**
The Context Diagram represents the highest-level view of the system, showing how external entities (Users and Admins) interact with the Maison platform.

```mermaid
graph LR
    User((User / Customer)) -- "1. Browse Products" --> System[Maison E-commerce System]
    User -- "2. Add to Cart" --> System
    User -- "3. Login Credentials" --> System
    
    System -- "4. Product Details" --> User
    System -- "5. Cart Confirmation" --> User
    System -- "6. Auth Token" --> User

    Admin((Store Admin)) -- "7. Update Inventory" --> System
    System -- "8. Sales Reports" --> Admin
```

---

### **Level 1: Admin Side (Store Management)**
This diagram breaks down the administrative processes required to manage products and monitor store performance.

```mermaid
graph TD
    A((Admin)) -- "Login" --> P1[1.0 Authenticate Admin]
    P1 --> D1[(User DB)]
    
    A -- "Product Data" --> P2[2.0 Manage Inventory]
    P2 <--> D2[(Product DB)]
    
    A -- "Request Reports" --> P3[3.0 Generate Analytics]
    P3 <--> D3[(Order DB)]
    P3 --> A
```

---

### **Level 1: Customer Side (Registered User)**
This diagram illustrates the lifecycle of a registered customer’s interaction with their profile and shopping history.

```mermaid
graph TD
    C((Customer)) -- "Credentials" --> P1[1.0 User Login]
    P1 --> D1[(User DB)]
    
    C -- "Select Items" --> P2[2.0 Manage Wishlist]
    P2 <--> D2[(Wishlist DB)]
    
    C -- "Update Details" --> P3[3.0 Manage Profile]
    P3 <--> D1
    
    C -- "View History" --> P4[4.0 Track Orders]
    P4 <--> D3[(Order DB)]
```

---

### **Level 1: Guest Side (Visitor)**
This diagram focuses on the unauthenticated user journey, emphasizing the browsing and session-cart logic.

```mermaid
graph TD
    G((Guest)) -- "Browse" --> P1[1.0 Catalog Filtering]
    P1 <--> D1[(Product DB)]
    
    G -- "Select Item" --> P2[2.0 View Product Detail]
    P2 <--> D1
    
    G -- "Click Add" --> P3[3.0 Guest Cart Sync]
    P3 <--> D2[(Session Cart)]
```

---

## **3. Entity-Relationship Diagram (ERD)**
The ERD defines the data entities and their logical relationships within the Maison ecosystem.

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--|| CART : owns
    CART ||--o{ CART_ITEM : contains
    PRODUCT ||--o{ CART_ITEM : "included in"
    PRODUCT ||--o{ ORDER_ITEM : "included in"
    ORDER ||--|{ ORDER_ITEM : contains
    CATEGORY ||--|{ PRODUCT : classifies

    USER {
        int id PK
        string email
        string password_hash
        string full_name
    }

    PRODUCT {
        int id PK
        string name
        float price
        int category_id FK
        string img_url
        string tag
    }

    CATEGORY {
        int id PK
        string name
        string slug
    }

    ORDER {
        int id PK
        int user_id FK
        float total_price
        datetime created_at
    }
```

---

### **3.1 Classic Chen's Notation ER Diagram**
This alternative visualization uses Chen's notation (Rectangles for Entities, Ovals for Attributes, Diamonds for Relationships), which is commonly used in academic documentation.

```mermaid
graph TD
    %% Entities (Rectangles)
    E_USER[User]
    E_PRODUCT[Product]
    E_CATEGORY[Category]
    E_ORDER[Order]
    E_CART[Cart]

    %% Relationships (Diamonds)
    E_USER ---|1| R_PLACES{Places} ---|N| E_ORDER
    E_USER ---|1| R_OWNS{Owns} ---|1| E_CART
    E_CATEGORY ---|1| R_CLASSIFIES{Classifies} ---|N| E_PRODUCT
    E_CART ---|M| R_CONTAINS{Contains} ---|N| E_PRODUCT
    E_ORDER ---|M| R_INCLUDES{Includes} ---|N| E_PRODUCT

    %% User Attributes (Ovals)
    E_USER --- A_U_ID([<u>id</u>])
    E_USER --- A_U_EMAIL([email])
    E_USER --- A_U_PASS([password_hash])
    E_USER --- A_U_NAME([full_name])

    %% Product Attributes (Ovals)
    E_PRODUCT --- A_P_ID([<u>id</u>])
    E_PRODUCT --- A_P_NAME([name])
    E_PRODUCT --- A_P_PRICE([price])
    E_PRODUCT --- A_P_CAT([category_id])
    E_PRODUCT --- A_P_IMG([img_url])

    %% Category Attributes (Ovals)
    E_CATEGORY --- A_C_ID([<u>id</u>])
    E_CATEGORY --- A_C_NAME([name])
    E_CATEGORY --- A_C_SLUG([slug])

    %% Order Attributes (Ovals)
    E_ORDER --- A_O_ID([<u>id</u>])
    E_ORDER --- A_O_USER([user_id])
    E_ORDER --- A_O_TOTAL([total_price])
    E_ORDER --- A_O_DATE([created_at])

    %% Styling to match classic ERD
    classDef entity fill:#ffffff,stroke:#000000,stroke-width:2px;
    classDef attribute fill:#ffffff,stroke:#000000,stroke-width:1px;
    classDef relationship fill:#ffffff,stroke:#000000,stroke-width:1px;

    class E_USER,E_PRODUCT,E_CATEGORY,E_ORDER,E_CART entity;
    class A_U_ID,A_U_EMAIL,A_U_PASS,A_U_NAME,A_P_ID,A_P_NAME,A_P_PRICE,A_P_CAT,A_P_IMG,A_C_ID,A_C_NAME,A_C_SLUG,A_O_ID,A_O_USER,A_O_TOTAL,A_O_DATE attribute;
    class R_PLACES,R_OWNS,R_CLASSIFIES,R_CONTAINS,R_INCLUDES relationship;
```

---

## **4. System Design Implementation**

### **3.4.2 Sequence Diagram: Add to Bag Process**
This diagram illustrates the step-by-step logic when a user selects a luxury item and adds it to their persistent shopping bag.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as ProductCard/Detail
    participant C as Cart Context
    participant L as LocalStorage
    participant T as Toast (Sonner)

    U->>UI: Click "Quick Add" / "Add to Bag"
    UI->>C: addItemToCart(product, quantity)
    C->>L: Sync State to LocalStorage
    L-->>C: Persistence Confirmed
    C-->>UI: Update Cart Badge Count
    UI->>T: toast.success("Added to Bag")
    T-->>U: Show Visual Feedback
```

