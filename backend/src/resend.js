import { Resend } from "resend";
import { RESEND_DEV_API_KEY, RESEND_PROD_API_KEY, IS_DEV } from "./consts.js";

const RESEND_API_KEY = IS_DEV ? RESEND_DEV_API_KEY : RESEND_PROD_API_KEY;

const resend = new Resend(RESEND_API_KEY);

export default resend;
