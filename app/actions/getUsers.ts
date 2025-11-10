import path from "path";
import fs from "fs";

const usersPath = path.join(process.cwd(), "data/users.json");

export const getAllUsers = async () => {
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(usersPath, "utf8"));
  } catch (e) {
    console.log(e);
    users = [];
  }
  return users;
};
