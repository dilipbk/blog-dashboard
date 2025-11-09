import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secret-key";

export const createToken = (data: object) => {
  return jwt.sign(data, SECRET, { expiresIn: "1h" });
};

export const verifyToken = (token: string) => {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
};
