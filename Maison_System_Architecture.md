# Maison E-Commerce: System Software Architecture

This document outlines the software architecture of the Maison Luxury E-commerce application. It details the high-level system components, the technologies used, and the flow of data between the frontend user interface and the backend database.

## 1. High-Level Architecture Overview

The Maison E-commerce platform is built using a modern **Client-Server Serverless Architecture**. 
- The **Client (Frontend)** is a Single Page Application (SPA) built with React.
- The **Server/Backend** leverages Supabase as a Backend-as-a-Service (BaaS), eliminating the need for a traditional monolithic server and directly connecting the frontend to a secure PostgreSQL database.

## 2. Architectural Diagram

```mermaid
flowchart TD
    %% Define Actors
    User([End User / Customer])
    Admin([Administrator])

    %% Define System Boundaries
    subgraph ClientSide ["Client Side (Browser)"]
        subgraph ReactApp ["Maison React Application"]
            Router[React Router\n(Navigation)]
            UI[UI Components\n(Pages & Layouts)]
            Context[Global State Management\n(Cart Context)]
            SupabaseClient[Supabase JS Client]
        end
        LocalStorage[(Local Storage\nCart & Session)]
    end

    subgraph ServerSide ["Backend as a Service (Supabase)"]
        API[PostgREST API]
        DB[(PostgreSQL Database)]
    end

    %% Define Interactions
    User -->|Views / Interacts| UI
    Admin -->|Manages Content| UI
    
    UI <--> Router
    UI <--> Context
    Context <-->|Persists Data| LocalStorage
    UI -->|Data Requests| SupabaseClient
    
    SupabaseClient <-->|HTTPS / REST| API
    API <--> DB
```

## 3. Core System Components

### A. Frontend Layer (React / Vite)
- **User Interface (UI):** Built using React functional components. It is responsible for rendering the product catalogs, shopping cart, login screens, and the administrative dashboard.
- **Client-Side Routing:** Utilizes `react-router-dom` to manage navigation between different pages (e.g., `/`, `/cart`, `/product/:id`, `/admin`) without reloading the browser window, ensuring a smooth Single Page Application experience.
- **Global State Management:** Uses React's Context API (`CartProvider`) to maintain a globally accessible shopping cart state. This ensures that any component in the application can read from or add to the shopping cart.

### B. Storage & Persistence
- **Local Storage:** The browser's native `localStorage` API is heavily utilized to persist the user's shopping cart items and the administrator's secure session token. This ensures data is not lost upon page refresh.
- **Cloud Database (Supabase PostgreSQL):** The central repository for all structured data (Products, Orders, Users). It acts as the single source of truth for the application's inventory and transaction history.

### C. Backend & API Layer (Supabase)
- **Supabase Client:** The application uses `@supabase/supabase-js` to securely communicate with the cloud database.
- **PostgREST:** Supabase automatically exposes the PostgreSQL database as a RESTful API. The React frontend queries this API directly using secure environment variables (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`).

## 4. Data Flow

1. **User Interaction:** The user interacts with the React UI (e.g., clicks "Add to Cart").
2. **State Update:** The UI triggers a function in the Global Cart Context.
3. **Local Persistence:** The Context updates the application state and immediately synchronizes the new cart data with the browser's Local Storage.
4. **Database Query:** When viewing products or checking out, the UI calls the Supabase Client.
5. **API Request:** The Supabase Client sends a secure HTTP request to the PostgREST API.
6. **Data Retrieval:** The API fetches or updates data in the PostgreSQL database and returns the response to the frontend to update the display.
