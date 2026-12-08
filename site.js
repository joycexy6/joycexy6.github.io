const printButton = document.querySelector('#print-profile');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());

const githubOwner = location.hostname.match(/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?)\.github\.io$/i);
if (githubOwner) {
  const profileLink = document.querySelector('#github-profile');
  profileLink.href = `https://github.com/${githubOwner[1]}`;
  profileLink.hidden = false;
  document.querySelector('#contact-preview').hidden = true;
}

