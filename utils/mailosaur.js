
import MailosaurClient from 'mailosaur';
import dotenv from 'dotenv';

dotenv.config();

const mailosaur = new MailosaurClient(
    process.env.MAILOSAUR_API_KEY
);

const serverId = process.env.MAILOSAUR_SERVER_ID;


export async function generateEmail() {
    return await mailosaur.servers.generateEmailAddress(serverId);
}


export async function getVerificationCode(emailAddress) {

    const email = await mailosaur.messages.get(
        serverId,
        {
            sentTo: emailAddress
        },
        {
            timeout: 30000
        }
    );

    const code =
        email.html?.codes?.[0]?.value ||
        email.text?.codes?.[0]?.value;

    if (!code) {
        throw new Error('Verification code not found!');
    }

    return code;
}
