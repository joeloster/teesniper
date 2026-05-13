import { Resend } from "resend";
import { RESEND_DEV_API_KEY, RESEND_PROD_API_KEY } from "./consts.js";

const DEV = false;
const RESEND_API_KEY = DEV ? RESEND_DEV_API_KEY : RESEND_PROD_API_KEY;

const resend = new Resend(RESEND_API_KEY);

export default resend;
