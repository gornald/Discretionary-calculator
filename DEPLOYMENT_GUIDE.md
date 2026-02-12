# Discretionary $250 Builder - Deployment Guide

## 🔒 Security Model

**Employees CANNOT see prices** because:
- All pricing is stored server-side in Script Properties
- Client only receives task names + quantities (NO price data)
- Access requires PIN authentication
- Web app runs under YOUR permissions ("Execute as: Me")

---

## 📋 Deployment Steps

### 1. Create the Apps Script Project

1. Go to [script.google.com](https://script.google.com)
2. Click **New Project**
3. Delete the default `Code.gs` content
4. Paste the entire contents of `Code.gs` from this folder
5. Click **+** next to Files → **HTML** → Name it **Index**
6. Paste the entire contents of `Index.html` from this folder
7. Save the project (give it a name like "Discretionary $250 Calculator")

### 2. Initialize Script Properties

1. In the Apps Script editor, select the function **seedDefaultsOnce** from the dropdown
2. Click the **Run** button (▶️)
3. **Grant permissions** when prompted (this is YOUR project running as YOU)
4. Check Execution log to confirm it ran successfully

### 3. Set Your Secret PIN

1. Go to **Project Settings** (gear icon on left)
2. Scroll to **Script Properties**
3. Find the property named `DISC_TOKEN`
4. Click **Edit** (pencil icon)
5. Change `CHANGE-ME-TO-A-SECRET-PIN` to your actual secret PIN
   - Example: `mycompany2026` or `clean-250-pin`
   - Make it memorable but not obvious
6. Click **Save**

### 4. Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon (⚙️) → Select **Web app**
3. Fill in the details:
   - **Description:** "Discretionary $250 Calculator v1"
   - **Execute as:** **Me** (your email)
   - **Who has access:** Pick one:
     - If employees have company Google accounts: **Only users in your organization**
     - If they don't: **Anyone** (PIN provides security)
4. Click **Deploy**
5. Click **Authorize access** → Grant permissions
6. **Copy the Web app URL** (looks like: `https://script.google.com/macros/s/AKfy...`)

### 5. Share with Employees

Give employees:
1. ✅ The **Web app URL** (from step 4)
2. ✅ The **PIN** (from step 3)

**DO NOT give them:**
- ❌ Edit access to the Apps Script project
- ❌ Access to Script Properties
- ❌ Access to any spreadsheet with pricing (if you add one later)

---

## ✅ Security Checklist

Before sharing with employees, verify:

- [ ] You ran `seedDefaultsOnce()` successfully
- [ ] You changed the PIN in Script Properties (not the default)
- [ ] Web app is deployed as "Execute as: **Me**"
- [ ] Employees do NOT have Editor access to the script project
- [ ] You tested the web app URL + PIN yourself

---

## 🔧 Updating Rates Later

### Option A: Edit Script Properties (Fast)

1. Go to **Project Settings** → **Script Properties**
2. Find `DISC_RATES_JSON`
3. Click **Edit** → Modify the JSON
4. Format:
```json
[
  {
    "key": "entry_glass",
    "label": "Entry glass / panel",
    "unit": "count",
    "cents": 800,
    "max": 25
  }
]
```
5. Save → Changes are live immediately

### Option B: Re-run seedDefaultsOnce()

1. Delete the `DISC_RATES_JSON` property from Script Properties
2. Edit the `defaultRates` array in `Code.gs` with your new rates
3. Run `seedDefaultsOnce()` again
4. Redeploy if you changed code (Deploy → Manage deployments → Edit → New version)

---

## 🎯 Default Rate Configuration

Current rates (cents per unit):
- Entry glass/panel: **$8.00** (800¢)
- Stove sides: **$15.00** (1500¢)
- Upholstery spots: **$2.50** (250¢)
- Lights dust: **$2.00** (200¢)
- Lights clean: **$5.00** (500¢)
- Vents dust: **$1.50** (150¢)
- Vents clean: **$4.00** (400¢)
- Misc add-on: **$1.00** (100¢)

Target: **$250.00** (25000¢)
Tolerance: **±$5.00** (500¢)

---

## 🆘 Troubleshooting

**"Server is missing DISC_TOKEN"**
→ Run `seedDefaultsOnce()` or manually add the Script Properties

**"Invalid PIN"**
→ Check that employees are using the exact PIN from Script Properties (case-sensitive)

**Employees see "Authorization required"**
→ Check deployment settings: make sure "Execute as: Me" is selected

**Need to change pricing without employees noticing**
→ Edit Script Properties → No redeployment needed → Changes are instant

---

## 📱 Usage Instructions for Employees

1. Open the web app URL
2. Enter the PIN
3. Click "Load tasks"
4. Select task + quantity → Click "Add"
5. Repeat until done
6. Click "Check target + suggest combos"
7. If not at $250 target, choose one of the suggested combos
8. Click "Add this option to my list" to add it automatically
9. Re-check until ✅ target is met

**They will NEVER see:**
- Individual task prices
- Total dollar amounts
- The calculation logic
- Your Script Properties
