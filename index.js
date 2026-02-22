import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([
    {
        message:"Enter Your URL :",
        name:"URL",
    }
  ])
  .then((answers) => {
    const url=answers.URL;
    var qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream('Your Qr.png'));

    fs.writeFile('URLtext.txt', url, err => {
  if (err) {
    console.error(err);
  } else {
    // file written successfully
  }
});

  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });