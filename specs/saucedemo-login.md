# Sauce Demo Login Test Plan

## Application Overview

The Sauce Demo login page authenticates users and routes successful sign-ins to the inventory page. It also displays inline alerts for locked-out users, missing credentials, and invalid credentials.

## Test Scenarios

### 1. Login

#### 1.1. standard-user-successful-login

**Preconditions:**
- Start from a fresh visit to `https://www.saucedemo.com/` with no user signed in.
- Use the valid credentials `standard_user` / `secret_sauce`.

**Steps:**
1. Enter `standard_user` in the Username field.
2. Enter `secret_sauce` in the Password field.
3. Select **Login**.

**Expected assertions:**
- The browser navigates to `https://www.saucedemo.com/inventory.html`.
- The inventory page shows the **Products** heading and product listings.
- No login error alert is displayed.

#### 1.2. locked-out-user-login

**Preconditions:**
- Start from a fresh visit to `https://www.saucedemo.com/` with no user signed in.
- Use `locked_out_user` / `secret_sauce`.

**Steps:**
1. Enter `locked_out_user` in the Username field.
2. Enter `secret_sauce` in the Password field.
3. Select **Login**.

**Expected assertions:**
- The browser remains on `https://www.saucedemo.com/`.
- A login error alert displays: `Epic sadface: Sorry, this user has been locked out.`
- The login form remains visible.

#### 1.3. empty-username-submission

**Preconditions:**
- Start from a fresh visit to `https://www.saucedemo.com/` with no user signed in.

**Steps:**
1. Leave the Username field empty.
2. Enter `secret_sauce` in the Password field.
3. Select **Login**.

**Expected assertions:**
- The browser remains on `https://www.saucedemo.com/`.
- A login error alert displays: `Epic sadface: Username is required`.

#### 1.4. empty-password-submission

**Preconditions:**
- Start from a fresh visit to `https://www.saucedemo.com/` with no user signed in.

**Steps:**
1. Enter `standard_user` in the Username field.
2. Leave the Password field empty.
3. Select **Login**.

**Expected assertions:**
- The browser remains on `https://www.saucedemo.com/`.
- A login error alert displays: `Epic sadface: Password is required`.

#### 1.5. invalid-credentials

**Preconditions:**
- Start from a fresh visit to `https://www.saucedemo.com/` with no user signed in.

**Steps:**
1. Enter `foo` in the Username field.
2. Enter `bar` in the Password field.
3. Select **Login**.

**Expected assertions:**
- The browser remains on `https://www.saucedemo.com/`.
- A login error alert displays: `Epic sadface: Username and password do not match any user in this service`.
