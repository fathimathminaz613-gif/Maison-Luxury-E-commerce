# Maison Luxury E-commerce: Content Flow Diagram

This diagram illustrates the flow of content and the user journey through the Maison platform, highlighting the discovery, selection, and action phases.

```mermaid
graph TD
    %% Entry Points
    Entry((User Entry)) --> Home[Home Page / Digital Flagship]

    %% Home Page Content Blocks
    subgraph "Home Page (Index.tsx)"
        Hero[Hero Section: Brand Identity & Parallax]
        Announcement[Announcement Bar: Promotions]
        FeatProd[Featured Products: Most Loved Pieces]
        Cats[Categories: Collections Discovery]
        Story[Brand Story: Editorial Content]
        Testimonials[Testimonials: Social Proof]
        Newsletter[Newsletter: Retention Capture]
    end

    %% Content Interactions
    Home --> |Scroll/Explore| FeatProd
    Home --> |Select Collection| Cats
    
    %% Filtering Logic
    FeatProd --> |Filter: All/Clothing/Jewelry/Accessories| FilterLogic{Category Filtering}
    FilterLogic --> |Update View| FeatProd

    %% Discovery to Detail
    FeatProd --> |Click Product| ProdDetail[Product Detail Page]
    Cats --> |Select Category| FeatProd
    
    %% Product Detail Content
    subgraph "Product Detail Page (ProductDetail.tsx)"
        ProdImg[High-Res Imagery Gallery]
        ProdInfo[Product Specs: Price, Name, Category]
        ProdDesc[Detailed Narrative Description]
        ProdActions[Actions: Size Selection, Add to Bag]
    end

    %% Action & Conversion
    ProdDetail --> |Add to Bag| CartLogic{Cart Management}
    FeatProd --> |Quick Add| CartLogic
    
    CartLogic --> |Success Feedback| Toast[Sonner Notifications]
    CartLogic --> |Update State| CartPage[Cart Page / Shopping Bag]
    
    %% Cart Page Content
    subgraph "Cart Page (Cart.tsx)"
        CartItems[Itemized List & Quantities]
        Summary[Financial Summary: Subtotal, Tax]
        Checkout[Checkout CTA]
    end

    %% Support Flows
    Home --> |Header Link| Login[Login/Auth Page]
    Login --> |Authenticate| UserProfile[Personalized Experience]

    %% Styling Note
    classDef page fill:#f9f9f9,stroke:#333,stroke-width:2px;
    classDef logic fill:#fff5e6,stroke:#d4af37,stroke-width:2px;
    classDef action fill:#000,color:#fff,stroke-width:1px;
    
    class Home,ProdDetail,CartPage,Login page;
    class FilterLogic,CartLogic logic;
    class Checkout,ProdActions action;
```

## **Content Flow Breakdown**

### **1. Discovery Phase (Home Page)**
*   **Hero Section**: Sets the visual tone (Editorial Minimalism).
*   **Featured Products**: Dynamically filtered content allowing users to browse "Most Loved Pieces" without page reloads.
*   **Categories**: Visual entry points into specific product lines (Clothing, Jewelry, Accessories).
*   **Brand Story**: Non-transactional content designed to build brand prestige and emotional connection.

### **2. Selection Phase (Product Detail)**
*   **Narrative Storytelling**: Each product is presented with high-resolution imagery and detailed descriptions.
*   **State Persistence**: User selections (size, quantity) are managed via local state before moving to the global cart.

### **3. Action Phase (Cart & Checkout)**
*   **Feedback Loop**: Immediate visual confirmation via "Quick Add" and toast notifications.
*   **Cart Persistence**: Data flows from React Context to `LocalStorage`, ensuring the user's selection is saved across sessions.
*   **Summary Logic**: Real-time calculation of subtotals and taxes based on the product manifest.

### **4. Supporting Flows**
*   **Authentication**: Content flow for registered vs. guest users (Wishlist management vs. Session-based browsing).
*   **Communication**: Newsletter capture to pull users back into the content flow via email marketing.
