import {renderIcons} from './instructions.js?v=0.3.29';
const header=document.querySelector('.shared-global-header');
header.innerHTML=`<a class="brand" href="./listing.html" aria-label="O’Reilly Interactive home"><img src="src/assets/oreilly-logo.svg" alt="O’Reilly" width="120" height="36"></a>
<button class="nav-link" id="browse-topics">Topics</button><button class="nav-link" id="start-learning">Start Learning</button>
<form id="catalog-global-search" action="./listing.html" role="search"><span data-icon="search" aria-hidden="true"></span><input id="global-keyword" name="keyword" aria-label="Search interactive content" placeholder="Search 50,000+ courses, events, titles, and more"></form>
<button class="nav-link header-extra" id="whats-new">What’s New</button><button class="nav-link header-extra" id="catalog-admin">Admin</button>
<button class="profile" id="catalog-profile" aria-label="Your profile"><span data-icon="user"></span></button>`;
renderIcons(header);
header.querySelector('#browse-topics').onclick=()=>location.assign('./listing.html');
header.querySelector('#start-learning').onclick=()=>location.assign('./listing.html?type=labs');
header.querySelector('#whats-new').onclick=()=>location.assign('./listing.html');
