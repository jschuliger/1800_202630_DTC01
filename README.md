# SaveSum: Financial Tracker

## Overview

SaveSum is a client-side JavaScript web application that helps users track their money in a safe a secure place. Users can create personal portfolios where they can add, edit, and categorize incomes and expenses. The app displays a simple, clear list of added incomes and expenses and generates graphs to represent past, current, and projected savings. Users can create multiple portfolios, set spending limits, and receive spending notifications all in one place.

Developed for the COMP 1800 course, this project applies User-Centred Design practices and agile project management, and demonstrates integration with Firebase backend services for storing user favorites.

---

## Features

- Add, edit, and categorize incomes and expenditures
- View a numerical summary of incomes and expenses over a specified period.
- View a graphical summary of incomes and expenses over a specified period.
- Set spending limits over a specified period
- Set personalized notifications and reminders for set limits
- Navigate a calendar of past incomes and expenses
- Responsive design for mobile-first, and desktop users

---

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Backend**: Firebase for hosting
- **Database**: Firestore
- **Libraries**: Chart.js

---

## Usage

To run the application locally:

1.  **Clone** the repository.
2.  **Install dependencies** by running `npm install` in the project root directory.
3.  **Start the development server** by running the command: `npm run dev`.
4.  Open your browser and visit the local address shown in your terminal (usually `http://localhost:5173` or similar).

Once the application is running:
1.  Sign up or log in to SaveSum.
2.  Add a transaction to get started.
3.  View your transactions in a simple manner.

---

## Project Structure
```

1800_202630_DTC01/
├── src/
│   ├── components/
│   │   ├── accordion-menu.js
│   │   ├── donut-chart.js
│   │   ├── side-navbar.js
│   │   ├── site-footer.js
│   │   └── site-navbar.js
│   ├── styles/
│   │   └── style.css
│   ├── addExpense.js
│   ├── addIncome.js
│   ├── addTransaction.js
│   ├── app.js
│   ├── authentication.js
│   ├── editExpense.js
│   ├── editIncome.js
│   ├── expenses.js
│   ├── finances.js
│   ├── firebaseConfig.js
│   ├── loginSignup.js
│   └── main.js
├── public/
├── addTransaction.html
├── editExpense.html
├── editIncome.html
├── expenses.html
├── finances.html
├── index.html
├── login.html
├── overview.html
├── package.json
├── README.md
```

---

## Contributors

- **Griffin** - BCIT CST Student with a passion for everything cats and volleyball. Interests also include motorcycling and music.
- **Jeremy** - BCIT CST Student with a goal to mix technology and art. Enjoys getting outside whenever he can.
- **Yann** - BCIT CST Student with a passion for Basketball.

---

## Acknowledgments
# To be updated
- Donut chart adapted from Chart.js.
- Code snippets were adapted from resources such as [Stack Overflow](https://stackoverflow.com/) and [MDN Web Docs](https://developer.mozilla.org/).
- Icons sourced from [FontAwesome](https://fontawesome.com/) and images from [Unsplash](https://unsplash.com/).

---

## Limitations and Future Work
# To be updated
### Limitations

- Limited trail details (e.g., no live trail conditions).
- Accessibility features can be further improved.

### Future Work

- Implement map view and trailhead directions.
- Add filtering and sorting options (e.g., by difficulty, distance).
- Create a dark mode for better usability in low-light conditions.

---

## License

This project is licensed under the MIT License. See the LICENSE file for details.
