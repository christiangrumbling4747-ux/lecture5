let people = ["Greg", "Mary", "Devon", "James"];
people.splice(0,1)
people.splice(2,1)
people.unshift("matt")
people.push("christian")
//-------------------------------------------------------------------------------------------------------------------

// Using a for loop to iterate through the array
for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
}
//------------------------------------------------------------------------------------------------------------------------
let peopleCopy = people.slice().filter(name => name !== "Mary" && name !== "matt");
console.log(people.indexOf("Mary"))
console.log(peopleCopy.indexOf("Mary"))
console.log(people.indexOf("Foo"))
// Show what's in the copy
console.log("Original people array:", people);
console.log("Filtered copy:", peopleCopy);

//----------------------------------------------------------------------------------------------------------------
// Redefine people array with original values for the new task
people = ["Greg", "Mary", "Devon", "James"];


//------------------------------------------------------------------------------------------------------------------
// Use splice to remove "devon" at index 2 and add elizabeth and artie
people.splice(2, 1, "Elizabeth", "Artie");
console.log("Final array:", people);


//------------------------------------------------------------------------------------------------------------------
// Create a new variable called withBob and concatenate bob to the people array
let withBob = people.concat("Bob");
console.log("withBob array:", withBob);
