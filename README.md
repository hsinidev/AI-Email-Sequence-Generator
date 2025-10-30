# 🤖 AI Email Sequence Generator

<p align="center">
  <em>A powerful, single-purpose web application that leverages the Google Gemini API to instantly generate a complete 3-part email marketing sequence.</em>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-blue?style=for-the-badge&logo=tailwindcss">
  <img alt="Gemini API" src="https://img.shields.io/badge/Google_Gemini-PRO-blue?style=for-the-badge&logo=google-gemini">
</p>

---

<!-- 
**Note to developer:** 
Replace the image URL below with a screenshot of your application! 
-->
<p align="center">
  <img src="https://storage.googleapis.com/aistudio-hosting/generative-ai-studio/gallery/images/email-sequence-generator-screenshot.png" alt="Application Screenshot" width="800"/>
</p>

## 🎯 The Problem

Writing compelling email marketing sequences is time-consuming and requires significant copywriting skill. Marketers, creators, and business owners often struggle to craft engaging content that converts, leading to missed opportunities and stalled growth.

## ✨ The Solution

The **AI Email Sequence Generator** solves this by acting as an expert copywriter on demand. By simply providing a few key details about your product and goals, you can generate a high-quality, 3-part email sequence in seconds. It's designed for speed, efficiency, and results.

---

## 🚀 Key Features

-   **🤖 AI-Powered Copywriting**: Utilizes Google's powerful `gemini-2.5-flash` model to generate human-like, persuasive email copy that aligns with your brand.
-   **🔧 Fully Customizable Inputs**: Tailor the sequence by defining:
    -   **Product/Newsletter Topic**: The core subject of the emails.
    -   **Sequence Goal**: The primary objective (e.g., first purchase, webinar signup).
    -   **Key Content Points**: A strategic outline for each of the three emails.
    -   **Brand Voice**: The desired tone and style (e.g., "Friendly and Persuasive," "Formal and Authoritative").
-   **📄 Structured 3-Part Sequence**: Automatically generates a standard and effective welcome sequence:
    1.  **Welcome Email**: Greet new subscribers and deliver initial value.
    2.  **Value/Nurture Email**: Build a deeper connection by sharing your story or providing more value.
    3.  **Call-to-Action (CTA) Email**: Drive conversions with a compelling offer or product showcase.
-   **💻 Instant & Interactive Output**: View the generated subject lines and email bodies in a clean, tabbed interface.
-   **📋 Easy Copy-Paste**: A dedicated "Copy" button for each email allows for quick and seamless transfer of the content to your email marketing platform (e.g., Mailchimp, ConvertKit).
-   **🌓 Sleek, Responsive UI**: A modern and intuitive design that looks great on any device, complete with both **Light** and **Dark** themes.
-   **💾 Persistent State**: Your inputs and theme preference are automatically saved in your browser's local storage, so you can pick up right where you left off.
-   **✅ Instant Validation**: The app provides immediate feedback if required fields are empty, preventing unnecessary API calls and improving the user experience.

## 🛠️ Tech Stack

-   **Frontend**: [React](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/) for a robust and type-safe component-based architecture.
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for a utility-first approach to create a modern and responsive design.
-   **AI Model**: [Google Gemini API](https://ai.google.dev/gemini-api) using the `@google/genai` library to interface with the `gemini-2.5-flash` model for fast and high-quality text generation.

## ⚙️ How to Use

1.  **Fill in the Inputs**:
    -   In the **"Newsletter Topic / Product"** field, enter the name of your product, service, or newsletter.
    -   In the **"Sequence Goal"** field, define the main objective of the email series.
    -   In the **"Key Value/Content Points"** text area, outline the core message for each of the three emails. The default provides a great starting template.
2.  **Define the Brand Voice**:
    -   In the bottom settings bar, specify the tone you want the AI to adopt in the **"Brand Voice"** field.
3.  **Generate the Sequence**:
    -   Click the **"Generate Sequence"** button. The AI will process your inputs and generate the content.
4.  **Review and Copy**:
    -   The generated emails will appear in the tabbed panel on the right.
    -   Switch between the "Email 1", "Email 2", and "Email 3" tabs to review each one.
    -   Use the **"Copy"** button to save the subject and body to your clipboard, ready to be pasted into your email client.

---
Developed by **[hsini mohamed](https://github.com/hsinidev)**.