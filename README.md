# Auto Form Filler - Chrome Extension

A Chrome extension that intelligently automates form filling on web pages, with advanced support for modern React-based forms and dynamic components.

## Features

### Intelligent Form Detection
- Automatically detects and fills all standard form elements
- Smart waiting mechanism ensures elements are ready before interaction
- Handles dynamically-loaded content seamlessly

### Comprehensive Field Support
- **Text Inputs**: First name, last name, email, phone number
- **Textareas**: Multi-line address and comment fields
- **Radio Buttons**: Gender selection and single-choice options
- **Checkboxes**: Multi-select fields like hobbies
- **Date Pickers**: React DatePicker integration with month/year selection
- **Autocomplete Dropdowns**: React Select and similar dynamic components
- **File Uploads**: Simulated file selection

### React Framework Compatibility
- Native value setter manipulation to bypass React synthetic events
- Proper event dispatching (`input`, `change`, `blur`) for state synchronization
- Character-by-character typing simulation for autocomplete triggers
- Keyboard event simulation (Enter, ArrowDown) for dropdown navigation

## Installation

### Development Mode

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd auto-form-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the extension**
   ```bash
   npm run build
   ```

4. **Load in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (top-right corner)
   - Click "Load unpacked"
   - Select the `dist` folder from the project directory

### Production Build

For production deployment:
```bash
npm run build
```

The compiled extension will be in the `dist` directory, ready for packaging or distribution.

## Usage

1. Navigate to a web form page (e.g., DemoQA practice form)
2. Click the extension icon in Chrome toolbar
3. Click the **"Fill Form"** button in the popup
4. Watch as the extension automatically:
   - Fills all form fields with predefined data
   - Handles autocomplete suggestions
   - Submits the form upon completion

## Configuration

### Customizing Form Data

Edit the `userProfile` object in `src/content.ts` to customize the data being filled:

```typescript
const userProfile: FormData = {
  firstName: 'Your Name',
  lastName: 'Your Last Name',
  email: 'your.email@example.com',
  gender: 'Male',
  mobile: '1234567890',
  dateOfBirth: {
    day: 15,
    month: 5,  // 0-indexed (0=Jan, 11=Dec)
    year: 1995
  },
  subjects: ['Maths', 'Physics'],
  hobbies: ['Sports', 'Reading'],
  picture: 'resume.pdf',
  currentAddress: 'Your address here',
  state: 'State Name',
  city: 'City Name'
};
```

### Targeting Different Forms

To adapt the extension for different forms:

1. Update element selectors in `src/content.ts`
2. Modify the `FormData` interface to match your form structure
3. Adjust the field mapping objects (`genderMap`, `hobbyMap`, etc.)

## Technical Architecture

### Technology Stack
- **TypeScript**: Type-safe development
- **React + React DOM**: Popup interface
- **Vite**: Fast build tool and dev server
- **CRXJS Vite Plugin**: Chrome extension development
- **ESLint**: Code quality and consistency

### Key Components

#### `content.ts` - Content Script
Main automation logic injected into web pages:
- DOM element waiting and readiness detection
- Native property descriptor manipulation for React compatibility
- Sequential form filling orchestration
- Event simulation and dispatching

#### `popup.tsx` - Extension Popup
User interface for triggering the automation:
- Message passing to content script
- Loading states and user feedback
- Error handling and display

#### `manifest.json` - Extension Configuration
Defines extension permissions, scripts, and metadata.

### How It Works

1. **Element Detection**: Uses `requestAnimationFrame` polling to wait for elements
2. **Visibility Check**: Ensures elements are rendered and interactable via `getBoundingClientRect`
3. **Value Setting**: Bypasses React wrappers by accessing native property setters
4. **Event Dispatching**: Triggers React state updates through proper event bubbling
5. **Autocomplete Handling**: Simulates character-by-character typing to trigger suggestions
6. **Keyboard Navigation**: Dispatches KeyboardEvents for dropdown selection
7. **Form Submission**: Clicks submit button with fallback MouseEvent dispatch

## Project Structure

```
auto-form-demo/
├── src/
│   ├── content.ts      # Main form-filling logic
│   └── popup.tsx       # Extension popup UI
├── dist/               # Built extension (generated)
├── manifest.json       # Chrome extension manifest
├── index.html          # Popup HTML template
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite build configuration
```

## Development Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production-ready extension
- `npm run lint` - Run ESLint code checks
- `npm run preview` - Preview production build locally

## Browser Compatibility

- **Chrome**: Fully supported (v88+)
- **Edge**: Supported (Chromium-based)
- **Opera**: Supported (Chromium-based)
- **Firefox**: Not supported (Chrome-specific APIs)

## Troubleshooting

### Extension Not Working
- Ensure the page is fully loaded before clicking "Fill Form"
- Check browser console for error messages
- Verify element selectors match the target form structure

### Fields Not Filling
- Check if the form uses custom/non-standard components
- Adjust timing delays in `setTimeout` calls if network is slow
- Verify element IDs and class names match expectations

### React Forms Not Updating
- Ensure native property setter is being called correctly
- Verify all three events (`input`, `change`, `blur`) are dispatched
- Check React version compatibility

## Security & Privacy

- All form data is stored locally in the extension code
- No data is transmitted to external servers
- Extension only activates on user action (button click)
- Operates entirely client-side

## License

This project is private and proprietary.

## Contributing

This is a personal/commercial project. Contributions are not currently accepted.

---

**Note**: This extension is designed for legitimate automation purposes such as testing, development, and accessibility. Always ensure you have permission to automate interactions with any website.
