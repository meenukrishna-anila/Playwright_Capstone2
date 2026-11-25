# Sauce Demo Cart and Checkout Test Plan

## Application Overview

Plan for adding products to the cart, verifying cart changes, validating checkout information, reviewing totals, and completing a purchase on Sauce Demo. Each test begins from a fresh standard_user session on the inventory page using the existing login flow as setup.

## Test Scenarios

### 1. Cart and Checkout

**Seed:** `tests/auth/standard-login.spec.ts`

#### 1.1. Add one product and verify the cart

**File:** `tests/cart/add-product-to-cart.spec.ts`

**Steps:**
  1. Start from a fresh standard_user session on the inventory page using the existing login flow.
    - expect: The browser is on https://www.saucedemo.com/inventory.html.
    - expect: The cart is empty.
  2. Select Add to cart for Sauce Labs Backpack.
    - expect: The Backpack action changes to Remove.
    - expect: The cart indicator shows 1 item.
  3. Open the cart.
    - expect: The cart page shows Sauce Labs Backpack with quantity 1 and price $29.99.
    - expect: The browser is on https://www.saucedemo.com/cart.html.

#### 1.2. Remove the only product from the cart

**File:** `tests/cart/remove-product-from-cart.spec.ts`

**Steps:**
  1. Start from a fresh standard_user session on the inventory page and add Sauce Labs Backpack to the cart.
    - expect: The cart indicator shows 1 item.
  2. Open the cart and select Remove for Sauce Labs Backpack.
    - expect: The Backpack is no longer listed in the cart.
    - expect: The cart indicator shows Cart, empty.
    - expect: The cart page still offers Continue Shopping and Checkout.

#### 1.3. Continue shopping without losing cart contents

**File:** `tests/cart/continue-shopping-keeps-cart.spec.ts`

**Steps:**
  1. Start from a fresh standard_user session on the inventory page and add Sauce Labs Backpack to the cart.
    - expect: The cart indicator shows 1 item.
  2. Open the cart and select Continue Shopping.
    - expect: The browser returns to the inventory page.
    - expect: The Backpack action is Remove and the cart indicator still shows 1 item.
  3. Add Sauce Labs Bike Light to the cart and open the cart.
    - expect: The cart indicator shows 2 items.
    - expect: The cart lists Sauce Labs Backpack and Sauce Labs Bike Light.

#### 1.4. Validate required checkout information fields

**File:** `tests/checkout/required-information-validation.spec.ts`

**Steps:**
  1. Start from a fresh standard_user session, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form is displayed.
  2. Leave First Name, Last Name, and Zip/Postal Code empty and select Continue.
    - expect: The page remains on checkout information.
    - expect: An alert displays Error: First Name is required.
  3. Enter Ada in First Name and select Continue, leaving the other fields empty.
    - expect: The page remains on checkout information.
    - expect: An alert displays Error: Last Name is required.
  4. Enter Lovelace in Last Name and select Continue, leaving Zip/Postal Code empty.
    - expect: The page remains on checkout information.
    - expect: An alert displays Error: Postal Code is required.

#### 1.5. Review item and total details before placing an order

**File:** `tests/checkout/checkout-overview.spec.ts`

**Steps:**
  1. Start from a fresh standard_user session, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form is displayed.
  2. Enter Ada in First Name, Lovelace in Last Name, and 12345 in Zip/Postal Code, then select Continue.
    - expect: The Checkout: Overview page is displayed.
    - expect: Sauce Labs Backpack is listed with quantity 1 and price $29.99.
    - expect: Payment Information shows SauceCard #31337.
    - expect: Shipping Information shows Free Pony Express Delivery!.
    - expect: The item total is $29.99, tax is $2.40, and total is $32.39.

#### 1.6. Complete checkout and verify confirmation

**File:** `tests/checkout/complete-order.spec.ts`

**Steps:**
  1. Start from a fresh standard_user session, add Sauce Labs Backpack, open the cart, select Checkout, enter Ada, Lovelace, and 12345 in the checkout fields, then select Continue.
    - expect: The Checkout: Overview page is displayed with Sauce Labs Backpack listed.
  2. Select Finish.
    - expect: The browser navigates to https://www.saucedemo.com/checkout-complete.html.
    - expect: The page displays Thank you for your order! and the order-dispatched confirmation message.
    - expect: The cart indicator shows Cart, empty.
    - expect: A Back Home button is available.
