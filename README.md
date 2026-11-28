Leegality - Frontend Engineer Assessment

This project is a product listing application built using React. Users can view products, filter them and check individual product details.


Live Demo: https://leegality-frontend-assessment-swart.vercel.app

GitHub:  https://github.com/ShridattaB/leegality-frontend-assessment

Setup Instructions
1. Clone the repository from GitHub
2. Open the project folder in VS Code
3. Open the terminal and run: npm install
4. After installation, start the project: npm run dev
5. Open the local URL displayed in the terminal to view the application



Assumptions made
1. Product data is fetched from the DummyJSON API
2. Each page displays 12 products
3. Users can select multiple categories and brands
4. Minimum and maximum price filters can be applied together
5. Filters are applied on the frontend
6. Selected filters are saved in the URL when navigating to the product details page and back




Architectural Decisions
1. Folder Structure
The project is divided into separate folders to keep the code organised and easy to maintain

2. Components
Reusable UI components such as Navbar, Sidebar, ProductCard, ProductGrid and Pagination are maintained inside the components folder

3. Pages
The pages folder contains two main pages: ProductListing and ProductDetails

4. Services
The services folder contains productService.js, which handles API calls to the DummyJSON API

5. Routing
React Router is used to navigate between the product listing and product details pages

6. State Management
React Hooks are used to manage product data, filters, loading states and pagination




Improvements If Given More Time
1. TypeScript
I would convert the project from JavaScript to TypeScript. TypeScript would help identify errors during development, improve code quality and make the application easier to maintain.

2. Unit Testing
I would add unit tests using Vitest and React Testing Library to test individual components and functionalities such as product filtering, pagination, navigation and API responses.

3. Error Handling
I would improve error handling for API failures, network issues and invalid responses. I would also provide clear error messages and retry options so users can recover when something goes wrong.

4. Loading States
I would improve loading indicators by adding skeleton loaders while products and product details are being fetched. This would make the application feel smoother and provide better feedback to users.

5. Performance Optimisation
I would optimise application performance by reducing unnecessary component re-renders, using React.memo, useMemo and useCallback where required, and avoiding unnecessary API calls. I would also consider lazy loading for pages and images.

7. Husky
I would integrate Husky to run pre-commit checks such as ESLint and unit tests before code is committed. This would help maintain code quality and prevent common issues from entering the repository.