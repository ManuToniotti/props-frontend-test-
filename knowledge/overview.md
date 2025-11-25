# Props.to: The Universal Feedback Wallet

**Project Vision & Core Concepts**

## 1. Executive Summary

**Props.to** is an open-source "Universal Feedback Wallet."

### The Core Problem
Currently, professional recognition is scattered across different silos (Slack, Microsoft Teams, email, LinkedIn) or locked within specific companies. When an employee leaves a job, they lose access to the praise and feedback they earned there. Their professional reputation effectively resets.

### The Solution
Props.to allows individuals to **centralize, own, and carry their feedback** with them throughout their career. It acts as a permanent, public-facing ledger of professional appreciation. Even if a user changes jobs, the feedback they received (even private feedback from a previous employer) remains in their control.

### Philosophy
*   **Open:** Any public social profile or email can receive feedback.
*   **Universal:** Integrating disparate sources into one profile.
*   **Uplifting:** Promoting personal and collective growth through positive reinforcement.

---

## 2. Core Mechanics & User Flows

### A. The "Claiming" Mechanism (The Viral Loop)
This is the most distinct feature of the application. It allows users to send feedback to people who do not yet have an account.

1.  **The Trigger:** A user wants to send "props" to a colleague or contact.
2.  **The Destination:** They can send it to a unique URL structure representing an external identity:
    *   `props.to/instagram/username`
    *   `props.to/twitter/handle`
    *   `props.to/gmail/john.doe` (or simply `props.to/john.doe@gmail.com`)
3.  **The Notification:** If the recipient is not registered, the system acts as a holding area. It triggers a notification (via email or the respective social platform integration) informing the person they have feedback waiting.
4.  **The Claim:** The recipient clicks the link, authenticates/validates ownership of that handle/email, and creates a Props.to account.
5.  **The Merge:** The pending feedback is automatically "claimed" and added to their permanent profile.

### B. The "Giving Props" Flow
The process of sending recognition must be frictionless but meaningful.

*   **Search/Identify:** The user searches for a recipient. This search can query existing Props.to users or external handles (triggering the Claim flow above).
*   **Select Core Value:** Feedback is tagged with a specific value to give it context (e.g., Leadership, Initiative, Excellence).
*   **The Message:** A text area for the specific praise. Support for rich text/media.

### C. The Universal Profile (The Wallet)
This is the user's "Trophy Case."

*   **Aggregation:** Displays a feed of all feedback received from all sources (Slack, Teams, Direct Links).
*   **Public/Private Visibility:** Users have control over what they display publicly. They can choose to publish private feedback they received from an employer on their public profile (moving it from "Vault" to "Showcase").
*   **Stats:** Counters for "Props Received" and "Props Given."

---

## 3. Business Tiers & Logic

### Tier 1: Freemium (Individual Focus)
*   **Target:** General internet users, freelancers, employees.
*   **Functionality:**
    *   Centralized profile (`username.props.to`).
    *   Social integrations (Instagram, Twitter, GitHub, Email).
    *   Basic "Values" set.

### Tier 2: Organization (B2B Focus)
*   **Target:** Companies wanting to improve culture and retention.
*   **Functionality:**
    *   **White-labeling:** Custom domain (e.g., `recognition.acme.com` or `props.to/acme`).
    *   **User Mapping:** `john.doe@acme.com` maps to `props.to/acme/john.doe`.
    *   **Custom Values:** Companies define their own principles (e.g., "Customer Obsession").
    *   **The "Ownership" Guarantee:** Even within an org tier, the individual user owns the feedback. If they leave Acme Corp, their Acme-specific feedback moves with them to their personal Props.to account.

---

## 4. Design Guidelines

### Visual Style (Humanist & Minimalist)
*   **Mood:** Easy, Close, Meritorious, Constructive, Fun, Social.
*   **Aesthetics:** Clean lines, ample whitespace, rounded corners (approachable).
*   **Typography:**
    *   **Headings (Display):** Serif (Merriweather) – Editorial, prestige feel.
    *   **UI/Body:** Sans-serif (Inter) – Clean, readable, functional.
*   **Components:**
    *   **Asset Cards:** Feedback is presented as a valuable certificate/asset, not just a chat bubble.
    *   **Identity Connect:** Prominent calls to action to claim pending feedback.

### Responsive Strategy
*   **Mobile-First:** Bottom navigation bar, touch-optimized targets.
*   **Desktop:** Left sidebar navigation rail, utilizing extra width for profile context, but keeping the reading column focused.

---

## 5. Technical Context

*   **Data Structure:** Users have "Wallets" of feedback. Objects contain metadata for Source, Sender, Recipient, Timestamp, Core Value, and Visibility.
*   **Integrations:** Frontend displays "Source Badges" (e.g., Slack icon) to verify origin.
*   **Identity:** Users have multiple "aliases" (email, Twitter handle, GitHub username) linked to one single Props.to account.

