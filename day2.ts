interface UserAccount {
    username: string;     // Must be text
    userId: number;       // Must be a number
    isAdmin: boolean;     // Must be true or false
    phoneNumber?: string; // The '?' means this is optional. It is okay to skip it!
}


let myUser: UserAccount = {
    username: "AlexDeveloper",
    userId: 101,
    isAdmin: true
    // Notice we did not add a phoneNumber. TypeScript allows this because of the '?'
};

console.log(myUser.userId);
