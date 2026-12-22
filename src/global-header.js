import {rememberStartedContent} from './learning-history.js?v=0.4.92';
import {rememberActiveContent} from './active-content.js?v=0.4.41';
import {renderIcons} from './instructions.js?v=0.3.29';
const header=document.querySelector('.shared-global-header');
header.innerHTML=`<a class="brand" href="./home.html" aria-label="O’Reilly Interactive home"><img src="src/assets/oreilly-logo.svg" alt="O’Reilly" width="120" height="36"></a>
<button class="nav-link" id="browse-topics">Topics</button><button class="nav-link" id="start-learning">Browse</button>
<form id="catalog-global-search" action="./listing.html" role="search"><span data-icon="search" aria-hidden="true"></span><input id="global-keyword" name="keyword" aria-label="Search interactive content" placeholder="Search 50,000+ courses, events, titles, and more"></form>
<button class="nav-link header-extra" id="whats-new">What’s New</button><button class="nav-link header-extra" id="catalog-admin">Admin</button>
<button class="profile" id="catalog-profile" aria-label="Your profile"><span data-icon="user"></span></button>`;
renderIcons(header);
header.querySelector('#browse-topics').onclick=()=>location.assign('./topics.html');
header.querySelector('#start-learning').onclick=()=>location.assign('./listing.html?type=labs');
header.querySelector('#whats-new').onclick=()=>location.assign('./listing.html');

if(document.body.classList.contains('sandbox-app')){
  const topic=new URLSearchParams(location.search).get('topic');
  rememberStartedContent(localStorage,`sandbox-${['azure','python','kubernetes','scala','swift','dotnet'].includes(topic)?topic:'python'}`);
  rememberActiveContent(localStorage,'sandbox',['azure','python','kubernetes','scala','swift','dotnet'].includes(topic)?topic:'python');
}else if(document.body.classList.contains('lab-app')){
  rememberStartedContent(localStorage,'tensorflow');
  rememberActiveContent(localStorage,'lab');
}

// Opening a content card records its identity; playlist controls do not.
document.addEventListener('click',event=>{
  const link=event.target.closest('.catalog-card[data-item] a[href]');
  if(link)rememberStartedContent(localStorage,link.closest('[data-item]').dataset.item);
});
