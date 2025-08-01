📚 Full Documentation – React University London
📌 Project Overview
React University London is a responsive React website built to simulate a modern university landing page. It includes dynamic routes, components for various sections (Home, Courses, Contact), and uses clean design patterns with reusable elements.

🧱 Pages Breakdown
🏠 Home.jsx
Contains:

Hero section with welcome text and buttons

Component: NavbarUniversity

Component: ChoaseUniversity (Why Choose Us cards)

Blog Section (3 dynamic blog cards from an array)

Course Promotion Section (image + text)

Component: Frq (FAQ)

Component: Footer

Uses: Google Fonts, Bootstrap grid, Link from react-router-dom, Montserrat font

📚 Course.jsx
Contains:

Hero section with image background and course heading

List of courses displayed using Card from Bootstrap

Reusable data array Courses with image, title, description

Component: Frq

Component: Footer

Dynamic: Loops through array to render course cards
Responsive: Bootstrap + CSS hover effect for scaling

📞 Contact.jsx
Contains:

Hero image section with intro text

Contact Form with:

First/Last Name

Email

Address

Location (select)

Postcode

Message

Three location images: London, Liverpool, Manchester

Component: Footer

Used Components: React Bootstrap (Form, FormGroup, Row, Col, etc.)

🧩 Components
🔹 NavbarUniversity
Responsive navbar using react-router-dom

Bootstrap-based structure

Links: Home, Courses, About (dummy), Blog (dummy), Contact

🔹 Footer
3 columns: Get in Touch, Navigation Links, Contact Info

Social Icons: Facebook, TikTok, YouTube, Instagram

Uses react-icons

🔹 Frq
Accordion with Bootstrap’s Accordion component

4 pre-filled FAQ items

🔹 ChoaseUniversity
3 card boxes with icons (FaTrophy, FaLocationDot, MdEmojiEmotions)

Section that answers: Why Choose Us?

🔹 CardBLog
Receives data (title, description, image) as props

Used to render blog cards dynamically in Home

🎨 Styling & Design
Font: Montserrat (Google Fonts)

Color Variables: Defined using :root in index.css

:root {
  --main-color: #dc3545;
  --sec-color: #fff;
}
Responsiveness: Achieved using Bootstrap grid and media queries

CSS Files:

index.css: Global styles and buttons

Home.css, Course.css, Contact.css: Page-specific styling

NavbarUniversity.css, Footer.css, Frq.css, CardBLog.css: Component styles

📂 Assets Used
Images: stored inside src/assets/img/

Blog images, course thumbnails, header images

You can replace them with your own for branding

🧪 Dependencies
react

react-dom

react-router-dom

react-bootstrap

bootstrap

react-icons

Installed via:

npm install react-router-dom react-bootstrap bootstrap react-icons
🔄 Routing Structure
Using react-router-dom v6+

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/course" element={<Course />} />
  <Route path="/contact" element={<Contact />} />
</Routes>
No nested routes used yet, but app is structured for future expansion.

✅ Suggestions for Future Improvements
Add Blog page with detailed posts

Add About page content

Add animations with Framer Motion

Add backend integration for contact form

👩‍💻 Developed By
Rawan Mohamed
Faculty of Computers and Information, EELU Fayoum
