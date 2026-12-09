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
// Task 8: make every list item's text navy (loop over the collection)
const listItems = document.getElementsByClassName("list-group-item");
for (let i = 0; i < listItems.length; i++) {
  listItems[i].style.color = "navy";
}

// Task 9: log how many li elements are on the page
console.log(document.getElementsByTagName("li").length);

// Task 10: put "e.g. Milk" in the text box and change the button text to "Add"
document.querySelector('input[type="text"]').value = "e.g. Milk";
document.querySelector('input[type="submit"]').value = "Add";

// Task 11: make the last list item bold
document.querySelector("li:last-child").style.fontWeight = "bold";

// Task 12: stripe the list (odd items light grey)
const oddItems = document.querySelectorAll("li:nth-child(odd)");
oddItems.forEach(function (item) {
  item.style.backgroundColor = "#f0f0f0";
});
// Task 13 (bonus): forEach on getElementsByClassName
try {
  document.getElementsByClassName("list-group-item").forEach(function (item) {
    console.log(item.textContent);
  });
} catch (error) {
  console.log("Error:", error.message);
}

// Fix: convert the collection to an array first
Array.from(document.getElementsByClassName("list-group-item")).forEach(function (item) {
  console.log(item.textContent);
});
// getElementsByClassName returns an HTMLCollection, which does not have a
// forEach method, so calling it gives "forEach is not a function".
// querySelectorAll returns a NodeList, which does have forEach.
// To fix it, I convert the HTMLCollection to an array with Array.from(),
// or loop over it with a normal for loop.
