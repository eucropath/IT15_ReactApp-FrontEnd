# Quick Test Guide - Username/Password Auth

## Start Services

### Terminal 1 - Backend
```bash
cd c:\Users\ACER\Downloads\it15_enrollment_system
php artisan serve
```
✅ Backend ready at `http://localhost:8000`

### Terminal 2 - Frontend
```bash
cd c:\Users\ACER\Downloads\SAYCON-react-app
npm run dev
```
✅ Frontend ready at `http://localhost:5173`

---

## Test 1: Sign Up ✅

1. Open `http://localhost:5173` in browser
2. Click "Create an account" link
3. **Fill Form**:
   - Username: `john_doe`
   - Password: `password123`
   - Confirm: `password123`
   - Role: `Student`
4. Click **Sign Up**
5. **Expect**: Green success toast "Account created successfully!"

### Verify in Browser
1. Open DevTools (F12)
2. Go to **Application** tab
3. Check **Local Storage**:
   - `auth_token` → should have value
   - `auth_user` → should show user data

---

## Test 2: Login ✅

1. You should auto-redirect to dashboard after signup
2. Or click "Login here" and enter:
   - Username: `john_doe`
   - Password: `password123`
3. Click **Sign In**
4. **Expect**: Green success toast "Welcome back, john_doe!"
5. **Expect**: Redirect to dashboard with user info visible

---

## Test 3: Wrong Password ❌

1. Go to login form
2. Enter:
   - Username: `john_doe`
   - Password: `wrongpassword`
3. Click **Sign In**
4. **Expect**: Red error "Invalid credentials"

---

## Test 4: Validation Errors ❌

### Username too short
1. Signup form
2. Enter username: `ab` (less than 3 chars)
3. **Expect**: Red error "Username must be at least 3 characters"

### Password too short
1. Signup form
2. Username: `john_doe`, Password: `123` (less than 6 chars)
3. **Expect**: Red error "Password must be at least 6 characters"

### Passwords don't match
1. Signup form
2. Username: `john_doe`
3. Password: `password123`
4. Confirm: `different123`
5. **Expect**: Red error "Passwords do not match"

---

## Test 5: Check Database ✅

```bash
# SSH into MySQL or use client
mysql -u root it15_enrollment
SELECT id, name, username, email, role FROM users;
```

**Expected Output**:
```
| id | name     | username | email                | role    |
|----|----------|----------|----------------------|---------|
| 1  | john_doe | john_doe | john_doe@app.local   | student |
```

---

## Browser Console Logs

### Successful Signup
```
Login successful: {
  user: { id: 1, name: "john_doe", username: "john_doe", ... },
  token: "1|yJcfyAEqo5x...",
  token_type: "Bearer"
}
```

### Successful Login  
```
Login successful: {
  user: { id: 1, name: "john_doe", username: "john_doe", ... },
  token: "1|yJcfyA...",
  token_type: "Bearer"
}
```

### API Error
```
API Request Error: Invalid credentials
Login error: Error: Invalid credentials
```

---

## Checklist

- [ ] Backend starts without errors
- [ ] Frontend loads at localhost:5173
- [ ] Can type in signup form
- [ ] Validation catches errors before submission
- [ ] Signup successful with toast
- [ ] Token in localStorage after signup
- [ ] Auto-redirect to dashboard
- [ ] Can login with same credentials
- [ ] Wrong password shows error
- [ ] Token in Authorization header for API calls

---

## Common Issues

| Issue | Solution |
|-------|----------|
| "Cannot POST /api/auth/register" | Backend not running - `php artisan serve` |
| "CORS error" | Backend on 8000, frontend on 5173 ✓ |
| "Validation failed" | Check username (3+ chars), password (6+ chars) |
| Token not showing | Check localStorage in DevTools |
| "Invalid credentials" on login | Username/password mismatch |
| Form validation not working | Clear browser cache, hard refresh (Ctrl+Shift+R) |

---

## Next Steps After Testing

✅ All tests pass → System is ready for development  
❌ Tests fail → Check console logs for specific error  

---

**Happy Testing!** 🎉
