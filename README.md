# Style Haven

Build a full-stack clothing e-commerce web application.

Tech Stack:

- Frontend: React + TypeScript

- Styling: TailwindCSS

- Routing: React Router

- Backend: Motoko

- Storage: Blob Storage for product images

- Authentication: Role-based authorization (Owner and User)

Application Description:

Create a modern clothing shopping platform where users can browse products, add items to cart, and purchase them. Owners should be able to manage products and inventory through an admin dashboard.

Pages Required:

1. Home Page

- Hero section with banner image

- Category cards:

  - Men

  - Women

  - Unisex

- Featured products section

- Navigation bar with logo, cart icon, and login button

2. Category Page

Route: /category/:gender

- Filter options:

  - Summer Wear

  - Winter Wear

- Product grid with model images

- Product card shows:

  - Image

  - Name

  - Price

  - Rating

3. Products Page

Route: /products/:gender/:season

- Display filtered products

- Responsive grid layout

4. Product Detail Page

Route: /product/:id

Show:

- Product image

- Name

- Price

- Quality rating

- Size selector (S, M, L, XL)

- Add to Cart button

- Buy Now button

- Description

5. Cart Page

Route: /cart

Show:

- List of cart items

- Product image

- Quantity controls (+ / -)

- Remove item button

- Coupon code input

- Price summary

- Checkout button

6. Checkout Page

Route: /checkout

Show:

- Order summary

- Applied coupon discount

- Total price

- Payment placeholder

- Place order button

7. Order Confirmation Page

Route: /order-confirmation

Display:

- Order success message

- Order details

- Continue shopping button

Authentication System:

Two roles:

1. Owner

2. User

Login Page:

- Email

- Password

- Role detection

Owner Dashboard

Route: /owner

Features:

- Add new products

- Edit products

- Delete products

- Manage inventory

- Upload product images

- Manage coupons

Product Form Fields:

- Product name

- Category

- Gender (Men/Women/Unisex)

- Season (Summer/Winter)

- Price

- Quality rating

- Sizes available

- Stock quantity

- Image upload

Backend Data Models:

Product:

- id

- name

- category

- gender

- season

- price

- quality

- sizes

- imageUrl

- stock

CartItem:

- productId

- size

- quantity

Order:

- id

- userId

- items

- totalPrice

- couponUsed

- status

- timestamp

Coupon:

- code

- discountPercent

- active

Backend Functions:

Public Queries:

- getProducts

- getProductById

- getProductsByCategory

- getProductsBySeason

Owner Only:

- addProduct

- updateProduct

- deleteProduct

- addCoupon

- deactivateCoupon

User Functions:

- addToCart

- removeFromCart

- getCart

- clearCart

- placeOrder

- getMyOrders

UI Requirements:

- Clean modern fashion UI

- Mobile responsive

- Large product images

- Smooth hover effects

- Cart icon with item count

- Loading skeletons for products

Extra Features:

- Sample products for Men/Women/Unisex

- Sample images for summer and winter clothing

- Coupon validation at checkout

- Error handling

- Toast notifications

Generate:

- Complete frontend and backend code

- Reusable components

- API integration

- Folder structure

- Working demo UI

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://style-boutique-swift.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5515da4a-ccca-4b1e-9332-b69c7544bc03).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
