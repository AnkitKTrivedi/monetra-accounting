import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const generateServerToken = () => {
  const payload = {
    id: "server", // pseudo user
    role: "Admin",
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return token;
};
