import { resend } from "../configs/resend.config.js";

export async function sendEmail(emailData) {
  const { data, error } = await resend.emails.send({
    from: "Huzefa Ecommerce <onboarding@resend.dev>",
    to: ["huzefahjaved@gmail.com"],
    subject: "Order Creation",
    html: "<strong>Your order is created successfully!</strong>",
  });

  if (error) {
    return console.error({ error });
  }
  console.log({ data });
}
