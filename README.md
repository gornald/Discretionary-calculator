# Discretionary $250 Builder

A secure Google Apps Script web application for building discretionary $250 cleaning task lists. Employees can select tasks and quantities without seeing prices, and the system suggests combinations to reach the exact target amount.

## Features

- 🔒 **Secure**: All pricing stored server-side in Script Properties, never exposed to employees
- 🔐 **PIN Protected**: Requires authentication to access
- 🌐 **Bilingual**: Full English/Spanish translation with toggle button
- 🎯 **Smart Suggestions**: AI-powered algorithm suggests creative, diverse task combinations to reach $250
- 📱 **Mobile Friendly**: Responsive design works on any device
- ✨ **No Price Visibility**: Employees see only task names and quantities

## Setup

### 1. Create Google Apps Script Project

1. Go to [script.google.com](https://script.google.com)
2. Click **New Project**
3. Name your project (e.g., "Discretionary 250 Builder")

### 2. Add Files

1. Replace `Code.gs` content with the code from `Code.gs` in this repo
2. Click the **+** button next to Files → Choose **HTML**
3. Name it `Index` (exactly, case-sensitive)
4. Replace its content with the code from `Index.html` in this repo
5. Save (Ctrl+S or Cmd+S)

### 3. Initialize Data

1. Select the function dropdown at the top
2. Choose `forceResetRates`
3. Click **Run** (▶️ button)
4. Authorize the script when prompted
5. Check execution log to confirm success

### 4. Set Your PIN

1. Click the gear icon (⚙️) **Project Settings**
2. Scroll to **Script Properties**
3. Find `DISC_TOKEN`
4. Click Edit and change from `CHANGE-ME-TO-A-SECRET-PIN` to your actual PIN
5. Save

### 5. Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Settings:
   - **Description**: "Discretionary 250 Builder v1"
   - **Execute as**: **Me** (your account)
   - **Who has access**: **Anyone**
5. Click **Deploy**
6. Copy the web app URL
7. Share URL with employees (they'll need the PIN you set)

## How It Works

### For Employees

1. Open the web app URL
2. Enter the PIN
3. Click "Load tasks"
4. Add tasks and quantities using the "+" button
5. Click "Check target + suggest combos"
6. Review creative suggestions to reach exactly $250
7. Add suggested options or adjust manually

### For Administrators

- **Update Pricing**: Edit `DISC_RATES_JSON` in Script Properties
- **Change Target**: Edit `DISC_TARGET_CENTS` (default 25000 = $250)
- **Adjust Tolerance**: Edit `DISC_TOLERANCE_CENTS` (default 500 = ±$5)
- **Reset Rates**: Run `forceResetRates()` function to regenerate with defaults

## Task List

The app includes 20 predefined tasks:

- Entry glass cleaning
- Stove sides
- Oven interior
- Upholstery spot cleaning
- Light dusting/cleaning
- Vent dusting/cleaning
- Door handles (polish)
- Kick guards
- Basketball backboards
- Chalkboard trays
- Baptism glass/mirror (priority)
- Baptism acid wash (manual only)
- Janitor sink
- Scuff marks removal
- Carpet extraction
- Tile scrub
- Strip & wax
- Custom time-based tasks

## Security Features

1. **Three-Layer Protection**:
   - PIN authentication required
   - Prices never sent to client browser
   - Employees cannot access Script Properties

2. **Server-Side Calculations**:
   - All pricing logic runs on Google's servers
   - JavaScript debugging tools cannot reveal prices

3. **Deployment Security**:
   - "Execute as: Me" ensures script runs with your permissions
   - Employee access doesn't grant editing rights

## Customization

### Adding New Tasks

Edit the `defaultRates` array in `forceResetRates()` or `seedDefaultsOnce()`:

```javascript
{ 
  key: 'task_key',           // Unique identifier
  label: 'Task Display Name', // What employees see
  unit: 'unit',              // unit, sq ft, etc.
  cents: 1000,               // $10.00
  max: 50                    // Max quantity for suggestions
}
```

### Changing Target Amount

Edit `DISC_TARGET_CENTS` in Script Properties (25000 = $250.00)

### Adjusting Tolerance

Edit `DISC_TOLERANCE_CENTS` in Script Properties (500 = ±$5.00)

## Language Support

Toggle between English and Spanish using the blue button in the top-right corner. All interface elements, task names, and messages are fully translated.

## Troubleshooting

**Problem**: Baptism acid wash appearing in suggestions
- **Solution**: Run `forceResetRates()` function to reset with max=0

**Problem**: "Server is missing DISC_TOKEN"
- **Solution**: Run `seedDefaultsOnce()` or set DISC_TOKEN manually in Script Properties

**Problem**: "Invalid PIN"
- **Solution**: Check that DISC_TOKEN in Script Properties matches the PIN you're entering

**Problem**: No suggestions found
- **Solution**: Increase tolerance or adjust task max values in rates array

## License

This project is provided as-is for cleaning business management purposes.

## Version

Discretionary-250-Builder v1
