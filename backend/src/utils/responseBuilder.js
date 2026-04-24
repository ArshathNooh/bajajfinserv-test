import { IDENTITY } from "./constants.js";

export const buildUserId = () => `${IDENTITY.fullName}_${IDENTITY.dob}`;

export const buildBaseResponse = () => ({
  user_id: buildUserId(),
  email_id: IDENTITY.email,
  college_roll_number: IDENTITY.rollNumber
});
