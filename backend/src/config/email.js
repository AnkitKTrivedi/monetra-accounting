import SibApiV3Sdk from "@sendinblue/client";
import dotenv from "dotenv";

dotenv.config();

const client = new SibApiV3Sdk.TransactionalEmailsApi();
const apiKey = client.authentications["api-key"] || {};
apiKey.apiKey = process.env.SENDINBLUE_API_KEY;

export default client;
