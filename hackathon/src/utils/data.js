const publicBase = import.meta.env.BASE_URL;

const savedData = localStorage.getItem("data");

export const subjects = savedData
  ? JSON.parse(savedData)
  : {
      Maths: [
          { title: "Exercise 1.1", link: `${publicBase}maths/chapter1/Exercise1.1.pdf` },
          { title: "Exercise 1.2", link: `${publicBase}maths/chapter1/Exercise1.2.pdf` }
      ],
      Nepali: [
          { title: "Exercise 1.1", link: `${publicBase}nepali/chapter1/Exercise1.1.pdf` },
          { title: "Exercise 1.2", link: `${publicBase}nepali/chapter1/Exercise1.2.pdf` },
    ]
    };
