const payCalcForm = document.getElementById("pay-calculator-form");
const errorMessage = document.querySelector(".error-message");

//submits pay calc form and gathers data for results
submitForm = () => {
  payCalcForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fieldSet = document.querySelector("fieldset");
    const jobTitle = document.getElementById("job-title");
    const occurence = document.getElementById("occurence");
    const wage = document.getElementById("wage-amount");
    const hours = document.getElementById("weekly-hours");

    if (!validateForm(jobTitle, wage, hours)) {
      return;
    }

    const wageOutput = convertToYearly(wage.value, occurence.value, hours.value);

    setUpResults(
      jobTitle.value,
      wage.value,
      occurence.value,
      hours.value,
      wageOutput
    );
  });
};

validateForm = (jobTitle, wage, hours) => {
  errorMessage.innerText = "";
  jobTitle.classList.remove("invalid");
  wage.classList.remove("invalid");
  hours.classList.remove("invalid");
  let formIsValid = true;

  if (!validateStringFormControl(jobTitle.value)) {
    jobTitle.classList.add("invalid");
    errorMessage.innerText = "Job title is invalid";
    formIsValid = false;
    return formIsValid;
  }
  if (!validateNumberFormControl(wage.value)) {
    wage.classList.add("invalid");
    errorMessage.innerText = "Wage is invalid";
    formIsValid = false;
    return formIsValid;
  }
  if (!validateNumberFormControl(hours.value)) {
    hours.classList.add("invalid");
    errorMessage.innerText = "Hours is invalid";
    formIsValid = false;
    return formIsValid;
  }

  return formIsValid;
};

validateStringFormControl = (formControl) => {
  const stringRegex = /[a-zA-Z]/gm;
  return formControl.match(stringRegex);
};
validateNumberFormControl = (formControl) => {
  const numberRegex = /[0-9]/gm;
  return formControl.match(numberRegex);
};

submitForm();

// Takes results from search and wageOuput and creates html output to diplay to the user
setUpResults = (jobTitle, wage, occurence, hours, wageOutput) => {
  const occurs = occurence.replace("ly", "");

  const jobTitleElem = document.createElement("h3");
  jobTitleElem.innerHTML = `Job Title: ${jobTitle}`;

  const textElem = document.createElement("p");
  textElem.innerHTML = `Working ${hours} hours a week for £${wage} per ${occurs.toLowerCase()} breaks down into:`;

  const resultsDivElem = document.createElement("div");
  resultsDivElem.classList.add("results-section-item");
  resultsDivElem.appendChild(jobTitleElem);
  resultsDivElem.appendChild(textElem);
  //gets wageoutputs html from function below
  resultsDivElem.appendChild(setUpWageOutput(wageOutput));

  const resultsSection = document.querySelector(".results-section");
  resultsSection.appendChild(resultsDivElem);
};

//takes wageOuput object and creates html ouput
setUpWageOutput = (wageOutput) => {
  const wageOutputList = document.createElement("ul");

  const yearlyWage = document.createElement("li");
  yearlyWage.innerHTML = `£${wageOutput.yearly} per Year`;

  const monthlyWage = document.createElement("li");
  monthlyWage.innerHTML = `£${wageOutput.monthly} per Month`;

  const weeklyWage = document.createElement("li");
  weeklyWage.innerHTML = `£${wageOutput.weekly} per Week`;

  const hourlyWage = document.createElement("li");
  hourlyWage.innerHTML = `£${wageOutput.hourly} per Hour`;

  wageOutputList.appendChild(yearlyWage);
  wageOutputList.appendChild(monthlyWage);
  wageOutputList.appendChild(weeklyWage);
  wageOutputList.appendChild(hourlyWage);

  return wageOutputList;
};

//Takes salary and converts to yearly for a single conversion.
// Uses switch to check per occurence type to ensure correct conversion
convertToYearly = (wage, occurence, hours) => {
  let updatedWage;
  switch (occurence) {
    case "Monthly":
      updatedWage = wage * 12;
      return calculateOccurence(updatedWage, hours);
    case "Weekly":
      updatedWage = wage * 52;
      return calculateOccurence(updatedWage, hours);
    case "Hourly":
      updatedWage = wage * hours * 52;
      return calculateOccurence(updatedWage, hours);
    default:
      return calculateOccurence(wage, hours);
  }
};

//maps the wage figures and returns the wageOutput object
calculateOccurence = (wage, hours) => {
  const yearly = Number(wage);
  const monthly = yearly / 12;
  const weekly = yearly / 52;
  const hourly = weekly / hours;

  const wageOutput = {
    yearly: +yearly.toFixed(2),
    monthly: +monthly.toFixed(2),
    weekly: weekly.toFixed(2),
    hourly: hourly.toFixed(2),
  };

  return wageOutput;
};
