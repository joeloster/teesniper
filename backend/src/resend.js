import { Resend } from "resend";
import { RESEND_DEV_API_KEY, RESEND_PROD_API_KEY } from "./consts.js";

const resend = new Resend(RESEND_DEV_API_KEY);

export default resend;
