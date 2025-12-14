interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  dateOfBirth: {
    day: number;
    month: number;
    year: number;
  };
  subjects: string[];
  hobbies: string[];
  picture: string;
  currentAddress: string;
  state: string;
  city: string;
}
// demo profile
const userProfile: FormData = {
  firstName: 'Praise',
  lastName: 'Oke',
  email: 'praisesuccess215@gmail.com',
  gender: 'Male',
  mobile: '08125556472',
  dateOfBirth: {
    day: 7,
    month: 3,
    year: 2000
  },
  subjects: ['Maths', 'English'],
  hobbies: ['Sports', 'Music'],
  picture: 'cv.txt',
  currentAddress: 'Ikotun - Lagos state ... Osun State ..... Ogun state ..... Nigeria , Africa ',
  state: 'NCR',
  city: 'Delhi'
};

function waitForElement(selector: string, timeout = 10000): Promise<HTMLElement> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const checkElement = () => {
      const element = document.querySelector(selector) as HTMLElement;
      if (element) {
        resolve(element);
      } else if (Date.now() - startTime > timeout) {
        reject(new Error(`Timeout waiting for element: ${selector}`));
      } else {
        requestAnimationFrame(checkElement);
      }
    };

    checkElement();
  });
}

function waitForElementReady(element: HTMLElement, timeout = 5000): Promise<void> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const checkReady = () => {
      const rect = element.getBoundingClientRect();
      const isVisible = rect.width > 0 && rect.height > 0;

      if (isVisible) {
        resolve();
      } else if (Date.now() - startTime > timeout) {
        reject(new Error('Timeout waiting for element to be ready'));
      } else {
        requestAnimationFrame(checkReady);
      }
    };

    checkReady();
  });
}

// set values and dispatch events (react)
function setInputValue(element: HTMLInputElement | HTMLTextAreaElement, value: string): void {
  // Set the value using browser native setter/prototype 
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    'value'
  )?.set;

  const nativeTextAreaValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype,
    'value'
  )?.set;

  if (element instanceof HTMLInputElement && nativeInputValueSetter) {
    nativeInputValueSetter.call(element, value);
  } else if (element instanceof HTMLTextAreaElement && nativeTextAreaValueSetter) {
    nativeTextAreaValueSetter.call(element, value);
  }

  element.dispatchEvent(new Event('input', { bubbles: true }));
  element.dispatchEvent(new Event('change', { bubbles: true }));
  element.dispatchEvent(new Event('blur', { bubbles: true }));
}

async function fillTextField(id: string, value: string): Promise<void> {
  const element = await waitForElement(`#${id}`) as HTMLInputElement;
  await waitForElementReady(element);
  element.focus();
  setInputValue(element, value);
  console.log(` Filled ${id}: ${value}`);
}

async function fillTextArea(id: string, value: string): Promise<void> {
  const element = await waitForElement(`#${id}`) as HTMLTextAreaElement;
  await waitForElementReady(element);
  element.focus();
  setInputValue(element, value);
  console.log(` Filled ${id}`);
}

async function selectRadio(gender: string): Promise<void> {
  const genderMap: Record<string, string> = {
    'Male': 'gender-radio-1',
    'Female': 'gender-radio-2',
    'Other': 'gender-radio-3'
  };

  const radioId = genderMap[gender];
  const label = await waitForElement(`label[for="${radioId}"]`) as HTMLElement;
  await waitForElementReady(label);
  label.click();
  console.log(` Selected gender: ${gender}`);
}

async function fillDateOfBirth(day: number, month: number, year: number): Promise<void> {
  const dateInput = await waitForElement('#dateOfBirthInput') as HTMLInputElement;
  await waitForElementReady(dateInput);
  dateInput.click();

  const monthSelect = await waitForElement('.react-datepicker__month-select') as HTMLSelectElement;
  monthSelect.value = month.toString();
  monthSelect.dispatchEvent(new Event('change', { bubbles: true }));

  const yearSelect = await waitForElement('.react-datepicker__year-select') as HTMLSelectElement;
  yearSelect.value = year.toString();
  yearSelect.dispatchEvent(new Event('change', { bubbles: true }));

  await new Promise(resolve => requestAnimationFrame(resolve));
  const daySelector = `.react-datepicker__day--0${day.toString().padStart(2, '0')}:not(.react-datepicker__day--outside-month)`;
  const dayElement = await waitForElement(daySelector) as HTMLElement;
  dayElement.click();

  console.log(` Set date of birth: ${day}/${month + 1}/${year}`);
}

async function fillSubjects(subjects: string[]): Promise<void> {
  const subjectsInput = await waitForElement('#subjectsInput') as HTMLInputElement;

  for (const subject of subjects) {
    await waitForElementReady(subjectsInput);
    subjectsInput.focus();

    subjectsInput.value = '';
    subjectsInput.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(resolve => setTimeout(resolve, 200));

    for (let i = 0; i < subject.length; i++) {
      const currentValue = subject.substring(0, i + 1);
      subjectsInput.value = currentValue;
      subjectsInput.dispatchEvent(new Event('input', { bubbles: true }));
      subjectsInput.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(resolve => setTimeout(resolve, 120));
    }

    await new Promise(resolve => setTimeout(resolve, 400));

    // const arrowDownEvent = new KeyboardEvent('keydown', {
    //   key: 'ArrowDown',
    //   code: 'ArrowDown',
    //   keyCode: 40,//leagcy numeric code 
    //   bubbles: true,
    //   cancelable: true
    // });
    // subjectsInput.dispatchEvent(arrowDownEvent);
    // await new Promise(resolve => setTimeout(resolve, 200));

    const enterEvent = new KeyboardEvent('keydown', {
      key: 'Enter',
      code: 'Enter',
      keyCode: 13,//leagcy numeric code 
      bubbles: true,
      cancelable: true
    });
    subjectsInput.dispatchEvent(enterEvent);

    await new Promise(resolve => setTimeout(resolve, 300));

    const container = document.querySelector('.subjects-auto-complete__value-container');
    if (container && container.textContent?.includes(subject)) {
      console.log(` Added subject: ${subject}`);
    } else {
      console.warn(`Subject "${subject}" may not have been added properly`);
    }

    await new Promise(resolve => setTimeout(resolve, 200));
  }
}

async function selectHobbies(hobbies: string[]): Promise<void> {
  const hobbyMap: Record<string, string> = {
    'Sports': 'hobbies-checkbox-1',
    'Reading': 'hobbies-checkbox-2',
    'Music': 'hobbies-checkbox-3'
  };

  for (const hobby of hobbies) {
    const checkboxId = hobbyMap[hobby];
    if (checkboxId) {
      const label = await waitForElement(`label[for="${checkboxId}"]`) as HTMLElement;
      await waitForElementReady(label);
      label.click();
      console.log(` Selected hobby: ${hobby}`);
    }
  }
}

async function uploadFile(fileName: string): Promise<void> {
  const fileInput = await waitForElement('#uploadPicture') as HTMLInputElement;
  await waitForElementReady(fileInput);

  const dummyFile = new File(['dummy content'], fileName, { type: 'text/plain' });
  const dataTransfer = new DataTransfer();
  dataTransfer.items.add(dummyFile);
  fileInput.files = dataTransfer.files;
  fileInput.dispatchEvent(new Event('change', { bubbles: true }));

  console.log(` Uploaded file: ${fileName}`);
}

async function selectDropdown(dropdownId: string, optionText: string): Promise<void> {
  console.log(`Selecting ${dropdownId}: ${optionText}`);

  const dropdownWrapper = await waitForElement(`#${dropdownId}`) as HTMLElement;
  await waitForElementReady(dropdownWrapper);

  dropdownWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
  await new Promise(resolve => setTimeout(resolve, 500));

  const inputElement = dropdownWrapper.querySelector('input') as HTMLInputElement;
  if (!inputElement) {
    throw new Error(`No input found in ${dropdownId} dropdown`);
  }

  await waitForElementReady(inputElement);
  inputElement.focus();

  inputElement.value = '';
  inputElement.dispatchEvent(new Event('input', { bubbles: true }));
  await new Promise(resolve => setTimeout(resolve, 200));

  const charsToType = Math.min(4, optionText.length);
  for (let i = 0; i < charsToType; i++) {
    const currentValue = optionText.substring(0, i + 1);
    inputElement.value = currentValue;
    inputElement.dispatchEvent(new Event('input', { bubbles: true }));
    inputElement.dispatchEvent(new Event('change', { bubbles: true }));
    await new Promise(resolve => setTimeout(resolve, 120));
  }

  await new Promise(resolve => setTimeout(resolve, 400));

  // const arrowDownEvent = new KeyboardEvent('keydown', {
  //   key: 'ArrowDown',
  //   code: 'ArrowDown',
  //   keyCode: 40,
  //   bubbles: true,
  //   cancelable: true
  // });
  // inputElement.dispatchEvent(arrowDownEvent);
  // await new Promise(resolve => setTimeout(resolve, 200));

  const enterEvent = new KeyboardEvent('keydown', {
    key: 'Enter',
    code: 'Enter',
    keyCode: 13,
    bubbles: true,
    cancelable: true
  });
  inputElement.dispatchEvent(enterEvent);

  await new Promise(resolve => setTimeout(resolve, 300));

  console.log(` Selected ${dropdownId}: ${optionText}`);
}

//Main
async function fillForm(): Promise<void> {
  try {
    console.log('Starting automated form fill...');
    console.log('User Profile:', userProfile);

    await fillTextField('firstName', userProfile.firstName);
    await fillTextField('lastName', userProfile.lastName);
    await fillTextField('userEmail', userProfile.email);

    await selectRadio(userProfile.gender);

    await fillTextField('userNumber', userProfile.mobile);

    await fillDateOfBirth(
      userProfile.dateOfBirth.day,
      userProfile.dateOfBirth.month,
      userProfile.dateOfBirth.year
    );

    await fillSubjects(userProfile.subjects);

    await selectHobbies(userProfile.hobbies);
    await uploadFile(userProfile.picture);

    await fillTextArea('currentAddress', userProfile.currentAddress);

    await selectDropdown('state', userProfile.state);
    await selectDropdown('city', userProfile.city);

    console.log(' All fields filled, submitting...');

    const submitButton = await waitForElement('#submit') as HTMLElement;
    submitButton.scrollIntoView({ behavior: 'smooth', block: 'center' });
    await new Promise(resolve => setTimeout(resolve, 1000));

    submitButton.focus();
    submitButton.click();

    await new Promise(resolve => setTimeout(resolve, 300));

    submitButton.dispatchEvent(new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: window
    }));

    await new Promise(resolve => setTimeout(resolve, 500));

    const modal = document.querySelector('.modal-content');
    if (modal) {
      console.log('Form submitted successfully! Modal appeared!');
    } else {
      console.log('Submit clicked but modal not detected');
    }

  } catch (error) {
    console.error('Error filling form:', error);
    throw error;
  }
}

chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  if (request.action === 'fillForm') {
    fillForm()
      .then(() => sendResponse({ success: true }))
      .catch((error) => sendResponse({ success: false, error: error.message }));
    return true; // Keep channel open for async operations 
  }
});

console.log('✨ Form AutoFill content script loaded');
