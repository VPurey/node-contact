import promptSync from "prompt-sync";
import fs from "fs";
import { menu, Selections } from "./helper.js";
 
const prompt = promptSync();
 
let user = null
let contacts = []
class User {
    constructor(first_name, last_name, age) {
        this.first_name = first_name;
        this.last_name = last_name;
        this.age = age;
    }
}

const main = () => {
    // load the json file
    if (fs.existsSync("contacts.json")) {
        const data = fs.readFileSync("contacts.json", "utf-8");
        contacts = JSON.parse(data);
    }
    while (true) {
        // displays a menu
        const user_selection = menu();
        if (user_selection == Selections.ADD) {
            user = new User(prompt("Your name? "), prompt("Your last name? "), prompt("Your age? "))
            contacts.push(user)
        }
        else if (user_selection == Selections.DISPLAY) { console.log(contacts); }
        else if (user_selection == Selections.EXIT) {
            // save to a json file
            fs.writeFileSync("contacts.json", JSON.stringify(contacts, null, 2));
            break // exit from app
        }
        else {
            console.log("u stupid - select from the menu only");
        }
    }
}
main()