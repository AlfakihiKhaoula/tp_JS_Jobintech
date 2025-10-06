let employes = [
  {
    nom: "hassan",
    prenom: "karam",
    age: 25,
    genre: "m",
    salaireBrut: 8000,
    nbrEnfant: 2,
  },
  {
    nom: "meriem",
    prenom: "lfatmi",
    age: 28,
    genre: "f",
    salaireBrut: 12000,
    nbrEnfant: 1,
  },
  {
    nom: "karima",
    prenom: "marol",
    age: 22,
    genre: "f",
    salaireBrut: 7000,
    nbrEnfant: 5,
  },
];

function calculSalaire(employes) {
  for (let i = 0; i < employes.length; i++) {
    let emp = employes[i];
    let salaireBrut = emp.salaireBrut;

    let reduction = 0;

    if (emp.genre === "f") {
      reduction += 0.02; 
    }
    if (emp.nbrEnfant == 3) {
      reduction += 0.01; 
    }
    if (emp.nbrEnfant >= 4) {
      reduction += 0.02; 
    }

    let tauxImpot = 0.18 - reduction;
    if (tauxImpot < 0) {
      tauxImpot = 0; 
    }

    let impot = salaireBrut * tauxImpot;
    let assurance = salaireBrut * 0.07;
    let pension = salaireBrut * 0.05;

    let salaireNet = salaireBrut - (impot + assurance + pension);

    salaireNet += 100 + 150;

    console.log(emp.prenom + " " + emp.nom + " : Salaire net = " + salaireNet.toFixed(2) + " $");
  }
}

calculSalaire(employes);
