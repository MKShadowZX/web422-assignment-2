

# WEB422 – Assignment 2: Book Browser

## Project Description

This project is a book browsing application built with Next.js and React. It uses the Open Library API to allow users to search for books, view book details, and save their favourite books.

The application builds upon Assignment 1 by adding improved search functionality, a new Bootswatch theme, and a favourites feature.

## Features

### 1. Book Search
- Search for books using an author's name.
- Optionally narrow searches using a book title, subject, language, or first publication year.
- Author is a required field.
- Displays a validation message if the author field is left empty.

### 2. Search Results
- Retrieves book information from the Open Library API.
- Displays matching books and their publication years.
- Allows users to select a book to view its details.
- Supports pagination when browsing search results.

### 3. Book Details
- Displays detailed information about a selected book.
- Includes the book's title, description, subjects, and available links.
- Allows users to add or remove books from their favourites.

### 4. Favourites
- Users can add books to their favourites list.
- Users can view their saved books on the Favourites page.
- Users can remove books from their favourites list.
- Favourites are stored in memory and are not permanently saved. They will reset when the application is refreshed.

### 5. About Page
- Provides information about the application.
- Displays a featured book.

### 6. User Interface
- Uses the Bootswatch Cerulean theme.
- Built with React-Bootstrap components.
- Includes navigation links for the Home, About, and Favourites pages.

## Technologies Used

- **Next.js** – React framework used to build the application.
- **React** – JavaScript library used to create the user interface.
- **React-Bootstrap** – Bootstrap components for the application layout and styling.
- **Bootswatch Cerulean** – Custom Bootstrap theme.
- **SWR** – Used to fetch and manage data from the Open Library API.
- **React Hook Form** – Used to manage and validate the search form.
- **Jotai** – Used to manage the favourites list in application memory.
- **Open Library API** – Provides book information and search results.

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/MKShadowZX/web422-assignment-2.git
```

### 2. Navigate to the Project Folder

```bash
cd web422-assignment-2
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open your browser and visit:

```text
http://localhost:3000
```

## API Reference

This application uses the Open Library API to retrieve book information.

Website: https://openlibrary.org/

Search API: https://openlibrary.org/search.json

## Notes

- An internet connection is required to retrieve book information from the Open Library API.
- The favourites list is stored in memory and resets when the application is refreshed.
- The application is intended to run locally using the Next.js development server.

## Author

Name: Merik Salvadore-Ally

Course: WEB422