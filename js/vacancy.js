const resultsSection = document.getElementById("results-section");
const baseAPI = "http://api.lmiforall.org.uk/api/v1/vacancies/search";
const socAPI = "http://api.lmiforall.org.uk/api/v1/soc/search?q=";
const errorMessage = document.querySelector(".error-message");

//event listener for search button
vacancySearch = () => {
  const searchForm = document.getElementById("vacancy-form");
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    //grabs user input
    userInput = document.getElementById("vacancy-form-input");
    if (!validateInput(userInput.value)) {
      errorMessage.innerText = "Input invalid";
      return;
    }
    //calls API and passes user input to searchAPI method
    searchAPI(userInput);
  });
};

//Validates user input - checks it is string with only a-z characters
validateInput = (formControl) => {
  //resets error message text before validation
  errorMessage.innerText = "";
  const stringRegex = /[a-zA-Z]/gm;
  return formControl.match(stringRegex);
};

vacancySearch();


//Intial API call when user first enters vacancy page
fetchAPI = () => {
  fetch(`${baseAPI}`).then((res) => {
    res.json().then((json) => {
      //returns 10 most recent vacancies
      setUpResults(json.slice(0, 10));
    });
  });
};

//API call for when user inputs a job title to search
searchAPI = (userInput) => {
  fetch(`${baseAPI}?limit=10&keywords=${userInput.value}`).then((res) => {
    res.json().then((json) => {
      // clear the results to ensure only 10 items on page at a time.
      clearResults();
      //back up as API kept returning 50 entries
      setUpResults(json.slice(0, 10));
    });
  });
};

clearResults = () => {
  //check for results and if any remove from DOM
  const resultsSection = document.getElementById("results-section");
  const resultsList = document.querySelector(".result-list");
  if (resultsList) {
    resultsSection.removeChild(resultsList);
  }
};

//Set up result output in the DOM, using the JSON received from API
setUpResults = (vacancies) => {
  const resultsList = document.createElement("div");
  resultsList.classList.add("result-list");
  const resultItem = document.createElement("ul");

  //Loop to check through vacancies and create html element for each.
  for (let i = 0; i < vacancies.length; i++) {
    let result = document.createElement("h3");
    result.innerHTML = vacancies[i].title;
    result.classList.add("result-list-item");
    let hidden = true;

    //fetch info from othe API call and set up details elems
    fetch(`${socAPI}${vacancies[i].title}`).then((res) => {
      res.json().then((json) => {
        result = setUpDetails(vacancies[i], result, json);
      });
    });

    //onclick to expand and collapse information
    result.onclick = () => {
      if (result.children[0].classList.contains("hidden")) {
        result.children[0].classList.remove("hidden");
      } else {
        result.children[0].classList.add("hidden");
      }
    };
    resultItem.appendChild(result);
  }
  //Add elements to the DOM
  resultsList.appendChild(resultItem);
  resultsSection.appendChild(resultsList);
};

//Setup elements for job summary / general information
setUpDetails = (vacancy, elem, details) => {
  const jobInfoDiv = document.createElement("div");
  jobInfoDiv.classList.add("hidden", "general-info-section");

  const jobSummary = document.createElement("p");
  const jobCompany = document.createElement("h5");
  const jobLocation = document.createElement("h5");
  const jobLink = document.createElement("a");

  jobSummary.innerHTML = vacancy.summary;
  jobCompany.innerHTML = `Company: ${vacancy.company}`;
  jobLocation.innerHTML = `Location:  ${vacancy.location.location}`;
  jobLink.innerHTML = `<span class='company-link-text'>Company Link:</span> ${vacancy.link}`;
  jobLink.setAttribute("href", vacancy.link);

  jobInfoDiv.appendChild(jobCompany);
  jobInfoDiv.appendChild(jobLocation);
  jobInfoDiv.appendChild(jobLink);
  jobInfoDiv.appendChild(jobSummary);

  const resultItem = elem;

  const generalInfoDiv = document.createElement("div");

  const generalInfoHeading = document.createElement("h4");
  generalInfoHeading.innerHTML = "General Information";
  generalInfoHeading.classList.add("general-info-text");

  const descriptionElem = document.createElement("p");
  descriptionElem.innerHTML = `<span class='general-info-sub-heading'>Description:</span>  ${details[0].description}`;

  const tasksElem = document.createElement("p");
  tasksElem.innerHTML = `<span class='general-info-sub-heading'>Tasks:</span> ${details[0].tasks}`;

  const qualificationsElem = document.createElement("p");
  qualificationsElem.innerHTML = `<span class='general-info-sub-heading'>Qualifications:</span> ${details[0].qualifications}`;

  generalInfoDiv.appendChild(generalInfoHeading);
  generalInfoDiv.appendChild(descriptionElem);
  generalInfoDiv.appendChild(tasksElem);
  generalInfoDiv.appendChild(qualificationsElem);

  jobInfoDiv.appendChild(generalInfoDiv);

  resultItem.appendChild(jobInfoDiv);

  return resultItem;
};
