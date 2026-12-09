// Task 1: explore the document object
console.log(document.URL);
console.log(document.forms[0]);
// JavaScript DOM Basics – Part 1
// We'll write all of our code in this file during the session.
// Open the browser console (F12) to see the output.

console.log('dom.js is connected!');
// Task 2: change the tab title
document.title = "My Shopping List";
// Task 3: change the header text
document.getElementById("header-title").textContent = "My Shopping List";

// Task 4: give the header a navy background
document.getElementById("main-header").style.backgroundColor = "navy";

// Task 5: change "Add Items" to "Add new items" with "new" in bold
document.getElementsByClassName("title")[0].innerHTML = "Add <b>new</b> items";

// Task 6: set innerHTML with a hidden span, then compare textContent and innerText
const headerTitle = document.getElementById("header-title");
headerTitle.innerHTML = 'My List <span style="display:none">(secret)</span>';
console.log(headerTitle.textContent);
console.log(headerTitle.innerText);

// Task 7: change the second list item to "Eggs"
// textContent returns ALL text in the element, including text hidden with
// display:none, so it includes "(secret)". innerText only returns the text
// that is actually visible on the page, so it leaves "(secret)" out.
