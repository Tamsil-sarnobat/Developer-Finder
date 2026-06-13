let usernameEl = document.querySelector("#username");
let userProfile = document.querySelector("#userProfile");
let followers = document.querySelector("#followers");
let followings = document.querySelector("#followings");
let repoNum = document.querySelector("#repoNum");
let visitGithub = document.querySelector("#visitGithub");
let notFoundText = document.querySelector("#notFound");
let loader = document.querySelector(".loader");
let viewRepoBtn = document.querySelector("#viewRepo");
let repoAnker = viewRepoBtn.children[0];
let repoContainer = document.querySelector(".repoContainer");

visitGithub.style.display = "none";
viewRepoBtn.style.display = "none";
let repoURL = "";

let url = `https://api.github.com/users/`;

let userInp = document.querySelector(".devFinder");
let searchBtn = document.querySelector(".searchBtn");

searchBtn.addEventListener("click", () => {
  let username = userInp.value.trim();
  if (username === "") {
    notFoundText.innerText = "Please enter username";
    clearUI();
    clearRepoUi();
    return;
  }
  getUser(username);
});

async function getUser(username) {
  loader.style.display = "block";
  clearUI();
  clearRepoUi();
  try {
    let data = await fetch(`${url}${username}`);
    let info = await data.json();
    console.log(info);
    if (info.message === "Not Found") {
      notFoundText.innerText = "User Not Found";
      clearUI();
      clearRepoUi();
      return;
    } else {
      notFoundText.innerText = "";
      console.log(info);
      setUserUI(info);
      repoURL = info.repos_url;
      visitGithub.style.display = "block";
      viewRepoBtn.style.display = "block";
    }
  } catch (err) {
    notFoundText.innerText = "Nextwork Error";
  } finally {
    userInp.value = "";
    loader.style.display = "none";
  }
}

viewRepoBtn.addEventListener("click", () => {
  getRepo(repoURL);
});

async function getRepo(repoUrl) {
  let data = await fetch(repoUrl);
  let res = await data.json();
  console.log(res);
  setRepoUI(res);
}

function setRepoUI(repos) {
  clearRepoUi();
  for (let repo of repos) {
    let repoCard = document.createElement("div");
    let repoName = document.createElement("p");
    let repoDescription = document.createElement("p");
    let repoforks = document.createElement("p");
    let repohtmlUrl = document.createElement("a");
    repohtmlUrl.innerText = "Visit Repo";

    repoName.innerText = `Repo Name: ${repo.name}`;
    let repoDesc =
      repo.description === null ? " No Description " : `Description: ${repo.description}`;
    repoDescription.innerText = repoDesc;
    repoforks.innerText = `Forks: ${repo.forks}`;
    repohtmlUrl.setAttribute("href", repo.html_url);
    repohtmlUrl.setAttribute("target", "_blank");

    repoContainer.append(repoCard);
    repoCard.classList.add("repocard");
    repoCard.appendChild(repoName);
    repoCard.appendChild(repoDescription);
    repoCard.appendChild(repoforks);
    repoCard.appendChild(repohtmlUrl);
  }
}

function clearRepoUi(){
    repoContainer.innerHTML = "";
}

function setUserUI(info) {
  usernameEl.innerText = `Username: ${info.login}`;
  userProfile.style.display = "block";
  userProfile.setAttribute("src", info.avatar_url);
  followers.innerText = `Followers: ${info.followers}`;
  followings.innerText = `Followings: ${info.following}`;
  repoNum.innerText = `Repositories No.:${info.public_repos} `;
  visitGithub.setAttribute("href", info.html_url);
}

function clearUI() {
  usernameEl.innerText = "";
  userProfile.setAttribute("src", "");
  userProfile.style.display = "none";
  followers.innerText = "";
  followings.innerText = "";
  repoNum.innerText = "";
  visitGithub.style.display = "none";
  viewRepoBtn.style.display = "none";
}
