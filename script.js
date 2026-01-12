let myArray = ["Lyra", "Croft", "Lizzy", "Jerry", "Pocahontas"];
let friends = document.getElementById("addFriend");
let newFriend = document.getElementById("addNew");

function addFriend() {
  console.log(friends.value);
  myArray.push(friends.value);
  console.log(myArray);
  let el = document.createElement("tr");
  el.innerText = friends.value;
  document.body.appendChild(el);
}
newFriend.addEventListener("click", addFriend());
let initialVote = 0;
function vote() {
  if (initialVote < 11) {
    let votes = initialVote++;
    console.log(votes);
    let voteCount = document.createElement("td");
    voteCount.innerText = votes;
    document.body.appendChild(voteCount);
  } else {
    console.log("You have used up all your 10 votes, " + friends.value + ".");
  }
}

//works but the number increments as a list instead of only showing the updated number of votes, and the names have no direct link to the votes. Fix it by making votes appear side by side with each name (need a loop for this)
