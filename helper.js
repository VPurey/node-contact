import promptSync from "prompt-sync";
const prompt = promptSync();

export const Selections = Object.freeze({
    ADD: 1,
    DISPLAY: 2,
    EXIT: 3,
    DISPLAY_SINGLE: 4,
});

export const menu = () => {
    let selections_ar = Object.keys(Selections)
    console.log("Welcome to my app...");
    for (let index = 0; index < selections_ar.length; index++) {
        console.log(`${index} - ${selections_ar[index]}`)
    }

    // console.log("1 - add new contact");
    // console.log("2 - display all contacts");
    // console.log("3 - exit");
    const user_selection =  prompt("your selection?");
    return Number (user_selection);
};