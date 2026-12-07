let browser = "Chrome";

function checkBrowserVersion(browser: string, callback: (version: string) => void) {
    let version: string;    

    setTimeout(() => {
        version = "91.0.4472.124"; // Simulated browser version
        callback(version);
    }, 2000); // Simulating an asynchronous operation to get the browser version
}

function displayversion(op: string) {
    console.log(`The verison of ${browser} is ${op}`);
}

checkBrowserVersion(browser, displayversion);

