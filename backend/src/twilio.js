import twilio from "twilio";
import { accountSid, authToken, fromSID } from "./consts.js";

const smsClient = twilio(accountSid, authToken);

export async function smsMessage(smsBody, toNumber) {
	const message = await smsClient.messages.create({
		body: smsBody,
		messagingServiceSid: fromSID,
		to: toNumber,
	});
}
