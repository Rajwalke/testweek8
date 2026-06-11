// async function main() {
//     const api = await fetch(" https://httpdump.app/dumps/dc41b130-6c7d-4c1c-bc1e-44c0a223c88d");
//     const res = await api.json();
//     console.log("Answer is check ", res);
//     console.log("Hello")

const axios = require("axios");

// }
// main();
async function main() {
    const api = await axios("https://httpdump.app/dumps/d7ef6746-2acf-4c98-93e0-34af6a1069d9?a=10&b=19", {
        method: "POST",

        headers: {
            check: "RajWalke",
        },
        data: {
            username: "TEST THE Walke "
        },
    });
    console.log(api)

}
main();

// async function main() {
//     const api = await fetch('https://httpdump.app/dumps/d7ef6746-2acf-4c98-93e0-34af6a1069d9?a=10&b=19', {
//         method: "POST",
//         headers: {
//             auth: "RaJ Walke"
//         }
//     });

// }

main();
