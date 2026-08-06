# Tripzio, Modern Travel Booking & AI Trip Planner

Tripzio is a modern, responsive, and interactive travel booking dashboard and AI trip planning web application. Designed as a sleek Single Page Application (SPA), it enables users to seamlessly search and book flights, stays, buses, and holiday packages. It features a complete multi-step checkout flow, local transit connectivity options, an interactive travel wishlist, a trips dashboard, and **Nyra AI**—a custom conversational chatbot integrated with the Google Gemini API to assist with real-time itinerary and travel queries.

---

## Core Features

### 1. Unified Search Hub
*   **Dynamic Search Form Tabs**: Toggle between **Flights**, **Stays**, **Buses**, and **Packages**.
*   **Custom Selectors**: Includes custom popups for:
    *   **Locations**: Searchable city index with airport name and IATA code lookup (e.g., Dehradun DED, Mumbai BOM).
    *   **Interactive Calendar**: A dual-month grid calendar view for check-in/check-out and departure dates.
    *   **Passenger & Room Counters**: Numeric controllers to add adults, children, and infants.
    *   **Cabin Class**: Select from Economy, Premium Economy, Business, or First Class.

### 2. Contextual Search Results & Sidebar Filters
*   Refined results page with contextual filter sidebars:
    *   **Flights**: Filter by price, airline (Indigo, Vistara, Air India), and stops.
    *   **Buses**: Filter by price and bus type (AC Sleeper, AC Seater).
    *   **Stays**: Filter by hotel star ratings, price, and amenities (Pool, Wi-Fi, Gym, Spa).
    *   **Packages**: Filter by duration range (1-3 nights, 4-6 nights, 7+ nights).

### 3. Step-by-Step Checkout Flow
*   **Review Booking**: Summarizes booking choices, displays traveler details forms, and calculates base fares + taxes.
*   **First & Last Mile Transit**: Suggests local transit additions (e.g., booking a cab or auto-rickshaw) to and from the terminals.
*   **Secure Payment Portal**: Credit/Debit card form simulation with real-time payment total calculation.
*   **Itinerary Confirmation**: Generates a dynamic confirmation summary, custom Booking ID, and options to download tickets, share itineraries, or add to calendar.

### 4. Nyra AI Chatbot
*   **Gemini-Powered Assistance**: Slides open an AI assistant conversational window powered by the `gemini-2.5-flash-preview-05-20` model.
*   **Interactive Starter Queries**: Quick-reply tags such as "Flight options", "FAQs", or "Plan a trip".
*   **Visual Enhancements**: Simulates bot typing indicator animations and message bubbles.

### 5. Destinations Budget Explorer
*   "See where you can go on your budget" section displaying top destinations (New Delhi, Mumbai, Goa, Kolkata, Bengaluru, Pune, Hyderabad, Chennai) with starting flight and package prices.

### 6. Trips Dashboard & Wishlist Manager
*   **Trips Planner**: View upcoming and past trips, with options to delete itineraries.
*   **Wishlist**: Save packages, flights, and hotels, and manage them with single-click "Remove" logic.

### 7. Interactive Help Center
*   Detailed FAQ section with interactive accordion dropdowns categorized by Flights, Hotels, Cars, and Accounts.
*   Support desk contact info (Support phone + email trigger link) and search bar.

---

## Technology Stack

*   **Frontend Engine**: Semantic HTML5 (markup), Vanilla JavaScript (Logic, state management, SPA page transitions, and DOM events).
*   **Styling & Layouts**: **Tailwind CSS v4** (utility framework and responsive grid architecture).
*   **LLM API**: Google Generative AI (Gemini 2.5 Flash API).
*   **Media Assets**: High-resolution photography sourced from Unsplash and static banners located in the `project-photos` directory.

---

## Repository Structure

```markdown
Tripzio/
├── index.html          # Main application UI entry point
├── .gitignore          # Git exclusion rules (ignores .env and node_modules)
├── .env                # Private environment variables containing API keys
├── package.json        # Project scripts, metadata, and Tailwind dev dependencies
├── package-lock.json   # Package lockfile
└── assets/             # Structured static resources
    ├── css/
    │   ├── style.css   # Source stylesheet (Tailwind import)
    │   └── output.css  # Compiled Tailwind stylesheet
    ├── js/
    │   └── app.js      # Main JavaScript logic & AI chatbot handlers
    └── images/         # Project images, badges, logos, and illustration assets
```

---

## Installation & Local Setup

Since Tripzio is built as a pure static frontend site, launching it locally is incredibly easy:

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/Tripzio.git
cd Tripzio
```

### 2. Install Tailwind CLI Dependencies
Make sure you have [Node.js](https://nodejs.org/) installed. Run the following command to download Tailwind CLI tools:
```bash
npm install
```

### 3. Build Tailwind CSS
You can build the Tailwind CSS output using the preconfigured scripts in `package.json`:
```bash
# Compile CSS once
npm run build

# Watch for CSS changes in real-time during development
npm run dev
```

Alternatively, you can call the Tailwind CLI directly:
```bash
# Compile once
npx tailwindcss -i ./assets/css/style.css -o ./assets/css/output.css

# Watch
npx tailwindcss -i ./assets/css/style.css -o ./assets/css/output.css --watch
```

### 4. Run the Project
Open `index.html` directly in your web browser, or use a local dev server (like VS Code Live Server):

Then navigate to `http://localhost:8000` in your browser.

---

## Configuring Nyra AI (Gemini Integration)

By default, the Gemini API calls use a placeholder value. To enable active conversational chat with **Nyra AI**:

1.  Obtain a free API key from [Google AI Studio](https://aistudio.google.com/).
2.  Open the [.env](file:///c:/Users/lenovo/Desktop/Tripzio/.env) file in the root of the project.
3.  Replace `your_gemini_api_key_here` with your actual API key:
    ```env
    GEMINI_API_KEY=AIzaSyD...
    ```
4.  Save the file and run your project via a local server (e.g., Python `http.server` or Live Server). The application will asynchronously fetch and load the API key from the [.env](file:///c:/Users/lenovo/Desktop/Tripzio/.env) file at runtime.

> [!WARNING]
> The [.env](file:///c:/Users/lenovo/Desktop/Tripzio/.env) file is excluded from Git tracking via [.gitignore](file:///c:/Users/lenovo/Desktop/Tripzio/.gitignore) to protect your credentials. Never commit your API key to public repositories.

---

## License
This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT).
