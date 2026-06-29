# User Manual

This manual guides banking personnel and tellers through using the Enterprise Banking Portal.

---

## 1. Authentication
1. Navigate to the login page (`http://localhost:3000/login`).
2. Input credentials:
   - **Tellers**: username `teller`, password `password123`
   - **Branch Managers**: username `manager`, password `password123`
   - **Administrators**: username `admin`, password `password123`
3. Click **Login**.

---

## 2. Navigating the Dashboard
Upon login, you land on the **Enterprise Hub**.
- **Stats Grid**: Displays real-time counts of Active Customers, Accounts, Total Lending, and Accumulated Revenue.
- **Volume History**: Line chart displaying deposit vs withdrawal activity.
- **Accounts Distribution**: Pie/Donut chart illustrating Checking vs Savings accounts ratios.
- **Recent Activity**: Table displaying the 10 most recent transactions posted.
- **Quick Actions (Top Right)**: Executable buttons for **Deposit**, **Withdraw**, and **Transfer** (requires appropriate role permissions).

---

## 3. Customer Registration
1. Select **Customers** from the sidebar.
2. Click **Register Customer** (requires role permissions).
3. Complete the form details: Name, Email address, Phone number, Home address, and Date of Birth (must be >= 18).
4. Click **Save Profile**.

---

## 4. Account Management
1. Select **Accounts** from the sidebar.
2. Click **Open New Account** (requires role permissions).
3. Select the customer from the list, choose account type (**Checking** or **Savings**).
4. If Checking, set an approved overdraft limit (default $500.00). Savings accounts do not support overdrafts.
5. To close an account, click **Close Account** on the row (balance must be exactly $0.00).

---

## 5. Lending and Repayments
1. Select **Loans** from the sidebar.
2. To apply, click **Apply for Loan**. Choose the customer, set the category (PERSONAL, AUTO, HOME), enter the principal amount, and select term months.
3. Once submitted, a **Manager** must click **Approve** on the loan row to disburse funds. Disbursement automatically deposits the money into the customer's checking account.
4. To repay, click **Repay**. Choose the customer checking account to debit, enter the installment amount, and click **Post Payment**.

---

## 6. Extracting Reports
1. Select **Reports** from the sidebar.
2. Click any of the category tabs: **Customers**, **Accounts**, **Transactions**, or **Loans**.
3. To extract data, click **Export CSV** in the top right to download a spreadsheet.
