// Ex 1

let personne = {
    nom: "Soulet",
    prenom: "Titouan",
    age: 19,
    ville: "Epaney"
};

// console.log(personne.nom);
// console.log(personne.prenom);
// console.log(personne.age);
// console.log(personne.ville);

// Ex 2

let personnes = [
    {prenom:"John", nom:"Doe", age:25, ville:"Rouen"},
    {prenom:"Jane", nom:"Doe", age:30, ville:"Paris"},
    {prenom:"Jim", nom:"Doe", age:35, ville:"Caen"},
]

// console.log(personnes);
// console.table(personnes);

// Ex 3

personnes.push({prenom:"Marc", nom:"Doe", age:32, ville:"Marseille"});

// console.log(personnes);
// console.table(personnes);

// Ex 4

personnes[0].prenom = "Jean";
personnes.splice(1, 1);

// console.log(personnes);
// console.table(personnes);

// Ex 5

let tab = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// console.log(tab[0]);
// console.log(tab[tab.length - 1]);
// console.log(tab.length);

// Ex 6

let tab2 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

// console.table(tab2);

tab2.reverse();

// console.table(tab2);

// Ex 7

let numbers = [2, 5, 1, 9, 0, 3, 7, 4, 6, 8];

// console.table(numbers);

numbers.sort();

// console.table(numbers);

// Ex 8

numbers.push(11);
// console.table(numbers);
numbers.unshift(0);
// console.table(numbers);
numbers.pop();
// console.table(numbers);

