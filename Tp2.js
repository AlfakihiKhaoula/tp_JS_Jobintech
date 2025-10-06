const showHxContent = (number) => {
  const title = document.getElementById(`title${number}`);
  title.style.display = "block";
};

const hideAllDivs = () => {
  const divs = document.getElementsByTagName("div");
  for (let i = 0; i < divs.length; i++) {
    const element = divs[i];
    element.style.display = "none";
  }
};

const alertTitle = () => {
  const title = document.getElementById("title");
  alert(title.value);
};
