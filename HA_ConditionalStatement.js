function launchbrowser(browser) {
    if(browser === "chrome") {
        console.log("launch chrome browser");
        return true;
    } else if(browser === "firefox") {
        console.log("launch firefox browser");
        return true;
    }else {
         console.log("Please enter Chrome or Firefox: \n");
        return false; 
    }
}

function runtest(testcase) {
    switch(testcase) {
        case "Sanity":
            console.log("Running Sanity Test");
            break;
        case "Regression":
            console.log("Running Regression Test");
            break;
        case "Functional":
            console.log("Running Functional Test");
            break;
        default:
            console.log("Running Smoke Test");
    }
}

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function askbrowser() {
    rl.question("Enter Browser Name (Chrome/Firefox): ", (browser) => {
    if(!launchbrowser(browser)) {
        askbrowser();
        return;
    }

    rl.question("Enter the Test case Type: ", (testcase) => {

    launchbrowser(browser);
    runtest(testcase);

    rl.close();
})
});
   
}
askbrowser();

