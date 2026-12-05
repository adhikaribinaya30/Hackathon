const publicBase = import.meta.env.BASE_URL;

const savedData = localStorage.getItem("data");

export const subjects = savedData
  ? JSON.parse(savedData)
  : {
      Maths: {
        "Chapter 1: Introduction": [
          { title: "Exercise 1.1", link: `${publicBase}maths/chapter1/Exercise1.1.pdf` },
          { title: "Exercise 1.2", link: `${publicBase}maths/chapter1/Exercise1.2.pdf` }
        ],
        "Chapter 2: Algebra": [
          { title: "Exercise 1.1", link: `${publicBase}maths/chapter2/Exercise1.1.pdf` },
          { title: "Exercise 1.2", link: `${publicBase}maths/chapter2/Exercise1.2.pdf` }
        ]
      },
      Nepali: {
        "Chapter 1: मेरो देश": [
          { title: "Exercise 1.1", link: `${publicBase}nepali/chapter1/Exercise1.1.pdf` },
          { title: "Exercise 1.2", link: `${publicBase}nepali/chapter1/Exercise1.2.pdf` }
        ],
        "Chapter 2: हाम्रो संस्कृति": [
          { title: "Exercise 1.1", link: `${publicBase}nepali/chapter2/Exercise1.1.pdf` },
          { title: "Exercise 1.2", link: `${publicBase}nepali/chapter2/Exercise1.2.pdf` }
        ]
      }
    };
