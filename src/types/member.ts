export interface Member {
  _id: string;
  name: string;
  mobile: string;
  joiningDate: string;
  expiryDate: string;
  status: "active" | "inactive";
}
