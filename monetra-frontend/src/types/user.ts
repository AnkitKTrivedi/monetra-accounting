export interface User {
  _id: string;
  name: string;
  email: string;
  role: "Admin" | "Accountant" | "Viewer";
  businessName?: string;
}
