# Technical Documentation

This document describes the design patterns, code organization, and integration layers of the Enterprise Banking System.

---

## 1. Architectural Layers

The system follows a strict **4-Layer Architecture** pattern to separate concerns and support modular extensions:

```
[ Presentation Layer: React + Material UI ]
                    ↓
[ API Controller Layer: Express Route Handlers ]
                    ↓
[ Business Service Layer: Core Banking Logic ]
                    ↓
[ Repository Layer: node-oracledb Driver Actions ]
                    ↓
[ Database Layer: Oracle XE PL/SQL Package & Schema ]
```

### Presentation Layer
Builds the UI using React 19, Vite, and Material UI. Communicates with the backend exclusively via an Axios REST client proxying requests to port 5000. Theme is a clean, glassmorphic light theme.

### API Controller Layer
Express routes bind to controllers (e.g., `controllers/customerController.js`). They extract parameters, handle HTTP error states, and delegate core execution to Services.

### Business Service Layer
Performs logical checking before accessing the database. For example:
- Verifying age bounds (>= 18 years) for customer registration.
- Checking overdraft limits on savings accounts.
- Ensuring account balance is exactly 0.00 before closing.

### Repository Layer
Interacts with the database using the `node-oracledb` pool. All SQL statements use bind variables (prepared parameters) which prevents SQL injections.

---

## 2. Database Integration Details

### connection Pool
Managed in `server/config/database.js`. Maintains a pool of active connection handles to avoid execution delays.
- `poolMin: 2`
- `poolMax: 10`

### Session Context Binding
Oracle database triggers need to know which client user is executing a query.
When Express handles an authenticated request, it extracts the `userId` from the JWT and runs:
```sql
BEGIN SESSION_PKG.Set_Session(:user_id, :ip); END;
```
When database triggers (`trg_audit_cust_react`, `trg_audit_acc_react`, etc.) run, they fetch the operator identifier by executing `SESSION_PKG.Get_User_Id`.

---

## 3. Security Framework

1. **Password Hashing**: Users passwords are encrypted in the database using `bcryptjs` blowfish salts.
2. **JWT Authorization**: Authenticated API routes require a `Bearer <JWT_TOKEN>` header.
3. **Role-Based Access Control (RBAC)**: Enforced via the `restrictTo(permission_name)` Express middleware. Checked against the permissions list signed inside the JWT payload.
4. **Parameter Bindings**: Prevents SQL injections. No queries are built using raw string concatenation.
